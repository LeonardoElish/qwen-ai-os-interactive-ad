import { apiTypeLabels } from '@/config/api-types'
import type { ApiType } from '@/lib/types'

export function buildMockResult(apiType: ApiType, prompt: string) {
  const label = apiTypeLabels[apiType]
  const base = prompt.slice(0, 180)

  if (apiType === 'workflowAgent') {
    return `【${label}｜演示生成结果】\n\n任务定位：用千问把复杂行业问题拆解为可执行的AI OS工作流。\n\n输入摘要：“${base}${prompt.length > 180 ? '...' : ''}”\n\n工作流输出：\n1. 感知Agent：读取文本、图像、视频帧、设备状态或行业数据。\n2. 理解Agent：判断自然语言意图、场景上下文和约束条件。\n3. 推理Agent：预判风险、机会和可能发生的下一步。\n4. 生成Agent：输出文案、视觉提示词、视频脚本、代码原型或行业方案。\n5. 评审Agent：检查是否符合“千问是AI时代操作系统”的传播主张。\n\n传播表达：这不是给旧机器升级补丁，而是让行业系统长出会思考的大脑。\n\n接口说明：当前未配置真实密钥或接口未启用，因此返回稳定演示结果。配置API Key后将调用真实千问/万相接口。`
  }

  if (apiType === 'wanxiangTextToImage' || apiType === 'wanxiangImageToVideo' || apiType === 'wanxiangTextToVideo' || apiType === 'wanxiangVideoEdit') {
    return `【${label}｜演示生成结果】\n\n多模态创作链路：千问理解创意，万相把创意变成画面和视频。\n\n输入摘要：“${base}${prompt.length > 180 ? '...' : ''}”\n\n建议生成资产：\n1. 主视觉：千问AI核心像操作系统一样点亮汽车、玩具、软件、硬件与城市服务。\n2. 分镜一：旧工具沉睡，只能等待明确指令。\n3. 分镜二：千问OS启动，语言、视觉、视频、语音、代码能力形成能力矩阵。\n4. 分镜三：万物进化为AI新物种，拥有理解、推理、预判和主动服务能力。\n5. 尾帧：千问大模型——AI时代的操作系统。\n\n创作价值：从“灵感到成片”，让以往难以表达的技术命题变成可传播的视觉体验。`
  }

  if (apiType === 'qwenCode' || apiType === 'pageDesigner') {
    return `【${label}｜演示生成结果】\n\nAI Coding输出：\n\n输入摘要：“${base}${prompt.length > 180 ? '...' : ''}”\n\n推荐页面结构：\n- Hero：突出原创Slogan“千问大模型——AI时代的操作系统”。\n- AudienceRouter：分发至企业技术决策者、内容创作者、泛科技兴趣人群。\n- SceneDemo：展示自动驾驶、智能硬件管家、AI时代的软件、AI新物种等场景。\n- GeneratePanel：统一调用POST /api/ai/generate，服务端代理真实千问/万相接口。\n- SharePack：汇总体验结果、AI技术实现说明、发布二维码和作品阐述。\n\n工程原则：API Key仅在服务端或本地配置中使用；前端只提交页面上下文、接口类型和提示词。`
  }

  if (apiType === 'submissionPack') {
    return `【${label}｜演示生成结果】\n\n作品提交说明摘要：\n本作品以“千问大模型——AI时代的操作系统”为核心Slogan，用15个核心页面构成一条完整互动广告体验。首页建立AI OS认知，并分发至企业技术决策者、内容创作者和泛科技兴趣人群三条路径。企业路径展示自动驾驶、智能硬件管家和AI时代软件如何获得理解、推理、预判能力；创作者路径展示千问文本理解与万相视觉创作如何完成从灵感到成片；公众路径通过AI新物种和未来城市互动，让大众理解大模型是AI应用背后的大脑。创作过程中使用千问梳理信息架构、编写文案、生成前端逻辑与API提示词，使用万相生成核心视觉资产，计划使用秒悟Meoo完成云端交互产品部署与二维码传播。\n\n传播主张：用AI传播AI，让广告本身成为千问能力的可体验证明。`
  }

  return `【${label}｜演示生成结果】\n\n创意主张：千问不是普通聊天机器人，而是连接大语言、视觉理解、图像生成、视频创作、语音交互、AI Coding和Agent工作流的AI时代操作系统。\n\n输入摘要：“${base}${prompt.length > 180 ? '...' : ''}”\n\n推荐输出：\n1. 标题：让万物开机，让未来思考。\n2. 核心文案：AI时代的创新不是升级补丁，而是数字生命的进化。千问让软件、硬件、汽车、玩具和城市服务拥有理解、推理、预判与生成能力。\n3. 互动场景：用户选择受众，输入真实问题，系统调用千问/万相/API工作流生成文案、视觉、视频、代码和作品说明。\n4. 传播价值：技术不再停留在屏幕里，而是进入真实生活，成为更懂人的智能伙伴。\n\n说明：当前为演示结果。配置真实API后，页面会通过POST /api/ai/generate调用对应接口。`
}
