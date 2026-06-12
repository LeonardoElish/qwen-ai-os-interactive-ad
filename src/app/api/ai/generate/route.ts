import { NextResponse } from 'next/server'
import { defaultApiSettings } from '@/config/api-types'
import { buildMockResult } from '@/lib/mock-result'
import type {
  ApiProviderSetting,
  ApiSettingsMap,
  ApiType,
  GenerateAsset,
  GenerateRequest,
  GenerateResult
} from '@/lib/types'

export const runtime = 'nodejs'

type AnyRecord = Record<string, any>

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as GenerateRequest
    const apiType = body.apiType || 'qwenText'
    const prompt = body.prompt || '请生成千问大模型互动广告内容。'
    const settings = mergeSettings(body.settings)
    const setting = settings[apiType]

    const envKey = process.env.DASHSCOPE_API_KEY || process.env.QWEN_API_KEY || ''
    const apiKey = resolveApiKey(setting, envKey)
    const baseUrl = normalizeEndpoint(setting)
    const preflight = getPreflightMockReason(apiType, body)

    if (!setting.enabled || setting.payloadMode === 'mock' || !apiKey || !baseUrl || preflight) {
      return NextResponse.json(
        mock(
          apiType,
          prompt,
          preflight || (!setting.enabled ? '接口未启用，已返回演示生成结果' : '未配置 API Key / Base URL，已返回演示生成结果'),
          body.context
        )
      )
    }

    const payload = buildPayload(setting, prompt, apiType, body.pageId, body.context)
    const response = await fetch(baseUrl, {
      method: setting.method || 'POST',
      headers: buildHeaders(apiKey, apiType, body.pageId || 'unknown'),
      body: setting.method === 'GET' ? undefined : JSON.stringify(payload)
    })

    const text = await response.text()
    const raw = parseJson(text)

    if (!response.ok) {
      return NextResponse.json(
        mock(apiType, prompt, `真实接口返回 ${response.status}，已降级为演示结果。${compactError(raw || text)}`, body.context)
      )
    }

    const outputType = getOutputType(apiType)
    const assets = extractAssets(raw, apiType)
    const taskId = extractTaskId(raw)
    const taskStatus = extractTaskStatus(raw)
    const content =
      extractContent(raw) ||
      buildSuccessSummary(apiType, prompt, assets, body.context, raw) ||
      (typeof raw === 'object' ? JSON.stringify(raw, null, 2) : text).slice(0, 5000)

    const result: GenerateResult = {
      ok: true,
      mode: 'real-api',
      apiType,
      title: '真实 API 生成完成',
      content,
      outputType,
      assets,
      taskId,
      taskStatus,
      taskMessage: taskId && !assets.length ? '已创建异步任务，请点击查询任务状态获取最终媒体结果。' : undefined,
      payloadPreview: maskPayload(payload),
      raw
    }
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({
      ok: false,
      mode: 'mock',
      apiType: 'qwenText',
      title: '接口处理异常',
      content: error instanceof Error ? error.message : '未知错误',
      outputType: 'text'
    } satisfies GenerateResult)
  }
}


function buildHeaders(apiKey: string, apiType: ApiType, pageId: string) {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
    'X-Qwen-ArtLab-Page': pageId,
    'X-Qwen-ArtLab-ApiType': apiType
  }

  if (
    apiType === 'wanxiangTextToImage' ||
    apiType === 'wanxiangTextToVideo' ||
    apiType === 'wanxiangImageToVideo' ||
    apiType === 'wanxiangVideoEdit'
  ) {
    headers['X-DashScope-Async'] = 'enable'
  }

  return headers
}


function isWanxiangAsyncApi(apiType: ApiType) {
  return apiType === 'wanxiangTextToImage' || apiType === 'wanxiangTextToVideo' || apiType === 'wanxiangImageToVideo' || apiType === 'wanxiangVideoEdit'
}

function resolveApiKey(setting: ApiProviderSetting, envKey: string) {
  // Vercel/production deploy: never trust or require API keys from browser localStorage.
  // Local development can still use the settings page for debugging.
  if (process.env.VERCEL === '1' || process.env.NODE_ENV === 'production') return envKey
  return setting.apiKey || envKey
}

