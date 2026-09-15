# 本部署记录（YOUC 线上环境）

记录 `api.youc.online` 这套 new-api 的部署方式、发版步骤和踩过的坑，避免下次发版弄错。

> 服务器地址与登录凭据**不写入本文件**（仓库是公开的 fork），请从团队内部记录获取。

## 一、部署形态

- 服务器：Ubuntu 26.04，Docker + Docker Compose
- 代码目录：`/opt/new-api`（git 仓库，remote 为 `Ganseblum/new-api`，分支 `main`）
- 启动方式：`docker-compose.local.yml` + `.env`（**这两个文件只存在于服务器，未纳入版本管理**；`compose` 里的敏感值全部通过 `${...}` 从 `.env` 读取）
- 容器：
  - `new-api-local`：应用本体，映射 `127.0.0.1:3000`，前面由 nginx 转发到 `https://api.youc.online`
  - `new-api-local-postgres`：postgres:15-alpine，数据在 `./postgres_data`
  - `new-api-local-redis`：redis:8-alpine，数据在 `./redis_data`
- 镜像命名约定：`new-api:local-<提交短 SHA>`，例如当前为 `new-api:local-f71e53f`。**旧镜像不要删**，回滚要用。

## 二、发版步骤

```bash
# 1. 本地：提交并推送
git push origin main

# 2. 服务器：拉取代码
cd /opt/new-api
git pull --ff-only origin main

# 3. 更新镜像 tag（改成新提交的短 SHA）
sed -i 's/new-api:local-<旧tag>/new-api:local-<新短SHA>/' docker-compose.local.yml

# 4. 校验 compose 配置并构建（耗时 2~3 分钟，建议 nohup 后台跑）
docker compose --env-file .env -f docker-compose.local.yml config >/dev/null
docker compose --env-file .env -f docker-compose.local.yml build new-api

# 5. 重建应用容器（只重启 new-api，Postgres/Redis 不动）
docker compose --env-file .env -f docker-compose.local.yml up -d --force-recreate new-api
```

纯文档提交（例如只改了 `.md`）**不需要重建镜像**，镜像 tag 停在最后一次构建的提交即可，属正常现象。

## 三、发版后验证清单

```bash
docker ps --format '{{.Names}} | {{.Status}}' | grep new-api     # 三个容器都应 healthy
docker logs --tail 20 new-api-local                              # 无报错，出现 "ready in ... ms"
curl -s http://127.0.0.1:3000/api/status | head -c 300           # 接口可用
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3000/help-center
curl -s -o /dev/null -w '%{http_code}\n' https://api.youc.online/   # 公网入口
```

关键项（改到对应功能时重点看）：

```bash
# 站点名、法务开关、文档链接、顶部导航
curl -s http://127.0.0.1:3000/api/status | python3 -c "
import json,sys
d=json.load(sys.stdin).get('data') or {}
for k in ['system_name','docs_link','HeaderNavModules','user_agreement_enabled','privacy_policy_enabled']:
    print(k, '=', repr(d.get(k)))
"
# 法务与关于页内容长度
for p in about user-agreement privacy-policy; do
  echo -n "/api/$p: "
  curl -s "http://127.0.0.1:3000/api/$p" | python3 -c "import json,sys; print(len(json.load(sys.stdin).get('data') or ''))"
done
```

## 四、回滚

- **回滚版本**：把 `docker-compose.local.yml` 里的 image tag 改回上一个镜像，再执行第 5 步的 `up -d --force-recreate new-api`。
- **回滚数据库设置**：服务器上有 `legal-options-backup-*.sql`、`nav-options-backup-*.sql`，里面是 `options` 表的原始行（含 `on conflict do update`），直接 `docker exec -i new-api-local-postgres psql ... < 备份.sql` 即可还原。

## 五、易错点（重要）

1. **数据库里的 `options` 行会覆盖代码默认值。** 代码里改默认文案/品牌名后，如果 `options` 表里存过同名字段（哪怕是空串或占位值），线上仍显示库里的值。已经踩过两次：
   - `legal.user_agreement = '1'`、`legal.privacy_policy = '2'`（历史占位值，导致法务页只显示 "1"/"2"）
   - `SystemName`、`About`、`Footer`、`Logo` 等同理
   排查命令：
   ```bash
   docker exec new-api-local-postgres psql -U "$NEW_API_DB_USER" -d "$NEW_API_DB_NAME" \
     -tAc "select key, left(value,60) from options order by key;"
   ```
   另外后台「站点与品牌 → 系统信息」的保存**只提交改动过的字段**，所以“没在后台动过”的字段不会在库里留行，代码默认值才会生效。

2. **顶部导航与文档入口是数据库配置，不是代码**：`HeaderNavModules`（当前 `about:false`，即隐藏「关于」）、`general_setting.docs_link`（当前为空 → 「文档」指向内置帮助中心 `/help-center`；填上地址则变回外链）。

3. **页面标题**：前端静态 `web/index.html` 的 `<title>` 是 `New API`（项目标识，不改）；运行时由 `/api/status` 的 `system_name` 覆盖。前端做了归一化：值为空或等于 `New API` 时显示 `YOUC`，其它后台配置值原样显示。

4. **镜像 tag 要跟着提交改**，否则容易误判“已发版”。tag 与容器实际运行的镜像可用 `docker inspect --format '{{.Config.Image}}' new-api-local` 核对。

5. **本地调试端口**：前端 dev server 默认代理到 `localhost:3000`，而本机 3000 常被别的项目占用；本地联调时用
   `VITE_REACT_APP_SERVER_URL=http://localhost:3003 bun run dev`，并另起一个后端实例（SQLite 即可，数据文件/`web/dist` 都已被 gitignore）。

6. **法务文案现状**：「用户协议」= sub2api《服务条款》，「隐私政策」位目前放的是 sub2api《使用政策》（正文首句仍自称“本使用政策”）。如果要换成真正的隐私政策，改 `setting/system_setting/content_defaults.go` 的默认值，或直接在后台覆盖（库里有值就以库为准，见第 1 条）。
