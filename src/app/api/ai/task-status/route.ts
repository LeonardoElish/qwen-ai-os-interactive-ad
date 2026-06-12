import { NextResponse } from 'next/server'
import { defaultApiSettings } from '@/config/api-types'
import type { ApiSettingsMap, ApiType, GenerateAsset, GenerateResult, TaskStatusRequest } from '@/lib/types'

export const runtime = 'nodejs'

type AnyRecord = Record<string, any>

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as TaskStatusRequest
    const apiType = body.apiType || 'wanxiangImageToVideo'
    const taskId = (body.taskId || '').trim()

    if (!taskId) {
      return NextResponse.json({
        ok: false,
        mode: 'mock',
        apiType,
        title: '缺少 task_id',
        content: '当前没有可查询的异步任务 ID。',
        outputType: getOutputType(apiType)
      } satisfies GenerateResult)
    }

    const settings = mergeSettings(body.settings)
    const envKey = process.env.DASHSCOPE_API_KEY || process.env.QWEN_API_KEY || ''
    const apiKey = resolveApiKey(settings[apiType], envKey)
    // Vercel 部署版：服务端只查询一次，避免 Serverless Function 长时间阻塞。
    // 自动轮询由前端 setTimeout 执行。
    const waitForCompletion = false
    const maxWaitMs = 0
    const pollIntervalMs = 0

    if (!apiKey) {
      return NextResponse.json({
        ok: true,
        mode: 'mock',
        apiType,
        title: '未配置 API Key，返回任务查询演示结果',
        content: `当前任务 ${taskId} 已进入演示查询模式。真实环境中，系统会通过 DashScope task 查询接口拉取最终图片或视频 URL。`,
        outputType: getOutputType(apiType),
        taskId,
        taskStatus: 'DEMO',
        assets: buildMockAssets(apiType)
      } satisfies GenerateResult)
    }

    let query = await fetchTask(taskId, apiKey)

    if (!query.ok) {
      return NextResponse.json({
        ok: false,
        mode: 'mock',
        apiType,
        title: `任务查询失败：${query.status}`,
        content: compactError(query.raw || query.text) || '任务查询失败。',
        outputType: getOutputType(apiType),
        taskId,
        raw: query.raw
      } satisfies GenerateResult)
    }

    let raw = query.raw
    let taskStatus = extractTaskStatus(raw)
    let waitedMs = 0

    if (waitForCompletion) {
      while (isPendingLike(taskStatus) && waitedMs < maxWaitMs) {
        await sleep(pollIntervalMs)
        waitedMs += pollIntervalMs
        query = await fetchTask(taskId, apiKey)
        if (!query.ok) break
        raw = query.raw
        taskStatus = extractTaskStatus(raw)
      }
    }

    const assets = extractAssets(raw, apiType)
    const content = buildTaskSummary(taskId, taskStatus, assets, waitedMs, waitForCompletion)

    return NextResponse.json({
      ok: true,
      mode: 'real-api',
      apiType,
      title: assets.length ? '任务完成，已解析到媒体结果' : '任务状态已更新',
      content,
      outputType: getOutputType(apiType),
      taskId,
      taskStatus,
      taskMessage: assets.length
        ? '已获得可预览媒体。'
        : isPendingLike(taskStatus)
          ? `任务仍在排队或生成中，系统已自动等待 ${Math.round(waitedMs / 1000)} 秒。`
          : '任务未返回可预览媒体，请查看原始返回。',
      assets,
      raw
    } satisfies GenerateResult)
  } catch (error) {
    return NextResponse.json({
      ok: false,
      mode: 'mock',
      apiType: 'wanxiangImageToVideo',
      title: '任务查询异常',
      content: error instanceof Error ? error.message : '未知错误',
      outputType: 'video'
    } satisfies GenerateResult)
  }
}

async function fetchTask(taskId: string, apiKey: string) {
  const response = await fetch(`https://dashscope.aliyuncs.com/api/v1/tasks/${encodeURIComponent(taskId)}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    cache: 'no-store'
  })

  const text = await response.text()
  const raw = parseJson(text)
  return { ok: response.ok, status: response.status, text, raw }
}

function isPendingLike(taskStatus: string) {
  const normalized = (taskStatus || '').toUpperCase()
  return normalized === 'PENDING' || normalized === 'RUNNING' || normalized === 'QUEUED' || normalized === 'SUBMITTED'
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function resolveApiKey(setting: { apiKey?: string } | undefined, envKey: string) {
  if (process.env.VERCEL === '1' || process.env.NODE_ENV === 'production') return envKey
  return setting?.apiKey || envKey
}

function mergeSettings(settings?: Partial<ApiSettingsMap>): ApiSettingsMap {
  const merged = { ...defaultApiSettings } as ApiSettingsMap
  if (!settings) return merged
  for (const key of Object.keys(settings) as ApiType[]) {
    merged[key] = { ...defaultApiSettings[key], ...settings[key] }
  }
  return merged
}

function getOutputType(apiType: ApiType): GenerateResult['outputType'] {
  if (apiType === 'wanxiangTextToImage') return 'image'
  if (apiType === 'wanxiangTextToVideo' || apiType === 'wanxiangImageToVideo' || apiType === 'wanxiangVideoEdit') return 'video'
  return 'text'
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
  return urls
    .filter((item, index, self) => self.indexOf(item) === index)
    .map((url, index) => ({
      type: guessAssetType(url, preferredType),
      url,
      thumb: guessAssetType(url, preferredType) === 'video' ? undefined : url,
      title: `${outputType === 'image' ? '图像' : '视频'}结果 ${index + 1}`,
      meta: '任务查询返回'
    }))
    .slice(0, 6)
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

function buildTaskSummary(taskId: string, taskStatus: string, assets: GenerateAsset[], waitedMs = 0, autoWait = false) {
  if (assets.length) {
    return [
      `任务ID：${taskId}`,
      `任务状态：${taskStatus || 'UNKNOWN'}`,
      autoWait ? `系统已自动轮询 ${Math.round(waitedMs / 1000)} 秒。` : '',
      `已解析到 ${assets.length} 个媒体结果。`,
      '你可以直接在右侧卡片中预览或打开资源链接。'
    ].filter(Boolean).join('\n')
  }

  const tips = [
    `任务ID：${taskId}`,
    `任务状态：${taskStatus || 'UNKNOWN'}`,
    autoWait ? `系统已自动轮询 ${Math.round(waitedMs / 1000)} 秒。` : '',
    '当前还没有解析到最终媒体 URL。'
  ]

  if (isPendingLike(taskStatus)) {
    tips.push('该任务仍在万相服务端排队或生成中，建议继续等待，或再次点击查询任务状态。')
  } else {
    tips.push('如果状态为 SUCCEEDED 但仍无媒体，请展开原始返回检查 output.results / video_url / url 字段。')
  }

  return tips.filter(Boolean).join('\n')
}

function buildMockAssets(apiType: ApiType): GenerateAsset[] {
  if (getOutputType(apiType) === 'image') {
    return [{ type: 'image', url: '/images/mock/future-os.png', title: '任务查询演示图', meta: 'Demo' }]
  }
  return [{ type: 'video', url: '/images/mock/launch-era.png', thumb: '/images/mock/launch-era.png', title: '任务查询演示视频封面', meta: 'Demo' }]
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
  return raw ? `错误摘要：${raw.slice(0, 320)}` : ''
}
