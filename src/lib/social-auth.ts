export type SocialProvider = 'wechat' | 'qq'

export interface SocialProviderConfig {
  provider: SocialProvider
  appId: string
  redirectUri: string
  scope: string
  state: string
}

const SOCIAL_KEY = 'qwen_artlab_social_auth_v2'

const defaults: Record<SocialProvider, SocialProviderConfig> = {
  wechat: {
    provider: 'wechat',
    appId: '',
    redirectUri: 'http://localhost:3018/auth/callback?provider=wechat',
    scope: 'snsapi_login',
    state: 'qwen_artlab_wechat'
  },
  qq: {
    provider: 'qq',
    appId: '',
    redirectUri: 'http://localhost:3018/auth/callback?provider=qq',
    scope: 'get_user_info',
    state: 'qwen_artlab_qq'
  }
}

export function loadSocialConfigs(): Record<SocialProvider, SocialProviderConfig> {
  if (typeof window === 'undefined') return defaults
  try {
    const raw = window.localStorage.getItem(SOCIAL_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    return {
      wechat: { ...defaults.wechat, ...parsed.wechat },
      qq: { ...defaults.qq, ...parsed.qq }
    }
  } catch {
    return defaults
  }
}

export function saveSocialConfig(provider: SocialProvider, config: SocialProviderConfig) {
  if (typeof window === 'undefined') return
  const all = loadSocialConfigs()
  all[provider] = config
  window.localStorage.setItem(SOCIAL_KEY, JSON.stringify(all))
}

export function buildOAuthAuthorizeUrl(config: SocialProviderConfig) {
  const redirect = encodeURIComponent(config.redirectUri)
  const state = encodeURIComponent(config.state || `qwen_artlab_${config.provider}`)
  if (config.provider === 'wechat') {
    return `https://open.weixin.qq.com/connect/qrconnect?appid=${encodeURIComponent(config.appId)}&redirect_uri=${redirect}&response_type=code&scope=${encodeURIComponent(config.scope)}&state=${state}#wechat_redirect`
  }
  return `https://graph.qq.com/oauth2.0/authorize?response_type=code&client_id=${encodeURIComponent(config.appId)}&redirect_uri=${redirect}&scope=${encodeURIComponent(config.scope)}&state=${state}`
}