function mergeSettings(settings?: Partial<ApiSettingsMap>): ApiSettingsMap {
  const merged = { ...defaultApiSettings } as ApiSettingsMap
  if (!settings) return merged
  for (const key of Object.keys(settings) as ApiType[]) {
    merged[key] = { ...defaultApiSettings[key], ...settings[key] }
  }
  return merged
}

function normalizeEndpoint(setting: ApiProviderSetting) {
  const cleaned = cleanEndpoint(setting.baseUrl)
  if (cleaned) return cleaned
  if (setting.payloadMode === 'openai-chat' || setting.payloadMode === 'dashscope-compatible') {
    return process.env.DASHSCOPE_CHAT_COMPLETIONS_URL || 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions'
  }
  return ''
}

function buildPayload(
  setting: ApiProviderSetting,
  prompt: string,
  apiType: ApiType,
  pageId: string,
  context?: Record<string, unknown>
) {
  const system = [
    '你是第18届大广赛阿里云千问命题的AI互动广告系统助手。',
    `当前页面ID：${pageId}。`,
    `当前接口类型：${apiType}。`,
    '请输出可直接放入互动网页的中文内容，语言要有广告传播力，但不要空泛堆词。',
    '核心Slogan：千问大模型——AI时代的操作系统。',
    '核心主题：千问大模型助力千行百业的AI应用创新实现。',
    '硬性要求：用AI传播AI。必须体现千问参与信息架构、前端编程、逻辑梳理、API提示词生成；万相参与图片、视频、视觉资产生成；秒悟Meoo支持分钟级云端应用搭建和一键发布。',
    '请避免把千问写成普通AI聊天机器人。要体现数字生命进化、软硬件被赋予灵魂、理解/推理/预判、多模态生成、AI Coding、AI工作流和社会价值。',
    '如果是企业/开发者页面，重点写自动驾驶系统、智能硬件管家、AI时代的软件等底层技术调用演示。',
    '如果是内容创作者页面，重点写千问文本理解+万相视觉创作，从灵感到成片，包含文生图、文生视频、图生视频、视频编辑、原生音画同步。',
    '如果是分享/提交页面，请输出完整的作品说明、AI技术实现说明、体验链接二维码文案和传播文案。'
  ].join('\n')

  // 万相 AIGC 接口优先使用 input.prompt / input.media 协议，
  // 不受 API 设置页 Payload 模式误选 openai-chat / dashscope-compatible 影响。
  if (apiType === 'wanxiangTextToImage') {
    return buildWanTextToImagePayload(setting.model, prompt, system, context)
  }

  if (apiType === 'wanxiangTextToVideo') {
    return buildWanVideoMediaPayload(setting.model, prompt, system, context, {
      mode: 'text-to-video',
      defaultMotion: 'slow pan'
    })
  }

  if (apiType === 'wanxiangImageToVideo') {
    return buildWanVideoMediaPayload(setting.model, prompt, system, context, {
      mode: 'image-to-video',
      defaultMotion: 'push in'
    })
  }

  if (apiType === 'wanxiangVideoEdit') {
    const videoUrl = readString(context, 'videoUrl') || readString(context, 'video_url')
    return {
      model: setting.model,
      input: {
        prompt: `${system}

${prompt}`,
        ...(videoUrl ? { video_url: videoUrl } : {})
      },
      parameters: { prompt_extend: true }
    }
  }

  if (setting.payloadMode === 'openai-chat' || setting.payloadMode === 'dashscope-compatible') {
    return {
      model: setting.model,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: prompt }
      ],
      temperature: 0.75,
      stream: false
    }
  }
  return {
    model: setting.model,
    input: {
      prompt,
      apiType,
      pageId,
      system
    },
    parameters: {
      style: 'qwen-ai-os-interactive-advertising',
      return_mock_if_not_supported: false
    }
  }
}



