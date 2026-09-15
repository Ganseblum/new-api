package system_setting

import (
	"strings"
	"testing"

	"github.com/stretchr/testify/require"
)

// 默认文案为空会让 /api/status 报告 user_agreement_enabled / privacy_policy_enabled
// 为 false，页脚法务链接与注册同意勾选随之一并消失。
func TestDefaultLegalDocumentsShipWithContent(t *testing.T) {
	legal := GetLegalSettings()

	require.NotEmpty(t, strings.TrimSpace(legal.UserAgreement))
	require.NotEmpty(t, strings.TrimSpace(legal.PrivacyPolicy))
}

func TestDefaultAboutContentShipsWithContent(t *testing.T) {
	require.NotEmpty(t, strings.TrimSpace(DefaultAbout))
}
