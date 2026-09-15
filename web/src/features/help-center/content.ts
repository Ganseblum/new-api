/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
/**
 * Help center catalog.
 *
 * Article bodies are Chinese Markdown shared with the YOUC site; titles live in
 * the locale files under the keys below so the catalog chrome follows the UI
 * language. `{{serverAddress}}` and `{{apiBase}}` are filled in at render time
 * from the configured server address.
 */

export interface HelpArticle {
  id: string
  titleKey: string
  recommended?: boolean
  updatedAt: string
  body: string
}

export interface HelpSection {
  key: string
  titleKey: string
  articles: HelpArticle[]
}

export const HELP_SECTIONS: HelpSection[] = [
  {
    key: 'intro',
    titleKey: 'Introduction',
    articles: [
      {
        id: 'intro',
        titleKey: 'Introduction',
        updatedAt: '2026-07-06',
        body: `YOUC（\`{{serverAddress}}\`）是一个统一的 AI 模型 API 中转平台。一个 API Key，统一接口，访问 Claude、GPT、Gemini 等主流大模型。

## 控制台主要功能

| 功能 | 说明 |
|------|------|
| 概览 | 总体用量趋势、模型分布、请求次数 |
| 仪表盘 | 按模型、用户维度查看调用与消耗 |
| API Keys | 创建和管理你的 API Key |
| 使用日志 | 每一次 API 调用的详细记录（模型、token 数、费用） |
| 钱包 | 充值、查看余额、兑换码与账单 |

## 模型与定价

在「模型广场」可以按供应商筛选模型，查看每个模型的输入/输出价格，以及按分组查看可用倍率。左侧可以按供应商（Anthropic、Google、OpenAI 等）和分组筛选，右侧展示每个模型的具体价格。

## 创建 API Key

创建 API Key 时，按要调用的模型选择分组：日常 OpenAI 模型选低倍率分组，GPT Pro / Codex 相关模型选对应分组，Claude 模型选 Claude 对应分组。详见「模型与分组」。

## API 信息

| 项目 | 值 |
|------|-----|
| API 地址 | \`{{apiBase}}\` |
| 认证方式 | \`Authorization: Bearer sk-你的KEY\` |
| 兼容格式 | OpenAI Chat Completions / Responses API |

## 下一步

- [快速开始](#quickstart) — 注册账号，获取 API Key
- [模型与分组](#models-and-groups) — 选择分组，了解定价
- [CC Switch](#cc-switch) — 一键配置所有 AI 工具
- [充值与计费](#billing) — 计费方式与充值
          `,
      },
    ],
  },
  {
    key: 'quickStart',
    titleKey: 'Quick Start',
    articles: [
      {
        id: 'quickstart',
        titleKey: 'Quick Start',
        updatedAt: '2026-07-06',
        body: `注册账号、获取 API Key，5 分钟上手。

## 第 1 步：注册账号

前往首页注册你的账号并登录。

## 第 2 步：创建 API Key

1. 进入控制台，点击「API Keys」页面
2. 点击「创建 Key」
3. 填写 Key 名称
4. 选择分组（决定价格倍率，详见「模型与分组」）
5. 点击「创建」，复制生成的 API Key

> 💡 **提示**：每个 Key 有自己的使用上限，即使账户余额充足，Key 额度用完了也会报错。需要时在控制台编辑 Key，增加额度或开启无限额度。

## 第 3 步：选择你的工具

根据你使用的工具，查看对应的配置指南：

**编码代理**

- [Claude Code](#claude-code) — Anthropic 的 AI 编码代理
- [Codex](#codex) — OpenAI 的 AI 编码代理
- [Gemini CLI](#gemini-cli) — Google 的 AI 编码代理
- [OpenCode](#opencode) — 开源 AI 编码代理
- [OpenClaw](#openclaw) — 开源个人 AI 助手

**聊天客户端**

- [Cherry Studio](#cherry-studio) — 跨平台桌面 AI 聊天客户端
          `,
      },
    ],
  },
  {
    key: 'platformUsage',
    titleKey: 'Platform Usage',
    articles: [
      {
        id: 'models-and-groups',
        titleKey: 'Models & Groups',
        updatedAt: '2026-07-06',
        body: `了解 YOUC 的模型分组和定价倍率。

## 什么是分组

YOUC 通过分组来组织不同的模型渠道。每个分组对应不同的上游 API 来源，价格倍率也不同。创建 API Key 时，你需要选择一个分组。分组决定了你调用 API 时的价格和可用渠道。

## 怎么选分组

- **使用 Claude 模型**：选 Claude 对应分组，支持 Claude Haiku、Opus、Sonnet、Fable 系列模型。
- **使用 GPT**：选对应分组，支持 GPT 相关模型。

## 倍率是什么意思

倍率是在模型官方定价基础上的价格系数。倍率越低，越便宜。

**实际费用 = 模型官方价格 × 分组倍率**

举个例子，假设某模型官方价格为 10 元 / M tokens：

| 分组 | 倍率 | 实际费用 |
|------|------|---------|
| GPT 分组 | 0.2x | 2 元 |
| Claude 分组 A | 0.3x | 3 元 |
| Claude 分组 B | 0.6x | 6 元 |

同一个分组内，不同模型的官方价格不同，所以最终费用也不同。详见「充值与计费」。

## 如何切换分组

分组是绑定在 Key 上的。要切换分组，创建一个新 Key 并选择不同的分组即可。
          `,
      },
      {
        id: 'billing',
        titleKey: 'Billing',
        updatedAt: '2026-07-06',
        body: `了解 YOUC 的计费方式和充值方法。

## 计费方式

YOUC 按实际 token 用量计费，费用计算公式：

\`\`\`
费用 = 分组倍率 × (输入 tokens × 输入单价 + 输出 tokens × 输出单价 + 缓存读取 tokens × 缓存读取单价 + 缓存创建 tokens × 缓存创建单价)
\`\`\`

- **分组倍率**：你的 Key 所在分组的倍率（见「模型与分组」）
- **输入单价**：模型每输入 token 的价格
- **输出单价**：模型每输出 token 的价格
- **缓存读取单价**：支持缓存计费的模型按缓存命中读取计费
- **缓存创建单价**：支持缓存写入的模型按缓存创建计费

在「模型广场」可以查看具体的模型价格。

| 参数 | 说明 |
|------|------|
| 分组倍率 | 你的 Key 所在分组的倍率 |
| 输入单价 | 模型每输入 token 的价格 |
| 输出单价 | 模型每输出 token 的价格 |
| 缓存读取单价 | 支持缓存计费的模型按缓存命中读取计费 |
| 缓存创建单价 | 支持缓存写入的模型按缓存创建计费 |

## 充值

在控制台的「钱包」页面充值：

1. 登录后进入「钱包」页面
2. 输入充值金额
3. 选择支付方式完成充值

也可以通过兑换码充值 —— 在钱包页面输入兑换码即可到账。

## 查看用量

在控制台可以查看：

- **仪表盘**：总体用量趋势、模型分布、请求次数
- **使用记录**：每一次 API 调用的详细记录（模型、token 数、费用）
          `,
      },
    ],
  },
  {
    key: 'tools',
    titleKey: 'Tool Setup',
    articles: [
      {
        id: 'cc-switch',
        titleKey: 'CC Switch',
        recommended: true,
        updatedAt: '2026-07-06',
        body: `CC Switch 提供图形化界面，可以一键配置和切换 Claude Code、Codex、Gemini CLI、OpenCode、OpenClaw 的 API 连接。

## 打开 CC Switch

访问 [ccswitch.lovable.app ↗](https://ccswitch.lovable.app) 即可使用。顶部标签栏可以切换不同的工具。

## 添加 YOUC 配置

1. 点击右上角「+」添加新配置
2. 填写供应商信息：

| 字段 | 填写内容 |
|------|---------|
| 供应商名称 | 自定义，如 \`youc_claude\` |
| API Key | 你的 Key（在控制台 API Keys 页面获取） |
| 请求地址 | \`{{serverAddress}}\` |

3. 点击「保存」

## 配置模型映射

向下滚动可以配置模型映射，将 Claude Code 的模型别名映射到你想用的模型：

| 字段 | 说明 |
|------|------|
| 主模型 | 工具默认使用的模型 |
| 推理模型 (Thinking) | 用于深度推理的模型 |
| Haiku 默认模型 | \`/model haiku\` 时使用的模型 |
| Sonnet 默认模型 | \`/model sonnet\` 时使用的模型 |
| Opus 默认模型 | \`/model opus\` 时使用的模型 |

勾选「写入通用配置」可以将配置应用到所有工具。

## 切换 Provider

在主界面中，选中你要使用的配置即可切换。支持自动故障转移 —— 当一个 Provider 不可用时自动切换到下一个。

## 支持的工具

| 工具 | 支持 |
|------|------|
| Claude Code | 支持 |
| Codex | 支持 |
| Gemini CLI | 支持 |
| OpenCode | 支持 |
| OpenClaw | 支持 |
| Cherry Studio | 不支持 CC Switch，请查看 Cherry Studio 配置页面手动配置 |

官方网站：[ccswitch.lovable.app](https://ccswitch.lovable.app) · GitHub：[github.com/farion1231/cc-switch](https://github.com/farion1231/cc-switch)`,
      },
      {
        id: 'claude-code',
        titleKey: 'Claude Code',
        updatedAt: '2026-07-06',
        body: `Claude Code 是 Anthropic 出品的 AI 编码代理，可以在终端中读取代码、编辑文件、运行命令。

## 安装

\`\`\`bash
curl -fsSL https://claude.ai/install.sh | bash
\`\`\``,
      },
      {
        id: 'codex',
        titleKey: 'Codex',
        updatedAt: '2026-07-06',
        body: `Codex 是 OpenAI 出品的 AI 编码代理，在终端中运行。

## 安装

\`\`\`bash
npm install -g @openai/codex
\`\`\``,
      },
      {
        id: 'gemini-cli',
        titleKey: 'Gemini CLI',
        updatedAt: '2026-07-06',
        body: `Gemini CLI 是 Google 出品的开源 AI 编码代理，在终端中运行。

## 安装

\`\`\`bash
npm install -g @google/gemini-cli
# 或通过 Homebrew
brew install gemini-cli
\`\`\``,
      },
      {
        id: 'opencode',
        titleKey: 'OpenCode',
        updatedAt: '2026-07-06',
        body: `OpenCode 是一个开源的 AI 编码代理，支持 75+ 模型提供商。

## 安装

\`\`\`bash
curl -fsSL https://opencode.ai/install | bash
# 或
npm install -g opencode-ai@latest
# 或
brew install anomalyco/tap/opencode
\`\`\``,
      },
      {
        id: 'openclaw',
        titleKey: 'OpenClaw',
        updatedAt: '2026-07-06',
        body: `OpenClaw 是一个开源个人 AI 助手，支持 WhatsApp、Telegram、Slack、Discord 等 24+ 消息平台。

## 安装

OpenClaw 的全局安装链路仍可能不稳定，建议先以官方文档为准确认最新安装方式。若官方仍推荐 npm 全局安装，再执行：

\`\`\`bash
npm install -g openclaw@latest
\`\`\``,
      },
      {
        id: 'cherry-studio',
        titleKey: 'Cherry Studio',
        updatedAt: '2026-07-06',
        body: `Cherry Studio 是一个开源的跨平台桌面 AI 聊天客户端，支持 Windows、macOS 和 Linux。

## 安装

前往 [cherry-ai.com](https://cherry-ai.com) 下载对应平台的安装包，或从 [GitHub Releases](https://github.com/CherryHQ/cherry-studio/releases) 下载。

## 配置 YOUC

1. 打开 Cherry Studio，点击左下角「设置」
2. 进入「模型提供商」页面
3. 点击「添加自定义提供商」

填写以下信息：

| 字段 | 填写内容 |
|------|---------|
| 提供商名称 | \`youc\` |
| API Key | \`sk-你的KEY\` |
| API 地址 | \`{{serverAddress}}/\` |

4. 添加你需要的模型名称，例如 \`claude-sonnet-4-20250514\`、\`gpt-4o\``,
      },
    ],
  },
]

export const HELP_ARTICLES: HelpArticle[] = HELP_SECTIONS.flatMap(
  (section) => section.articles
)

export interface HelpVariables {
  serverAddress: string
  apiBase: string
}

/** Fill the deployment-specific values used by the shared article bodies. */
export function applyHelpVariables(
  body: string,
  variables: HelpVariables
): string {
  return body
    .replaceAll('{{serverAddress}}', variables.serverAddress)
    .replaceAll('{{apiBase}}', variables.apiBase)
}
