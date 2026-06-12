'use client'

import { useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from 'react'
import { apiTypeLabels } from '@/config/api-types'
import type { ApiType, GenerateAsset, GenerateResult, LabPage } from '@/lib/types'
import { loadApiSettings } from '@/lib/storage'
import { safeJson } from '@/lib/utils'

type StudioTab = 'text' | 'image' | 'video'
type VideoMode = 'text-to-video' | 'image-to-video'

interface ImageFormState {
  prompt: string
  style: string
  aspectRatio: string
  useCase: string
}

interface VideoFormState {
  prompt: string
  mode: VideoMode
  duration: number
  aspectRatio: string
  cameraMotion: string
  imageUrl: string
}

const tabCopy: Record<StudioTab, { title: string; desc: string }> = {
  text: {
    title: '文案与脚本',
    desc: '调用千问生成标题、脚本、分镜、作品说明与传播文案。'
  },
  image: {
    title: '图像与海报',
    desc: '调用万相生成主视觉海报、关键帧、概念图和页面视觉素材。'
  },
  video: {
    title: '视频与动态片段',
    desc: '调用万相完成文生视频、图生视频与广告片段预演。'
  }
}

const imagePresets = ['未来科技', '影视广告', '霓虹极光', '数字生命', '产品海报']
const imageRatios = ['1:1', '4:3', '16:9', '9:16']
const videoRatios = ['16:9', '9:16', '1:1']
const videoMotions = ['slow pan', 'push in', 'orbit', 'tracking shot']

export function GeneratePanel({ page }: { page: LabPage }) {
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<StudioTab>('text')
  const [loadingTab, setLoadingTab] = useState<StudioTab | null>(null)
  const [autoPollingTab, setAutoPollingTab] = useState<StudioTab | null>(null)
  const autoPollTimers = useRef<Partial<Record<Extract<StudioTab, 'image' | 'video'>, ReturnType<typeof setTimeout>>>>({})
  const autoPollAttempts = useRef<Partial<Record<Extract<StudioTab, 'image' | 'video'>, number>>>({})
  const [textPrompt, setTextPrompt] = useState(page.defaultPrompt)
  const [textResult, setTextResult] = useState<GenerateResult | null>(null)
  const [imageForm, setImageForm] = useState<ImageFormState>(() => getDefaultImageState(page))
  const [imageResult, setImageResult] = useState<GenerateResult | null>(null)
  const [videoForm, setVideoForm] = useState<VideoFormState>(() => getDefaultVideoState(page))
  const [videoResult, setVideoResult] = useState<GenerateResult | null>(null)

  useEffect(() => {
    setTextPrompt(page.defaultPrompt)
    setImageForm(getDefaultImageState(page))
    setVideoForm(getDefaultVideoState(page))
    setTextResult(null)
    setImageResult(null)
    setVideoResult(null)
    setAutoPollingTab(null)
  }, [page])

  useEffect(() => {
    return () => {
      clearAutoPoll('image')
      clearAutoPoll('video')
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const modalTitle = useMemo(() => tabCopy[activeTab], [activeTab])

  function clearAutoPoll(tab: Extract<StudioTab, 'image' | 'video'>) {
    const timer = autoPollTimers.current[tab]
    if (timer) clearTimeout(timer)
    autoPollTimers.current[tab] = undefined
    autoPollAttempts.current[tab] = 0
    setAutoPollingTab((current) => (current === tab ? null : current))
  }

  function isPendingTask(status?: string) {
    const normalized = (status || '').toUpperCase()
    return ['PENDING', 'RUNNING', 'QUEUED', 'SUBMITTED'].includes(normalized)
  }

  async function pollTask(result: GenerateResult, tab: Extract<StudioTab, 'image' | 'video'>, silent = false): Promise<GenerateResult | null> {
    if (!result.taskId) return null
    if (!silent) setLoadingTab(tab)
    try {
      const res = await fetch('/api/ai/task-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apiType: result.apiType,
          taskId: result.taskId,
          settings: loadApiSettings(),
          waitForCompletion: false
        })
      })
      const data = (await res.json()) as GenerateResult
      if (tab === 'image') setImageResult(data)
      if (tab === 'video') setVideoResult(data)
      return data
    } catch (error) {
      const failure: GenerateResult = {
        ok: false,
        mode: 'mock',
        apiType: result.apiType,
        title: '任务查询失败',
        content: error instanceof Error ? error.message : '未知错误',
        outputType: tab,
        taskId: result.taskId
      }
      if (tab === 'image') setImageResult(failure)
      if (tab === 'video') setVideoResult(failure)
      return failure
    } finally {
      if (!silent) setLoadingTab(null)
    }
  }

  function startClientPolling(result: GenerateResult, tab: Extract<StudioTab, 'image' | 'video'>) {
    if (!result.taskId || (result.assets && result.assets.length)) return
    clearAutoPoll(tab)
    setAutoPollingTab(tab)
    autoPollAttempts.current[tab] = 0

    const tick = async () => {
      autoPollAttempts.current[tab] = (autoPollAttempts.current[tab] || 0) + 1
      const latest = await pollTask(result, tab, true)
      const attempts = autoPollAttempts.current[tab] || 0

      if (!latest) {
        clearAutoPoll(tab)
        return
      }

      if ((latest.assets && latest.assets.length) || !isPendingTask(latest.taskStatus) || attempts >= 30) {
        clearAutoPoll(tab)
        return
      }

      autoPollTimers.current[tab] = setTimeout(tick, 6000)
    }

    autoPollTimers.current[tab] = setTimeout(tick, 6000)
  }


  async function callApi(tab: StudioTab) {
    setLoadingTab(tab)
    if (tab === 'text') setTextResult(null)
    if (tab === 'image') setImageResult(null)
    if (tab === 'video') setVideoResult(null)

    const request = buildRequest(page, tab, {
      textPrompt,
      imageForm,
      videoForm
    })

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...request, settings: loadApiSettings() })
      })
      const data = (await res.json()) as GenerateResult
      if (tab === 'text') setTextResult(data)
      if (tab === 'image') setImageResult(data)
      if (tab === 'video') setVideoResult(data)

      if ((tab === 'image' || tab === 'video') && data.taskId && !(data.assets && data.assets.length)) {
        startClientPolling(data, tab)
      }
    } catch (error) {
      const failure: GenerateResult = {
        ok: false,
        mode: 'mock',
        apiType: tab === 'image' ? 'wanxiangTextToImage' : tab === 'video' ? 'wanxiangTextToVideo' : 'qwenText',
        title: '调用失败',
        content: error instanceof Error ? error.message : '未知错误',
        outputType: tab
      }
      if (tab === 'text') setTextResult(failure)
      if (tab === 'image') setImageResult(failure)
      if (tab === 'video') setVideoResult(failure)
    } finally {
      setLoadingTab(null)
    }
  }

  return (
    <>
      <section className="ai-generate-entry-card ai-studio-entry-card">
        <div className="ai-generate-entry-copy">
          <span>MULTIMODAL AI STUDIO</span>
          <h2>AI多模态生成工作台</h2>
          <p>
            不再把生成结果塞进侧边栏。这里将千问文本、万相图像、万相视频整合为一个模型窗口，适合脚本、海报、关键帧和广告片段的一站式生成体验。
          </p>
        </div>
        <div className="ai-generate-entry-actions ai-studio-entry-actions">
          <button type="button" onClick={() => setOpen(true)}>打开模型窗口</button>
          <small>支持文本 / 图像 / 视频三种生成模式，统一通过服务端代理真实接口。</small>
        </div>
      </section>

      {open ? (
        <div className="ai-generate-modal-mask ai-studio-mask" role="dialog" aria-modal="true" onMouseDown={() => setOpen(false)}>
          <section className="ai-generate-modal-window ai-studio-window" onMouseDown={(event) => event.stopPropagation()}>
            <header className="ai-generate-modal-head ai-studio-head">
              <div>
                <span>QWEN × WANXIANG CREATIVE STUDIO</span>
                <h2>{modalTitle.title}</h2>
                <p>{modalTitle.desc} 当前页面：{page.tab}。</p>
              </div>
              <button type="button" aria-label="关闭生成窗口" onClick={() => setOpen(false)}>×</button>
            </header>

            <div className="ai-studio-tabbar">
              {(['text', 'image', 'video'] as StudioTab[]).map((tab) => (
                <button
                  type="button"
                  key={tab}
                  className={activeTab === tab ? 'is-active' : ''}
                  onClick={() => setActiveTab(tab)}
                >
                  <span>{tab === 'text' ? '千问文本' : tab === 'image' ? '万相图像' : '万相视频'}</span>
                  <b>{tabCopy[tab].title}</b>
                  <small>{tabCopy[tab].desc}</small>
                </button>
              ))}
            </div>

            <div className="ai-generate-modal-grid ai-studio-grid">
              <div className="ai-generate-config-panel ai-studio-config-panel">
                {activeTab === 'text' ? (
                  <TextStudioPanel
                    page={page}
                    prompt={textPrompt}
                    setPrompt={setTextPrompt}
                    loading={loadingTab === 'text'}
                    run={() => callApi('text')}
                  />
                ) : null}
                {activeTab === 'image' ? (
                  <ImageStudioPanel
                    page={page}
                    form={imageForm}
                    setForm={setImageForm}
                    loading={loadingTab === 'image'}
                    run={() => callApi('image')}
                  />
                ) : null}
                {activeTab === 'video' ? (
                  <VideoStudioPanel
                    page={page}
                    form={videoForm}
                    setForm={setVideoForm}
                    loading={loadingTab === 'video'}
                    run={() => callApi('video')}
                  />
                ) : null}
              </div>

              <div className="ai-generate-result-panel ai-studio-result-panel">
                {activeTab === 'text' ? <TextResultView result={textResult} page={page} /> : null}
                {activeTab === 'image' ? <MediaResultView result={imageResult} emptyTitle="图像结果将在这里显示" emptyDesc="适合生成主视觉海报、AI新物种概念图、关键帧和页面插图。" polling={loadingTab === 'image'} autoPolling={autoPollingTab === 'image'} onPollTask={(result) => pollTask(result, 'image')} /> : null}
                {activeTab === 'video' ? <MediaResultView result={videoResult} emptyTitle="视频结果将在这里显示" emptyDesc="适合预演 8 到 15 秒广告片段、图生视频和尾帧定格。" polling={loadingTab === 'video'} autoPolling={autoPollingTab === 'video'} onPollTask={(result) => pollTask(result, 'video')} /> : null}
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </>
  )
}

function TextStudioPanel({
  page,
  prompt,
  setPrompt,
  loading,
  run
}: {
  page: LabPage
  prompt: string
  setPrompt: (value: string) => void
  loading: boolean
  run: () => void
}) {
  return (
    <>
      {page.demo ? (
        <div className="api-scene-card modal-api-scene-card studio-scene-card">
          <span>场景演示</span>
          <b>{page.demo.label}</b>
          <p>{page.demo.userInput}</p>
        </div>
      ) : null}

      <div className="io-grid stage3-io-grid modal-io-grid">
        <div><b>输入</b>{page.inputs.map((item) => <span key={item}>{item}</span>)}</div>
        <div><b>输出</b>{page.outputs.map((item) => <span key={item}>{item}</span>)}</div>
      </div>

      <div className="studio-mini-board">
        <div>
          <span>推荐生成</span>
          <b>脚本 / 标题 / 分镜 / 旁白 / 作品说明</b>
        </div>
        <div className="studio-chip-row">
          <button type="button" onClick={() => setPrompt(page.defaultPrompt)}>重置为页面默认需求</button>
          <button type="button" onClick={() => setPrompt(`请基于当前页面“${page.title}”生成一个适合分享页展示的30秒广告脚本，包含标题、4个分镜、旁白、尾帧Slogan。`)}>生成30秒广告脚本</button>
        </div>
      </div>

      <label className="field-label modal-field-label">提示词 / 生成需求</label>
      <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} />

      <button className="primary-action stage3-primary-action modal-generate-button" onClick={run} disabled={loading}>
        {loading ? '调用中...' : `调用 ${apiTypeLabels[resolveTextApiType(page)]}`}
      </button>

      <div className="real-api-note modal-real-api-note">
        当前将调用 <code>POST /api/ai/generate</code>，由服务端代理千问文本接口。适合生成脚本、文案、作品说明和页面讲解词。
      </div>
    </>
  )
}

