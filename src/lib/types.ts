export type ApiType =
  | 'qwenText'
  | 'qwenVision'
  | 'qwenCode'
  | 'qwenSpeech'
  | 'wanxiangTextToImage'
  | 'wanxiangImageToVideo'
  | 'wanxiangTextToVideo'
  | 'wanxiangVideoEdit'
  | 'workflowAgent'
  | 'pageDesigner'
  | 'posterDesigner'
  | 'submissionPack'

export type PageKind =
  | 'dashboard'
  | 'gallery'
  | 'workflow'
  | 'steps'
  | 'prompt'
  | 'grid'
  | 'video'
  | 'code'
  | 'mobile'
  | 'settings'
  | 'submission'

export interface SceneDemo {
  label: string
  before: string
  after: string
  userInput: string
  aiOutput: string
  emotionalValue: string
}

export interface LabPage {
  id: string
  order: number
  path: string
  tab: string
  title: string
  subtitle: string
  slogan?: string
  audience?: string
  stageTitle?: string
  coreVisual?: string
  copywriting?: string
  actionPrompt?: string
  kind: PageKind
  apiType: ApiType
  apiLabel: string
  apiDesc: string
  heroImageTone: string
  inputs: string[]
  outputs: string[]
  cards: Array<{ title: string; desc: string; tag: string }>
  steps?: Array<{ title: string; desc: string }>
  demo?: SceneDemo
  designNotes: string[]
  interactionLogic: string[]
  qwenValue: string[]
  defaultPrompt: string
}

export interface ApiProviderSetting {
  enabled: boolean
  providerName: string
  apiKey: string
  baseUrl: string
  model: string
  method: 'POST' | 'GET'
  payloadMode: 'openai-chat' | 'dashscope-compatible' | 'custom-json' | 'mock'
}

export type ApiSettingsMap = Record<ApiType, ApiProviderSetting>

export interface GenerateRequest {
  pageId: string
  apiType: ApiType
  prompt: string
  settings?: Partial<ApiSettingsMap>
  context?: Record<string, unknown>
}

export type GenerateOutputType = 'text' | 'image' | 'video'

export interface GenerateAsset {
  type: 'image' | 'video'
  url: string
  thumb?: string
  title?: string
  meta?: string
}

export interface GenerateResult {
  ok: boolean
  mode: 'real-api' | 'mock'
  apiType: ApiType
  title: string
  content: string
  outputType?: GenerateOutputType
  assets?: GenerateAsset[]
  taskId?: string
  taskStatus?: string
  taskMessage?: string
  payloadPreview?: unknown
  raw?: unknown
  error?: string
}

export interface TaskStatusRequest {
  apiType: ApiType
  taskId: string
  settings?: Partial<ApiSettingsMap>
  waitForCompletion?: boolean
  maxWaitMs?: number
  pollIntervalMs?: number
}
