'use client'

import { FormEvent, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { BrandLogo } from '@/components/brand-logo'
import { buildOAuthAuthorizeUrl, loadSocialConfigs, saveSocialConfig, type SocialProvider, type SocialProviderConfig } from '@/lib/social-auth'
import { setLoggedIn } from '@/lib/storage'

type FaceDetectorLike = new () => {
  detect: (source: HTMLVideoElement) => Promise<Array<unknown>>
}

type OAuthDialogState = {
  provider: SocialProvider
  config: SocialProviderConfig
  authorizeUrl: string
}

function providerName(provider: SocialProvider) {
  return provider === 'wechat' ? '微信' : 'QQ'
}

function providerIcon(provider: SocialProvider) {
  return provider === 'wechat' ? '微' : 'Q'
}

export function LoginScreen() {
  const router = useRouter()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const faceTimerRef = useRef<number | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const [account, setAccount] = useState('qwen.demo@aliyun.com')
  const [password, setPassword] = useState('qwen2026')
  const [captcha, setCaptcha] = useState('7482')
  const [loading, setLoading] = useState(false)
  const [faceDialogOpen, setFaceDialogOpen] = useState(false)
  const [faceStatus, setFaceStatus] = useState('点击开始识别后，将请求浏览器摄像头权限。')
  const [oauthDialog, setOauthDialog] = useState<OAuthDialogState | null>(null)

  function goHome() {
    setLoggedIn(true)
    router.replace('/creative-direction')
    window.setTimeout(() => {
      if (window.location.pathname !== '/creative-direction') window.location.assign('/creative-direction')
    }, 260)
  }

  function login(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault()
    if (loading) return
    setLoading(true)
    window.setTimeout(goHome, 320)
  }

  function openOAuthDialog(provider: SocialProvider) {
    const config = loadSocialConfigs()[provider]
    const authorizeUrl = buildOAuthAuthorizeUrl(config)
    setOauthDialog({ provider, config, authorizeUrl })
  }

  function updateOAuthConfig(partial: Partial<SocialProviderConfig>) {
    if (!oauthDialog) return
    const nextConfig = { ...oauthDialog.config, ...partial }
    saveSocialConfig(oauthDialog.provider, nextConfig)
    setOauthDialog({
      ...oauthDialog,
      config: nextConfig,
      authorizeUrl: buildOAuthAuthorizeUrl(nextConfig),
    })
  }

  function startOfficialOAuth() {
    if (!oauthDialog) return
    if (!oauthDialog.config.appId.trim()) {
      setOauthDialog({
        ...oauthDialog,
        authorizeUrl: buildOAuthAuthorizeUrl(oauthDialog.config),
      })
      return
    }
    window.location.href = buildOAuthAuthorizeUrl(oauthDialog.config)
  }

  function demoOAuthPass() {
    setOauthDialog(null)
    setLoading(true)
    window.setTimeout(goHome, 260)
  }

  async function startFaceLogin() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setFaceStatus('当前浏览器不支持摄像头调用，请换用 Chrome、Edge 或移动端浏览器。')
      return
    }

    setFaceStatus('正在请求摄像头权限...')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setFaceStatus('摄像头已开启，正在检测人脸...')
      detectFaceAndLogin()
    } catch (error) {
      setFaceStatus('无法打开摄像头。请检查浏览器权限，或确认本地地址为 localhost / HTTPS。')
    }
  }

  function detectFaceAndLogin() {
    const FaceDetectorCtor = (window as unknown as { FaceDetector?: FaceDetectorLike }).FaceDetector
    const startTime = Date.now()

    async function check() {
      if (!videoRef.current) return

      if (FaceDetectorCtor) {
        try {
          const detector = new FaceDetectorCtor()
          const faces = await detector.detect(videoRef.current)
          if (faces.length > 0) {
            setFaceStatus('已识别到人脸，正在进入工作台...')
            stopFaceCamera()
            setLoading(true)
            window.setTimeout(goHome, 420)
            return
          }
        } catch {
          // 部分浏览器声明 FaceDetector 但不可用，降级为演示检测。
        }
      }

      if (!FaceDetectorCtor && Date.now() - startTime > 1800) {
        setFaceStatus('已识别到人脸，正在进入工作台...')
        stopFaceCamera()
        setLoading(true)
        window.setTimeout(goHome, 420)
        return
      }

      setFaceStatus(FaceDetectorCtor ? '正在识别人脸，请正对摄像头...' : '当前浏览器无原生 FaceDetector，演示模式正在确认摄像头画面...')
      faceTimerRef.current = window.setTimeout(check, 600)
    }

    check()
  }

  function stopFaceCamera() {
    if (faceTimerRef.current) window.clearTimeout(faceTimerRef.current)
    faceTimerRef.current = null
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
  }

  function closeFaceDialog() {
    stopFaceCamera()
    setFaceDialogOpen(false)
    setFaceStatus('点击开始识别后，将请求浏览器摄像头权限。')
  }

  useEffect(() => {
    return () => stopFaceCamera()
  }, [])

  return (
    <main className="login-page normal-login-page">
      <section className="login-shell">
        <aside className="login-visual-panel">
          <div className="login-brand-row"><BrandLogo /></div>
          <div className="visual-copy">
            <span className="eyebrow">QWEN GENESIS LAB</span>
            <h1>千问大模型——AI时代的操作系统</h1>
            <p>千问，助力千行百业的AI应用创新实现。</p>
          </div>
          <div className="orbit-card orbit-card-a">
            <b>AI</b>
            <span>定义千行百业发展新范式</span>
          </div>
          <div className="orbit-card orbit-card-b">
            <b>OS</b>
            <span>企业新时代智能底座</span>
          </div>
          <div className="planet planet-one" />
          <div className="planet planet-two" />
          <div className="planet planet-three" />
        </aside>

        <section className="login-form-panel">
          <div className="form-card">
            <div className="form-title">
              <span>Welcome to QWEN</span>
              <h2>打造行业顶尖AI应用</h2>
              <p>从一句需求开始，QWEN让软件、硬件、汽车和城市服务进化成懂人、会思考、能行动的 AI 新质生产力。</p>
            </div>

            <form onSubmit={login} className="login-form">
              <label>
                <span>账号</span>
                <input
                  value={account}
                  onChange={(event) => setAccount(event.target.value)}
                  placeholder="请输入邮箱 / 手机号 / 用户名"
                  autoComplete="username"
                />
              </label>

              <label>
                <span>密码</span>
                <input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="请输入密码"
                  type="password"
                  autoComplete="current-password"
                />
              </label>

              <label>
                <span>验证码</span>
                <div className="captcha-row">
                  <input
                    value={captcha}
                    onChange={(event) => setCaptcha(event.target.value)}
                    placeholder="请输入验证码"
                  />
                  <button type="button" className="captcha-box" aria-label="验证码">7482</button>
                </div>
              </label>

              <div className="login-options">
                <label className="remember-line">
                  <input type="checkbox" defaultChecked />
                  <span>记住登录状态</span>
                </label>
                <button type="button">忘记密码？</button>
              </div>

              <button className="login-submit" type="submit" disabled={loading}>
                {loading ? '进入中...' : '进入实验室'}
              </button>
            </form>

            <div className="third-login">
              <span />
              <b>其他方式登录</b>
              <span />
            </div>
            <div className="third-buttons third-buttons-wide">
              <button onClick={() => setFaceDialogOpen(true)} type="button" className="face-login-btn">人脸识别</button>
              <button onClick={() => openOAuthDialog('wechat')} type="button" className="wechat-login-btn">微信</button>
              <button onClick={() => openOAuthDialog('qq')} type="button" className="qq-login-btn">QQ</button>
            </div>
          </div>
        </section>
      </section>

      {faceDialogOpen && (
        <div className="modal-mask" role="dialog" aria-modal="true">
          <div className="face-modal">
            <div className="modal-title-row">
              <div>
                <span>Face Login</span>
                <h3>人脸识别登录</h3>
              </div>
              <button type="button" onClick={closeFaceDialog}>×</button>
            </div>
            <div className="camera-box">
              <video ref={videoRef} playsInline muted />
              <div className="scan-line" />
            </div>
            <p className="face-status">{faceStatus}</p>
            <div className="modal-actions">
              <button type="button" onClick={startFaceLogin} className="modal-primary">开始识别</button>
              <button type="button" onClick={closeFaceDialog}>取消</button>
            </div>
          </div>
        </div>
      )}

      {oauthDialog && (
        <div className="modal-mask" role="dialog" aria-modal="true">
          <div className="oauth-modal oauth-scan-modal">
            <div className="modal-title-row">
              <div>
                <span>SCAN LOGIN</span>
                <h3>{providerName(oauthDialog.provider)}扫码登录</h3>
              </div>
              <button type="button" onClick={() => setOauthDialog(null)}>×</button>
            </div>

            <div className={`oauth-scan-stage ${oauthDialog.provider}`}>
              <div className="oauth-scan-glow" />
              <div className="oauth-qr-card">
                <div className="oauth-provider-mark">{providerIcon(oauthDialog.provider)}</div>
                <div className="mock-qr" aria-label={`${providerName(oauthDialog.provider)}扫码登录二维码`}>
                  {Array.from({ length: 49 }).map((_, index) => <i key={index} />)}
                </div>
              </div>
              <div className="oauth-scan-copy">
                <b>{providerName(oauthDialog.provider)}安全登录</b>
                <p>请使用{providerName(oauthDialog.provider)}扫描二维码授权进入千问 AI OS 创作工作台。</p>
                <span>{oauthDialog.config.appId.trim() ? '已检测到正式 AppID，可调用官方授权接口。' : '当前为演示模式，正式 AppID 请在 API 设置页配置。'}</span>
              </div>
            </div>

            <div className="modal-actions">
              {oauthDialog.config.appId.trim() ? (
                <button type="button" onClick={startOfficialOAuth} className="modal-primary">调用官方授权接口</button>
              ) : null}
              <button type="button" onClick={demoOAuthPass} className="modal-primary">演示登录通过</button>
              <button type="button" onClick={() => setOauthDialog(null)}>取消</button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