function buildWanTextToImagePayload(
  model: string,
  prompt: string,
  system: string,
  context: Record<string, unknown> | undefined
) {
  const finalPrompt = `${system}\n\n${prompt}`
  const parameters = {
    size: normalizeImageSize(readString(context, 'aspectRatio')),
    n: 1,
    style: readString(context, 'style') || 'cinematic'
  }

  // Newer Wan 2.x text-to-image models require input.messages.
  // Older wanx2.x models are still compatible with input.prompt.
  if (requiresWanMessagesForTextToImage(model)) {
    return {
      model,
      input: {
        messages: [
          {
            role: 'user',
            content: [
              { text: finalPrompt }
            ]
          }
        ]
      },
      parameters
    }
  }

  return {
    model,
    input: { prompt: finalPrompt },
    parameters
  }
}

function requiresWanMessagesForTextToImage(model: string) {
  const normalized = (model || '').trim().toLowerCase()
  if (!normalized) return false
  // wan2.x generation family currently requires input.messages.
  if (/^wan2\./.test(normalized) && normalized.includes('t2i')) return true
  return false
}

function cleanEndpoint(value?: string) {
  return (value || '').trim().replace(/^(GET|POST|PUT|PATCH|DELETE)\s+/i, '').trim()
}

function readString(context: Record<string, unknown> | undefined, key: string) {
  const value = context?.[key]
  return typeof value === 'string' && value.trim() ? value.trim() : ''
}

function readNumber(context: Record<string, unknown> | undefined, key: string) {
  const value = context?.[key]
  return typeof value === 'number' ? value : Number(value || 0)
}

function normalizeImageSize(aspectRatio: string) {
  switch (aspectRatio) {
    case '16:9':
      return '1280*720'
    case '9:16':
      return '720*1280'
    case '4:3':
      return '1152*864'
    default:
      return '1024*1024'
  }
}

function normalizeVideoSize(aspectRatio: string) {
  switch (aspectRatio) {
    case '16:9':
      return '1280*720'
    case '9:16':
      return '720*1280'
    case '1:1':
      return '960*960'
    default:
      return '1280*720'
  }
}

function buildWanVideoMediaPayload(
  model: string,
  prompt: string,
  system: string,
  context: Record<string, unknown> | undefined,
  options: { mode: 'text-to-video' | 'image-to-video'; defaultMotion: string }
) {
  const imageUrl = readString(context, 'imageUrl') || readString(context, 'img_url') || readString(context, 'image_url')
  const cameraMotion = readString(context, 'cameraMotion') || options.defaultMotion
  const finalPrompt = [
    prompt,
    `镜头运动：${cameraMotion}`,
    '请生成符合阿里云千问命题的广告化视频片段，突出AI时代操作系统、数字生命进化和多模态创作。'
  ].filter(Boolean).join('\n\n')

  const media: Array<{ type: string; url: string }> = []
  if (options.mode === 'image-to-video' && imageUrl) {
    // 阿里云 wan2.7-i2v 新版图生视频协议使用 input.media，而不是 input.messages。
    media.push({ type: 'first_frame', url: imageUrl })
  }

  return {
    model,
    input: {
      prompt: `${system}\n\n${finalPrompt}`,
      ...(media.length ? { media } : {})
    },
    parameters: {
      duration: normalizeDuration(readNumber(context, 'duration')),
      resolution: normalizeResolution(readString(context, 'resolution')),
      prompt_extend: true,
      watermark: false
    }
  }
}

function normalizeResolution(resolution: string) {
  const upper = resolution.toUpperCase()
  if (upper === '1080P') return '1080P'
  return '720P'
}

function normalizeDuration(duration: number) {
  if (!duration || Number.isNaN(duration)) return 5
  return Math.max(3, Math.min(15, Math.round(duration)))
}

