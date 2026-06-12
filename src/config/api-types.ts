import type { ApiSettingsMap, ApiType } from '@/lib/types'

export const apiTypeLabels: Record<ApiType, string> = {
  qwenText: '千问文本生成接口',
  qwenVision: '千问视觉理解接口',
  qwenCode: '千问代码生成接口',
  qwenSpeech: '千问语音交互接口',
  wanxiangTextToImage: '万相文生图接口',
  wanxiangImageToVideo: '万相图生视频接口',
  wanxiangTextToVideo: '万相文生视频接口',
  wanxiangVideoEdit: '万相视频编辑接口',
  workflowAgent: '千问多智能体工作流接口',
  pageDesigner: '千问页面设计接口',
  posterDesigner: '千问平面海报接口',
  submissionPack: '千问作品提交包接口'
}

export const defaultApiSettings: ApiSettingsMap = {
  qwenText: {
    enabled: true,
    providerName: '阿里云百炼 / 千问',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    model: 'qwen-plus',
    method: 'POST',
    payloadMode: 'openai-chat'
  },
  qwenVision: {
    enabled: false,
    providerName: '阿里云百炼 / 千问VL',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    model: 'qwen-vl-plus',
    method: 'POST',
    payloadMode: 'openai-chat'
  },
  qwenCode: {
    enabled: true,
    providerName: '阿里云百炼 / 千问 Coding',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    model: 'qwen-plus',
    method: 'POST',
    payloadMode: 'openai-chat'
  },
  qwenSpeech: {
    enabled: false,
    providerName: '语音理解 / 合成服务',
    apiKey: '',
    baseUrl: '',
    model: 'qwen-tts-or-asr',
    method: 'POST',
    payloadMode: 'custom-json'
  },
  wanxiangTextToImage: {
    enabled: false,
    providerName: '万相 / 文生图',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text2image/image-synthesis',
    model: 'wan2.6-t2i',
    method: 'POST',
    payloadMode: 'custom-json'
  },
  wanxiangImageToVideo: {
    enabled: false,
    providerName: '万相 / 图生视频',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/api/v1/services/aigc/video-generation/video-synthesis',
    model: 'wan2.7-i2v',
    method: 'POST',
    payloadMode: 'custom-json'
  },
  wanxiangTextToVideo: {
    enabled: false,
    providerName: '万相 / 文生视频（未在当前截图中确认，建议优先用图生视频）',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/api/v1/services/aigc/video-generation/video-synthesis',
    model: 'wanx-v1',
    method: 'POST',
    payloadMode: 'mock'
  },
  wanxiangVideoEdit: {
    enabled: false,
    providerName: '万相 / 视频编辑',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/api/v1/services/aigc/video-generation/video-synthesis',
    model: 'wan2.7-videoedit',
    method: 'POST',
    payloadMode: 'custom-json'
  },
  workflowAgent: {
    enabled: true,
    providerName: '千问 / 多智能体编排',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    model: 'qwen-plus',
    method: 'POST',
    payloadMode: 'openai-chat'
  },
  pageDesigner: {
    enabled: true,
    providerName: '千问 / UI设计生成',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    model: 'qwen-plus',
    method: 'POST',
    payloadMode: 'openai-chat'
  },
  posterDesigner: {
    enabled: true,
    providerName: '千问 / 海报文案与提示词',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    model: 'qwen-plus',
    method: 'POST',
    payloadMode: 'openai-chat'
  },
  submissionPack: {
    enabled: true,
    providerName: '千问 / 作品说明生成',
    apiKey: '',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
    model: 'qwen-plus',
    method: 'POST',
    payloadMode: 'openai-chat'
  }
}

export const apiTypeList = Object.keys(defaultApiSettings) as ApiType[]
