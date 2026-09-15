package system_setting

import "github.com/QuantumNous/new-api/setting/config"

type LegalSettings struct {
	UserAgreement string `json:"user_agreement"`
	PrivacyPolicy string `json:"privacy_policy"`
}

// 默认启用站点的用户协议与隐私政策；管理员清空对应字段即视为关闭该文档。
var defaultLegalSettings = LegalSettings{
	UserAgreement: DefaultUserAgreement,
	PrivacyPolicy: DefaultPrivacyPolicy,
}

func init() {
	config.GlobalConfig.Register("legal", &defaultLegalSettings)
}

func GetLegalSettings() *LegalSettings {
	return &defaultLegalSettings
}