function getPreflightMockReason(apiType: ApiType, body: GenerateRequest) {
  if (apiType === 'wanxiangImageToVideo') {
    const imageUrl = readString(body.context, 'imageUrl') || readString(body.context, 'img_url') || readString(body.context, 'image_url')
    if (!imageUrl) return '万相图生视频真实调用需要公网图片URL；当前测试未提供图片，已返回演示生成结果。'
  }
  if (apiType === 'wanxiangVideoEdit') {
    const videoUrl = readString(body.context, 'videoUrl') || readString(body.context, 'video_url')
    if (!videoUrl) return '万相视频编辑真实调用需要公网视频URL；当前测试未提供视频，已返回演示生成结果。'
  }
  return ''
}

function getOutputType(apiType: ApiType): GenerateResult['outputType'] {
  if (apiType === 'wanxiangTextToImage') return 'image'
  if (apiType === 'wanxiangTextToVideo' || apiType === 'wanxiangImageToVideo' || apiType === 'wanxiangVideoEdit') return 'video'
  return 'text'
}

function extractContent(raw: unknown): string {
  if (!raw || typeof raw !== 'object') return ''
  const anyRaw = raw as AnyRecord
  return (
    anyRaw?.choices?.[0]?.message?.content ||
    anyRaw?.choices?.[0]?.text ||
    anyRaw?.output?.text ||
    anyRaw?.output?.choices?.[0]?.message?.content ||
    anyRaw?.data?.content ||
    anyRaw?.result ||
    ''
  )
}


function extractTaskId(raw: unknown): string {
  if (!raw || typeof raw !== 'object') return ''
  const anyRaw = raw as AnyRecord
  return (
    anyRaw?.output?.task_id ||
    anyRaw?.output?.taskId ||
    anyRaw?.task_id ||
    anyRaw?.taskId ||
    anyRaw?.data?.task_id ||
    anyRaw?.data?.taskId ||
    ''
  )
}

function extractTaskStatus(raw: unknown): string {
  if (!raw || typeof raw !== 'object') return ''
  const anyRaw = raw as AnyRecord
  return (
    anyRaw?.output?.task_status ||
    anyRaw?.output?.taskStatus ||
    anyRaw?.task_status ||
    anyRaw?.taskStatus ||
    anyRaw?.data?.task_status ||
    anyRaw?.data?.taskStatus ||
    ''
  )
}

function extractAssets(raw: unknown, apiType: ApiType): GenerateAsset[] {
  const outputType = getOutputType(apiType)
  if (outputType === 'text') return []
  const preferredType = outputType === 'image' ? 'image' : 'video'
  const urls = collectUrls(raw)
  const direct = urls
    .filter((item, index, self) => self.indexOf(item) === index)
    .map((url, index) => ({ type: guessAssetType(url, preferredType), url, title: `${outputType === 'image' ? '图像' : '视频'}结果 ${index + 1}` }))

  return direct.slice(0, 4)
}

