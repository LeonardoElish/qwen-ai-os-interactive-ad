'use client'

import { useEffect, useMemo, useState } from 'react'
import { WorkspaceShell } from '@/components/workspace-shell'
import { apiTypeLabels, apiTypeList } from '@/config/api-types'
import type { ApiSettingsMap, ApiType, GenerateResult } from '@/lib/types'
import { loadApiSettings, saveApiSettings } from '@/lib/storage'

export function ApiSettingsPage() {
  const isProductionBuild = process.env.NODE_ENV === 'production'

  if (isProductionBuild) {
    return (
      <WorkspaceShell>
        <div className="settings-layout">
          <section className="settings-main">
            <div className="page-head settings-head">
              <div>
                <span className="page-step">VERCEL ENV MODE</span>
                <h1>线上环境已切换为服务端密钥模式</h1>
                <p>为保证 Vercel 部署安全，生产环境不再允许在前端录入或保存 API Key。真实接口将只读取 Vercel Project Settings 中配置的环境变量；未配置时自动降级为演示结果。</p>
              </div>
            </div>
            <section className="api-form-card">
              <div className="security-note">
                <b>需要在 Vercel 配置的环境变量</b>
                <p><code>DASHSCOPE_API_KEY</code>：阿里云百炼 / DashScope API Key。</p>
                <p><code>QWEN_API_KEY</code>：可选，作为千问接口备用 Key。</p>
                <p><code>NEXT_PUBLIC_APP_URL</code>：可选，填写线上体验链接，用于分享页二维码和展示。</p>
              </div>
              <div className="security-note">
                <b>部署策略</b>
                <p>文本生成、文生图、图生视频等请求仍通过 <code>/api/ai/generate</code> 代理发出；万相异步任务通过前端轮询 <code>/api/ai/task-status</code>，避免 Vercel Serverless Function 长时间阻塞。</p>
              </div>
            </section>
          </section>
        </div>
      </WorkspaceShell>
    )
  }

  const [settings, setSettings] = useState<ApiSettingsMap>(() => loadApiSettings())
  const [active, setActive] = useState<ApiType>('qwenText')
  const [message, setMessage] = useState('')
  const [testResult, setTestResult] = useState<GenerateResult | null>(null)
  const current = settings[active]

  useEffect(() => {
    setSettings(loadApiSettings())
  }, [])

  const enabledCount = useMemo(() => Object.values(settings).filter((item) => item.enabled).length, [settings])

  function patch<K extends keyof ApiSettingsMap[ApiType]>(key: K, value: ApiSettingsMap[ApiType][K]) {
    setSettings((prev) => ({
      ...prev,
      [active]: { ...prev[active], [key]: value }
    }))
  }

  function save() {
    saveApiSettings(settings)
    setMessage('已保存到浏览器 localStorage。其他页面调用生成时会自动读取。')
    setTimeout(() => setMessage(''), 2400)
  }

  function cleanBaseUrlInput(value: string) {
    return value.trim().replace(/^(GET|POST|PUT|PATCH|DELETE)\s+/i, '')
  }

  async function test() {
    setMessage('')
    setTestResult(null)
    const res = await fetch('/api/ai/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pageId: 'api-settings',
        apiType: active,
        prompt: `请用80字说明${apiTypeLabels[active]}可以如何支持千问大模型互动广告创作。`,
        settings
      })
    })
    setTestResult(await res.json())
  }

  return (
    <WorkspaceShell>
      <div className="settings-layout">
        <section className="settings-main">
          <div className="page-head settings-head">
            <div>
              <span className="page-step">API CONTROL CENTER</span>
              <h1>多模态 API 接口设置</h1>
              <p>统一配置千问文本、视觉理解、AI Coding、Agent工作流，以及万相文生图、图生视频、文生视频、视频编辑等接口。当前启用 {enabledCount} 个接口。</p>
            </div>
            <button className="primary-action compact" onClick={save}>保存全部接口</button>
          </div>

          <div className="api-settings-grid">
            <aside className="api-list">
              {apiTypeList.map((type) => (
                <button key={type} className={active === type ? 'active' : ''} onClick={() => setActive(type)}>
                  <span>{settings[type].enabled ? '●' : '○'}</span>
                  {apiTypeLabels[type]}
                </button>
              ))}
            </aside>

            <section className="api-form-card">
              <div className="api-form-title">
                <div>
                  <h2>{apiTypeLabels[active]}</h2>
                  <p>{current.providerName}</p>
                </div>
                <label className="switch"><input type="checkbox" checked={current.enabled} onChange={(e) => patch('enabled', e.target.checked)} /><span />启用</label>
              </div>

              <div className="form-grid">
                <label>Provider 名称<input value={current.providerName} onChange={(e) => patch('providerName', e.target.value)} /></label>
                <label>Model<input value={current.model} onChange={(e) => patch('model', e.target.value)} /></label>
                <label className="span-2">Base URL / Endpoint<input value={current.baseUrl} onChange={(e) => patch('baseUrl', cleanBaseUrlInput(e.target.value))} placeholder="只填写 https://...，不要填写 POST / GET" /></label>
                <label className="span-2">API Key<input value={current.apiKey} onChange={(e) => patch('apiKey', e.target.value)} placeholder="sk-... 或留空走服务端 .env / Mock" type="password" /></label>
                <label>Method<select value={current.method} onChange={(e) => patch('method', e.target.value as 'POST' | 'GET')}><option>POST</option><option>GET</option></select></label>
                <label>Payload 模式<select value={current.payloadMode} onChange={(e) => patch('payloadMode', e.target.value as ApiSettingsMap[ApiType]['payloadMode'])}><option value="openai-chat">openai-chat</option><option value="dashscope-compatible">dashscope-compatible</option><option value="custom-json">custom-json</option><option value="mock">mock</option></select></label>
              </div>

              <p className="api-form-helper">注意：Base URL 只填写接口地址本身，例如 https://dashscope.aliyuncs.com/api/v1/services/aigc/video-generation/video-synthesis。不要把 POST 写进输入框，Method 已在下方单独选择。</p>

              <div className="settings-actions">
                <button onClick={save}>保存配置</button>
                <button className="primary-action compact" onClick={test}>测试当前接口</button>
              </div>
              {message ? <div className="save-message">{message}</div> : null}
              {testResult ? <div className="settings-test-result"><b>{testResult.mode}</b><pre>{testResult.content}</pre></div> : null}

              <div className="security-note">
                <b>说明</b>
                <p>参赛演示可在前端录入接口并保存到本地浏览器；真实上线建议只在服务端 .env.local 中保存密钥。部署到秒悟 Meoo 或其他云端平台时，应使用环境变量托管密钥，前端只提交页面ID、接口类型和提示词。</p>
              </div>
            </section>
          </div>
        </section>
      </div>
    </WorkspaceShell>
  )
}
