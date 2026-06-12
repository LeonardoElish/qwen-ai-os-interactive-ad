import { defaultApiSettings } from '@/config/api-types'
import type { ApiSettingsMap } from '@/lib/types'

const KEY = 'qwen_artlab_api_settings_v2'
const LOGIN_KEY = 'qwen_artlab_logged_in_v2'

export function loadApiSettings(): ApiSettingsMap {
  if (typeof window === 'undefined') return defaultApiSettings
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return defaultApiSettings
    const parsed = JSON.parse(raw)
    return { ...defaultApiSettings, ...parsed }
  } catch {
    return defaultApiSettings
  }
}

export function saveApiSettings(settings: ApiSettingsMap) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(KEY, JSON.stringify(settings))
}

export function isLoggedIn() {
  if (typeof window === 'undefined') return false
  return window.localStorage.getItem(LOGIN_KEY) === '1'
}

export function setLoggedIn(value: boolean) {
  if (typeof window === 'undefined') return
  if (value) window.localStorage.setItem(LOGIN_KEY, '1')
  else window.localStorage.removeItem(LOGIN_KEY)
}