function collectUrls(value: unknown, bag: string[] = []): string[] {
  if (!value) return bag
  if (typeof value === 'string') {
    if (/^https?:\/\//i.test(value)) bag.push(value)
    return bag
  }
  if (Array.isArray(value)) {
    value.forEach((item) => collectUrls(item, bag))
    return bag
  }
  if (typeof value === 'object') {
    Object.values(value as Record<string, unknown>).forEach((item) => collectUrls(item, bag))
  }
  return bag
}

function guessAssetType(url: string, fallback: 'image' | 'video'): 'image' | 'video' {
  if (/\.(mp4|mov|webm|m3u8)(\?|$)/i.test(url)) return 'video'
  if (/\.(png|jpg|jpeg|webp|gif)(\?|$)/i.test(url)) return 'image'
  return fallback
}

function buildSuccessSummary(
  apiType: ApiType,
  prompt: string,
  assets: GenerateAsset[],
  context: Record<string, unknown> | undefined,
  raw: unknown
) {
  if (apiType === 'wanxiangTextToImage') {
    const style = readString(context, 'style') || '未来科技'
    const aspectRatio = readString(context, 'aspectRatio') || '1:1'
    return [
      '已生成万相图像任务。',
      `风格：${style}`,
      `画幅：${aspectRatio}`,
      `提示摘要：${prompt.slice(0, 80)}`,
      assets.length ? `已解析到 ${assets.length} 个图像结果链接，可在右侧预览。` : '当前返回中未直接解析到图像链接，可能是异步任务票据。请点击结果区的“查询任务状态”获取最终媒体。'
    ].join('\n')
  }

  if (apiType === 'wanxiangTextToVideo' || apiType === 'wanxiangImageToVideo' || apiType === 'wanxiangVideoEdit') {
    const duration = normalizeDuration(readNumber(context, 'duration'))
    const aspectRatio = readString(context, 'aspectRatio') || '16:9'
    return [
      '已生成万相视频任务。',
      `时长：${duration}s`,
      `比例：${aspectRatio}`,
      `提示摘要：${prompt.slice(0, 80)}`,
      assets.length ? `已解析到 ${assets.length} 个视频结果链接，可在右侧预览。` : '当前返回中未直接解析到视频链接，可能是异步任务票据。请点击结果区的“查询任务状态”获取最终媒体。'
    ].join('\n')
  }

  return typeof raw === 'object' ? JSON.stringify(raw, null, 2).slice(0, 800) : ''
}

function parseJson(text: string) {
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

function compactError(input: unknown) {
  const raw = typeof input === 'string' ? input : JSON.stringify(input)
  if (!raw) return ''
  if (raw.includes('Model not exist')) {
    return ' 错误摘要：模型名称不存在。请在 API 设置页选择当前账号已开通的模型，或改用带 turbo 的万相模型名。'
  }
  if (raw.includes('AccessDenied.Unpurchased')) {
    return ' 错误摘要：当前账号未开通该模型或无调用额度。请在百炼 / DashScope 控制台开通后再试。'
  }
  if (raw.includes('input.messages')) {
    return ' 错误摘要：当前模型要求 input.messages。对于 wan2.x 文生图模型，请改用 messages 协议；最新版补丁已自动适配。'
  }
  if (raw.includes('input.prompt')) {
    return ' 错误摘要：当前请求缺少 input.prompt。通常是 Payload 模式误选或旧 route.ts 未生效。最新补丁已强制万相接口优先发送 input.prompt。'
  }
  return ` 错误摘要：${raw.slice(0, 280)}`
}

function maskPayload(payload: unknown) {
  return payload
}

function mock(apiType: ApiType, prompt: string, reason: string, context?: Record<string, unknown>): GenerateResult {
  return {
    ok: true,
    mode: 'mock',
    apiType,
    title: reason,
    content: buildMockResult(apiType, prompt),
    outputType: getOutputType(apiType),
    assets: buildMockAssets(apiType, context)
  }
}

function buildMockAssets(apiType: ApiType, context?: Record<string, unknown>): GenerateAsset[] {
  if (apiType === 'wanxiangTextToImage') {
    return [
      { type: 'image', url: '/images/mock/future-os.png', title: '主视觉海报', meta: `${readString(context, 'style') || '未来科技'} / ${readString(context, 'aspectRatio') || '1:1'}` },
      { type: 'image', url: '/images/mock/new-species.png', title: 'AI新物种概念图', meta: '数字生命进化' },
      { type: 'image', url: '/images/mock/visual-era.png', title: '灵感成片故事板', meta: '文生图关键帧' },
      { type: 'image', url: '/images/mock/multimodal-engine.png', title: '多模态创作海报', meta: '适合分享页插入' }
    ]
  }

  if (apiType === 'wanxiangTextToVideo' || apiType === 'wanxiangImageToVideo' || apiType === 'wanxiangVideoEdit') {
    const source = readString(context, 'imageUrl')
    return [
      { type: 'video', url: source || '/images/mock/launch-era.png', thumb: '/images/mock/launch-era.png', title: '30秒广告片预演', meta: '文生视频 / 开场镜头' },
      { type: 'video', url: '/images/mock/visual-era.png', thumb: '/images/mock/visual-era.png', title: '灵感到成片片段', meta: '图生视频 / 运镜预演' },
      { type: 'video', url: '/images/mock/human-connection.png', thumb: '/images/mock/human-connection.png', title: '情感价值尾帧', meta: '原生音画同步概念' }
    ]
  }

  return []
}