function ImageStudioPanel({
  page,
  form,
  setForm,
  loading,
  run
}: {
  page: LabPage
  form: ImageFormState
  setForm: Dispatch<SetStateAction<ImageFormState>>
  loading: boolean
  run: () => void
}) {
  return (
    <>
      <div className="studio-dual-card-grid">
        <div className="studio-mini-board">
          <span>图像任务</span>
          <b>文生图 / 海报 / 关键帧</b>
          <p>让万相承接“灵感到画面”的那一步，输出可直接插入页面的视觉结果。</p>
        </div>
        <div className="studio-mini-board">
          <span>页面关联</span>
          <b>{page.title}</b>
          <p>推荐为当前页面生成 1 张主视觉海报 + 2 张辅助概念图，统一整体设计语言。</p>
        </div>
      </div>

      <div className="studio-field-grid two-cols">
        <label>
          <span>视觉风格</span>
          <select value={form.style} onChange={(e) => setForm((prev) => ({ ...prev, style: e.target.value }))}>
            {imagePresets.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label>
          <span>画幅比例</span>
          <select value={form.aspectRatio} onChange={(e) => setForm((prev) => ({ ...prev, aspectRatio: e.target.value }))}>
            {imageRatios.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>

      <label className="field-label modal-field-label">用途</label>
      <input value={form.useCase} onChange={(e) => setForm((prev) => ({ ...prev, useCase: e.target.value }))} placeholder="例如：登录页海报 / 分享页主视觉 / 场景概念图" />

      <div className="studio-chip-row soft-wrap">
        {[
          '生成一张“AI时代的操作系统”首页海报',
          '生成一张AI新物种概念海报',
          '生成一张自动驾驶场景关键帧',
          '生成一张灵感到成片的工作台海报'
        ].map((item) => (
          <button type="button" key={item} onClick={() => setForm((prev) => ({ ...prev, prompt: item }))}>{item}</button>
        ))}
      </div>

      <label className="field-label modal-field-label">图像提示词</label>
      <textarea value={form.prompt} onChange={(e) => setForm((prev) => ({ ...prev, prompt: e.target.value }))} />

      <button className="primary-action stage3-primary-action modal-generate-button" onClick={run} disabled={loading}>
        {loading ? '生成中...' : '调用 万相文生图接口'}
      </button>

      <div className="real-api-note modal-real-api-note">
        图像任务会附带风格、比例和页面语境一起提交。若现场未配置可用权限，将自动展示演示海报资产，保证评审体验完整。
      </div>
    </>
  )
}

function VideoStudioPanel({
  page,
  form,
  setForm,
  loading,
  run
}: {
  page: LabPage
  form: VideoFormState
  setForm: Dispatch<SetStateAction<VideoFormState>>
  loading: boolean
  run: () => void
}) {
  return (
    <>
      <div className="studio-mode-switch">
        <button type="button" className={form.mode === 'text-to-video' ? 'is-active' : ''} onClick={() => setForm((prev) => ({ ...prev, mode: 'text-to-video' }))}>文生视频</button>
        <button type="button" className={form.mode === 'image-to-video' ? 'is-active' : ''} onClick={() => setForm((prev) => ({ ...prev, mode: 'image-to-video' }))}>图生视频</button>
      </div>

      <div className="studio-field-grid three-cols">
        <label>
          <span>时长</span>
          <select value={String(form.duration)} onChange={(e) => setForm((prev) => ({ ...prev, duration: Number(e.target.value) }))}>
            {[5, 8, 10, 15].map((item) => <option key={item} value={item}>{item}s</option>)}
          </select>
        </label>
        <label>
          <span>画幅比例</span>
          <select value={form.aspectRatio} onChange={(e) => setForm((prev) => ({ ...prev, aspectRatio: e.target.value }))}>
            {videoRatios.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label>
          <span>镜头运动</span>
          <select value={form.cameraMotion} onChange={(e) => setForm((prev) => ({ ...prev, cameraMotion: e.target.value }))}>
            {videoMotions.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>

      {form.mode === 'image-to-video' ? (
        <label className="modal-field-label">
          <span>首帧图片 URL</span>
          <input
            value={form.imageUrl}
            onChange={(e) => setForm((prev) => ({ ...prev, imageUrl: e.target.value }))}
            placeholder="请输入公网可访问的图片 URL，用于图生视频真实调用"
          />
        </label>
      ) : null}

      <div className="studio-mini-board">
        <span>视频任务</span>
        <b>{form.mode === 'text-to-video' ? '一句灵感生成广告片段' : '让静态画面开始运动'}</b>
        <p>
          当前页面 <b>{page.tab}</b> 推荐视频方向：{page.audience === '内容创作者' ? '从灵感到成片的创作流程预演' : '用未来场景片段证明千问是AI时代的操作系统'}。
        </p>
      </div>

      <div className="studio-chip-row soft-wrap">
        {[
          '生成一段8秒未来城市开机镜头',
          '生成一段自动驾驶理解复杂路口的视频片段',
          '生成一段AI新物种醒来的广告镜头',
          '生成一段从脚本到成片的创作流程短片'
        ].map((item) => (
          <button type="button" key={item} onClick={() => setForm((prev) => ({ ...prev, prompt: item }))}>{item}</button>
        ))}
      </div>

      <label className="field-label modal-field-label">视频提示词</label>
      <textarea value={form.prompt} onChange={(e) => setForm((prev) => ({ ...prev, prompt: e.target.value }))} />

      <button className="primary-action stage3-primary-action modal-generate-button" onClick={run} disabled={loading}>
        {loading ? '生成中...' : form.mode === 'text-to-video' ? '调用 万相文生视频接口' : '调用 万相图生视频接口'}
      </button>

      <div className="real-api-note modal-real-api-note">
        视频接口适合输出短广告片段、转场镜头和尾帧定格。图生视频真实调用需要公网图片 URL；未提供时会自动降级为演示片段。
      </div>
    </>
  )
}

function TextResultView({ result, page }: { result: GenerateResult | null; page: LabPage }) {
  return (
    <div className="result-box stage3-result-box modal-result-box ai-studio-result-box">
      {result ? (
        <>
          <div className="result-status">
            <span>{result.mode === 'real-api' ? 'REAL API' : 'DEMO'}</span>
            <b>{result.title}</b>
          </div>
          <pre>{result.content}</pre>
          {result.payloadPreview ? <details><summary>请求载荷预览</summary><pre>{safeJson(result.payloadPreview)}</pre></details> : null}
          {result.raw ? <details><summary>原始返回</summary><pre>{safeJson(result.raw)}</pre></details> : null}
        </>
      ) : (
        <div className="empty-result modal-empty-result">
          <b>文本结果将在这里显示。</b>
          <p>适合生成当前页面的脚本、文案、说明、分镜和用户引导语。当前页推荐输出：{page.outputs.join(' / ')}。</p>
        </div>
      )}
    </div>
  )
}

function MediaResultView({
  result,
  emptyTitle,
  emptyDesc,
  polling,
  autoPolling,
  onPollTask
}: {
  result: GenerateResult | null
  emptyTitle: string
  emptyDesc: string
  polling?: boolean
  autoPolling?: boolean
  onPollTask?: (result: GenerateResult) => void
}) {
  return (
    <div className="result-box stage3-result-box modal-result-box ai-studio-result-box media-result-box">
      {result ? (
        <>
          <div className="result-status">
            <span>{result.mode === 'real-api' ? 'REAL API' : 'DEMO'}</span>
            <b>{result.title}</b>
          </div>
          <p className="media-result-copy">{result.content}</p>
          {result.taskId ? (
            <div className="task-status-card">
              <div>
                <span>ASYNC TASK</span>
                <b>任务ID：{result.taskId}</b>
                <p>状态：{result.taskStatus || '已提交'}。万相生成通常是异步任务，生成完成后需要再次查询任务状态才能拿到媒体链接。{autoPolling ? ' 系统正在自动轮询，请耐心等待。' : ''}</p>
              </div>
              <button type="button" onClick={() => onPollTask?.(result)} disabled={polling}>
                {polling ? (autoPolling ? '自动轮询中...' : '查询中...') : '查询任务状态'}
              </button>
            </div>
          ) : null}
          {result.assets?.length ? (
            <div className="media-grid">
              {result.assets.map((asset, index) => (
                <MediaCard key={`${asset.url}-${index}`} asset={asset} />
              ))}
            </div>
          ) : (
            <div className="empty-result modal-empty-result compact-empty-result">
              <b>接口已返回结果，但未解析到可预览媒体。</b>
              <p>{result.taskId ? (autoPolling ? '系统已开始自动轮询任务状态；如果仍显示进行中，说明万相服务端尚未出图/出视频。' : '当前已拿到异步任务ID，请点击上方“查询任务状态”。如果任务仍在生成中，等待十几秒后再次查询。') : '通常是因为真实接口返回了 task_id 等异步任务信息。你仍可以展开原始返回查看字段。'}</p>
            </div>
          )}
          {result.payloadPreview ? <details><summary>请求载荷预览</summary><pre>{safeJson(result.payloadPreview)}</pre></details> : null}
          {result.raw ? <details><summary>原始返回</summary><pre>{safeJson(result.raw)}</pre></details> : null}
        </>
      ) : (
        <div className="empty-result modal-empty-result">
          <b>{emptyTitle}</b>
          <p>{emptyDesc}</p>
        </div>
      )}
    </div>
  )
}

function MediaCard({ asset }: { asset: GenerateAsset }) {
  const isVideoAsset = asset.type === 'video'
  const canPlay = isVideoAsset && /^https?:\/\/.+\.(mp4|webm|mov)(\?.*)?$/i.test(asset.url)

  return (
    <article className="media-card">
      <div className={`media-thumb ${isVideoAsset ? 'is-video' : ''}`}>
        {canPlay ? (
          <video src={asset.url} controls playsInline preload="none" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset.thumb || asset.url} alt={asset.title || '生成结果'} />
        )}
        {isVideoAsset && !canPlay ? <span className="video-overlay">▶</span> : null}
      </div>
      <div className="media-card-copy">
        <b>{asset.title || (isVideoAsset ? '视频结果' : '图像结果')}</b>
        {asset.meta ? <span>{asset.meta}</span> : null}
        <a href={asset.url} target="_blank" rel="noreferrer">查看资源</a>
      </div>
    </article>
  )
}

function resolveTextApiType(page: LabPage): ApiType {
  if (page.apiType === 'qwenCode' || page.apiType === 'workflowAgent' || page.apiType === 'submissionPack' || page.apiType === 'posterDesigner' || page.apiType === 'pageDesigner') {
    return page.apiType
  }
  return 'qwenText'
}

function buildRequest(
  page: LabPage,
  tab: StudioTab,
  state: {
    textPrompt: string
    imageForm: ImageFormState
    videoForm: VideoFormState
  }
) {
  if (tab === 'text') {
    return {
      pageId: page.id,
      apiType: resolveTextApiType(page),
      prompt: state.textPrompt,
      context: {
        title: page.title,
        audience: page.audience,
        outputs: page.outputs.join('、')
      }
    }
  }

  if (tab === 'image') {
    return {
      pageId: page.id,
      apiType: 'wanxiangTextToImage' as ApiType,
      prompt: `${state.imageForm.prompt}\n\n页面用途：${state.imageForm.useCase}\n风格：${state.imageForm.style}\n比例：${state.imageForm.aspectRatio}\n页面主题：${page.title}`,
      context: {
        style: state.imageForm.style,
        aspectRatio: state.imageForm.aspectRatio,
        useCase: state.imageForm.useCase,
        audience: page.audience,
        title: page.title
      }
    }
  }

  const videoApiType: ApiType = state.videoForm.mode === 'text-to-video' ? 'wanxiangTextToVideo' : 'wanxiangImageToVideo'
  return {
    pageId: page.id,
    apiType: videoApiType,
    prompt: `${state.videoForm.prompt}\n\n镜头运动：${state.videoForm.cameraMotion}\n时长：${state.videoForm.duration}s\n比例：${state.videoForm.aspectRatio}\n页面主题：${page.title}`,
    context: {
      duration: state.videoForm.duration,
      aspectRatio: state.videoForm.aspectRatio,
      cameraMotion: state.videoForm.cameraMotion,
      imageUrl: state.videoForm.imageUrl,
      audience: page.audience,
      title: page.title
    }
  }
}

function getDefaultImageState(page: LabPage): ImageFormState {
  return {
    prompt: `请为“${page.title}”生成一张适合互动网页展示的高质感主视觉海报。要求围绕“千问大模型——AI时代的操作系统”，强调数字生命进化、理解/推理/预判与多模态能力。`,
    style: page.audience === '内容创作者' ? '影视广告' : '未来科技',
    aspectRatio: page.audience === '内容创作者' ? '16:9' : '1:1',
    useCase: `${page.tab} 页面主视觉`
  }
}

function getDefaultVideoState(page: LabPage): VideoFormState {
  return {
    prompt: `请基于页面“${page.title}”生成一段8秒广告片段，体现“千问大模型——AI时代的操作系统”，强调AI让软件、硬件、汽车或城市服务具备理解与思考能力。`,
    mode: page.kind === 'video' ? 'image-to-video' : 'text-to-video',
    duration: page.kind === 'video' ? 10 : 8,
    aspectRatio: '16:9',
    cameraMotion: 'slow pan',
    imageUrl: ''
  }
}
