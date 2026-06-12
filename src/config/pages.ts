import type { LabPage } from '@/lib/types'

export const labPages: LabPage[] = [
  {
    id: 'home', order: 1, path: '/home', tab: 'AI OS首页', audience: '全部用户',
    title: '让万物开机，让未来思考',
    stageTitle: 'AI操作系统入口',
    subtitle: '首页作为“AI操作系统”入口，分发至企业技术决策者、内容创作者和泛科技兴趣人群三大专区。',
    slogan: '千问大模型——AI时代的操作系统',
    coreVisual: '一个发光的Qwen OS中枢悬浮在页面中央，三条极光能量流分别通向企业智能、内容创作、公众体验三大入口。能力芯片围绕核心旋转，展示语言、视觉、图像、视频、语音、代码与Agent能力。',
    copywriting: '过去的软件等待命令，未来的系统开始思考。千问不只是回答问题，它理解意图、调用能力、编排流程，让AI应用从一个想法进化成可以运行的数字生命。',
    actionPrompt: '选择一个身份入口，开始体验千问如何把想象力变成真实应用。',
    kind: 'dashboard', apiType: 'qwenText', apiLabel: 'AI OS首页生成接口',
    apiDesc: '调用千问生成首页导语、三大受众入口文案和AI OS能力矩阵说明。', heroImageTone: 'qwen-os-home',
    inputs: ['Slogan', '目标受众', '体验方向'], outputs: ['首页导语', '受众入口', '能力矩阵'],
    cards: [
      { title: '企业技术决策者 / 开发者', desc: '看见千问如何驱动自动驾驶、智能硬件管家和AI时代软件的底层能力调用。', tag: 'ENTERPRISE' },
      { title: '内容创作者', desc: '体验从一句灵感到脚本、海报、视频和音画同步成片的多模态创作链路。', tag: 'CREATOR' },
      { title: '泛科技兴趣人群', desc: '用可点击的新物种和未来城市互动，理解大模型如何让日常物体拥有大脑。', tag: 'PUBLIC' }
    ],
    steps: [
      { title: '选择身份', desc: '让体验路径和生成提示词进入对应受众语境。' },
      { title: '输入真实问题', desc: '从行业痛点、创作灵感或日常愿望开始。' },
      { title: '调用AI能力', desc: '千问与万相协同生成文案、视觉、视频、代码和方案。' }
    ],
    demo: {
      label: '首页演示',
      before: '用户只看到“AI聊天机器人”的表层认知。',
      after: '用户理解千问是AI应用创新的操作系统入口。',
      userInput: '我想看看千问能为我做什么。',
      aiOutput: '请选择你的身份：企业决策者、内容创作者或未来体验者。我会为你启动对应的AI应用生成路径。',
      emotionalValue: '先建立宏观认知，再把复杂技术转化为可点击的个人体验。'
    },
    designNotes: ['首页只保留三大受众入口，避免过多干扰项。', '主视觉强调“操作系统中枢”，不是聊天窗口。', '能力矩阵用发光芯片呈现，降低技术理解门槛。'],
    interactionLogic: ['点击三大受众卡片进入对应专区。', '右侧API面板可生成首页文案。', '顶部浏览器式Tab用于15个页面快速切换。'],
    qwenValue: ['把千问从工具认知升级为系统认知。', '让不同受众找到与自己相关的AI价值。'],
    defaultPrompt: '请为“千问大模型——AI时代的操作系统”互动网页首页生成文案。要求包含三大受众入口、6个能力矩阵、首页引导语，避免把千问描述成普通聊天机器人。'
  },
  {
    id: 'creative-direction', order: 2, path: '/creative-direction', tab: '创意主旨', audience: '全部用户',
    title: '选择一种未来的打开方式', stageTitle: '创意叙事选择',
    subtitle: '用户选择本次体验的主叙事，让后续页面围绕同一创意主张展开。',
    slogan: '千问不是聊天框，而是让万物进化的智能底座',
    coreVisual: '五张横向大卡片形成未来叙事展廊。悬停时卡片背后出现对应动效：万物进化舱、行业开机键、愿望生成器、创作工作台、AI新物种城市。',
    copywriting: 'AI时代的创新，不是给旧机器贴一个补丁，而是让系统长出理解世界的神经。选择一种叙事，让千问带你进入不同的未来。',
    actionPrompt: '点击一个创意主旨，系统会将它写入后续页面的生成上下文。',
    kind: 'gallery', apiType: 'qwenText', apiLabel: '创意主旨扩展接口',
    apiDesc: '调用千问扩展创意主旨、Slogan、情绪价值和体验路径。', heroImageTone: 'creative-direction',
    inputs: ['广告主题', '情绪方向', '目标人群'], outputs: ['主旨卡片', 'Slogan', '体验路径'],
    cards: [
      { title: '万物有灵计划', desc: '让汽车、玩具、软件、硬件进化为会理解人的AI新物种。', tag: 'GENESIS' },
      { title: '千行百业开机键', desc: '按下千问，教育、制造、交通、创作等行业开始思考。', tag: 'INDUSTRY' },
      { title: '一句话造一个未来', desc: '普通人的一句愿望被转化为完整AI应用方案。', tag: 'WISH' },
      { title: '让想法被世界看见', desc: '帮助不会剪辑、设计、代码的人完成复杂表达。', tag: 'CREATE' },
      { title: 'AI新物种城市', desc: '点击未来城市，体验千问作为底层大脑的真实价值。', tag: 'CITY' }
    ],
    demo: {
      label: '叙事选择演示', before: '广告创意分散，页面像工具集合。', after: '系统围绕一个主叙事生成统一文案和视觉。', userInput: '我选择“万物有灵计划”。', aiOutput: '已切换为“给万物一个会思考的大脑”叙事，后续页面将突出数字生命进化。', emotionalValue: '让用户先选一个未来，再进入互动流程。'
    },
    designNotes: ['用五种叙事帮助评委理解创意发散。', '卡片互动保持轻量，服务主流程而非喧宾夺主。', '主旨结果会影响API默认提示词。'],
    interactionLogic: ['点击卡片选中主旨。', '调用接口可扩展主旨文案。', '确认后进入AI OS首页或对应专区。'],
    qwenValue: ['千问辅助广告创意策略生成。', '把抽象命题转换为可交互叙事。'],
    defaultPrompt: '围绕“千问大模型，AI时代的操作系统”，生成5个震撼且原创的互动网页创意主旨，每个包含标题、Slogan、情绪价值、主视觉和交互路径。'
  },
  {
    id: 'enterprise', order: 3, path: '/enterprise', tab: '企业专区', audience: '企业技术决策者 / 技术开发者',
    title: '让行业系统，像生命体一样思考', stageTitle: '企业智能化总入口',
    subtitle: '展示千问如何让企业从“接入模型”走向“构建可运营的AI应用系统”。',
    slogan: '按下千问，千行百业开始思考',
    coreVisual: '页面呈现企业级控制中枢，三张主案例卡片更醒目：自动驾驶系统、智能硬件管家、AI时代的软件。卡片内展示“感知—推理—预判—行动”的能量链路。',
    copywriting: '这不是给旧系统升级补丁，而是给行业装上一个会理解、会推理、会预判的大脑。千问让软件从工具进化为智能体，让硬件从设备进化为伙伴。',
    actionPrompt: '选择一个技术场景，查看千问如何从底层能力驱动真实应用。',
    kind: 'gallery', apiType: 'qwenText', apiLabel: '企业专区导览接口',
    apiDesc: '调用千问生成面向技术决策者的行业价值、落地路径和技术演示文案。', heroImageTone: 'enterprise-zone',
    inputs: ['企业角色', '技术场景', '业务目标'], outputs: ['价值主张', '技术路线', '落地建议'],
    cards: [
      { title: '自动驾驶系统', desc: '面对无红绿灯路口，千问理解行人、电动车和车辆意图，提前预判风险。', tag: 'AUTO DRIVE' },
      { title: '智能硬件管家', desc: '从“开关控制”进化为懂语境、能主动照顾家庭的智能伙伴。', tag: 'HARDWARE' },
      { title: 'AI时代的软件', desc: '软件不再等人逐步点击，而是理解目标、拆解任务、主动交付结果。', tag: 'SOFTWARE' }
    ],
    steps: [
      { title: '理解', desc: '理解自然语言、场景状态和业务约束。' },
      { title: '推理', desc: '综合多源信息判断下一步风险和机会。' },
      { title: '预判', desc: '在问题发生前给出行动建议。' },
      { title: '执行', desc: '调用接口、工作流和原型界面形成结果。' }
    ],
    demo: {
      label: '自动驾驶演示', before: '传统系统只能执行“看到红灯就停”的固定规则。', after: '千问驱动后，系统能读懂混乱路口中的行为意图并提前减速。', userInput: '找一个能吃饭又方便停车的地方，路上避开施工和拥堵。', aiOutput: '已理解模糊需求：餐饮+停车+路线风险。正在综合地图、路况、停车概率与用户偏好生成路线建议。', emotionalValue: '让技术决策者看到“理解复杂语境”比“执行固定规则”更接近未来。'
    },
    designNotes: ['企业页重点突出“理解、推理、预判”。', '主案例使用大卡片，避免行业列表过散。', '用真实技术场景解释AI OS概念。'],
    interactionLogic: ['点击案例卡片进入行业/痛点诊断。', '选择场景后右侧生成面板自动带入对应提示词。', '可通过Tab继续进入能力装配和原型生成。'],
    qwenValue: ['千问成为企业AI应用的调度中枢。', '把大模型能力落入真实业务系统。'],
    defaultPrompt: '请面向企业技术决策者，生成“自动驾驶系统、智能硬件管家、AI时代的软件”三个技术演示案例，重点体现千问的理解、推理、预判能力。'
  },
  {
    id: 'enterprise-industry', order: 4, path: '/enterprise/industry', tab: '行业选择', audience: '企业技术决策者 / 技术开发者',
    title: '先选一个世界，再让它变聪明', stageTitle: '行业场景选择',
    subtitle: '将“千行百业”具体化为可点击行业和技术场景。',
    slogan: '让行业系统从执行指令，进化为理解问题',
    coreVisual: '行业卡片像应用市场一样排列，自动驾驶、智能制造、智能硬件和AI软件为高亮主卡。点击后卡片展开，显示真实痛点、可用数据和千问能力介入点。',
    copywriting: '你选择的不只是一个行业，而是一种被重新定义的运行方式。汽车开始读懂路况，硬件开始理解家庭，软件开始主动完成任务。',
    actionPrompt: '点击行业卡片，选择一个最想被千问点亮的系统。',
    kind: 'grid', apiType: 'qwenText', apiLabel: '行业场景生成接口',
    apiDesc: '调用千问生成各行业痛点、AI能力需求和可交互应用入口。', heroImageTone: 'industry-market',
    inputs: ['行业', '业务痛点', '技术目标'], outputs: ['痛点说明', 'AI介入点', '应用卡片'],
    cards: [
      { title: '自动驾驶', desc: '复杂路口、模糊目的地、突发变道，需要系统理解与预判。', tag: '交通推理' },
      { title: '智能硬件管家', desc: '扫地机、音箱、手表从单点控制进化为家庭环境理解。', tag: '智能硬件' },
      { title: 'AI时代的软件', desc: '从“功能按钮”进化为“任务智能体”。', tag: '软件智能体' },
      { title: '智能制造', desc: '设备异常预测、视觉质检和维修知识自动生成。', tag: '制造' },
      { title: '智慧教育', desc: '根据学生状态生成个性化讲解和学习路径。', tag: '教育' },
      { title: '内容产业', desc: '从脚本到海报、视频、分发，一站式降低创作门槛。', tag: '内容' }
    ],
    demo: { label: '行业选择演示', before: '行业需求散落在表格和会议纪要里。', after: '千问把行业痛点转译成可开发的AI应用入口。', userInput: '我想让扫地机器人不要再撞玩具，也能判断哪里需要重点清洁。', aiOutput: '建议场景：智能硬件管家。需要视觉识别、环境理解、语音反馈和清扫策略生成。', emotionalValue: '把遥远的行业AI拉回到具体问题。' },
    designNotes: ['行业选择页是企业动线的第一个决策点。', '突出三大命题案例，其他行业作为扩展。', '每张卡都对应后续可生成场景。'],
    interactionLogic: ['点击卡片展开痛点。', '点击“进入诊断”跳到痛点诊断页。', '生成按钮可输出更多行业卡片。'],
    qwenValue: ['把行业语境转为AI应用需求。', '帮助企业从业务问题定位模型能力。'],
    defaultPrompt: '请生成6个千问AI OS行业场景卡片，重点包含自动驾驶、智能硬件管家、AI时代的软件，并为每个场景说明痛点、能力介入点和交互演示。'
  },
  {
    id: 'enterprise-painpoint', order: 5, path: '/enterprise/painpoint', tab: '痛点诊断', audience: '企业技术决策者 / 技术开发者',
    title: '把复杂问题，翻译成可执行智能', stageTitle: '行业痛点诊断',
    subtitle: '用户输入真实业务问题，千问拆解为目标、数据、能力、风险和输出结果。',
    slogan: '从一句业务问题开始，生成一套AI应用蓝图',
    coreVisual: '左侧是业务问题输入框，右侧是四层诊断面板：意图理解、风险判断、能力推荐、行动路径。每层随着接口返回依次点亮。',
    copywriting: '真正的AI不是听见关键词就回答，而是先理解语境，再判断风险，最后给出能执行的下一步。',
    actionPrompt: '输入一个真实痛点，点击“千问诊断”。',
    kind: 'prompt', apiType: 'qwenText', apiLabel: '千问痛点诊断接口',
    apiDesc: '调用千问对行业痛点进行结构化诊断，输出业务目标、数据输入、能力链和产品界面建议。', heroImageTone: 'painpoint-diagnosis',
    inputs: ['行业', '痛点描述', '期望结果'], outputs: ['需求拆解', '能力清单', '产品目标'],
    cards: [
      { title: '业务目标', desc: '明确安全、效率、成本、体验或增长目标。', tag: 'GOAL' },
      { title: '输入数据', desc: '文本、图片、视频帧、传感器日志、用户自然语言。', tag: 'INPUT' },
      { title: 'AI能力', desc: '语言理解、视觉识别、多模态推理、Agent编排。', tag: 'CAPABILITY' },
      { title: '输出结果', desc: '诊断报告、应用界面、决策建议、API方案。', tag: 'OUTPUT' }
    ],
    demo: { label: '诊断演示', before: '“路口太复杂，自动驾驶容易误判。”', after: '系统拆解为行人意图、电动车轨迹、车辆盲区、让行策略四类判断。', userInput: '没有红绿灯的路口，行人犹豫、电动车突然变道，系统该怎么判断？', aiOutput: '识别风险：人车混行+意图不稳定。建议能力：视觉理解+轨迹推理+安全策略生成。建议动作：降速、保持车距、准备让行。', emotionalValue: '让用户看到千问不是给答案，而是在建立判断。' },
    designNotes: ['诊断过程必须比结果更重要。', '右侧面板逐层点亮，强化AI正在思考。', '适合现场演示真实API生成。'],
    interactionLogic: ['输入痛点后调用接口。', '结果可复制进入能力装配页。', '修改输入可重跑诊断。'],
    qwenValue: ['千问承担业务分析师和系统架构师角色。', '把真实问题转为AI应用蓝图。'],
    defaultPrompt: '请对这个自动驾驶业务痛点进行结构化诊断：没有红绿灯的复杂路口，行人犹豫、电动车可能突然变道。请输出意图理解、风险判断、所需千问能力、系统动作和界面展示建议。'
  },
  {
    id: 'enterprise-os-assembly', order: 6, path: '/enterprise/os-assembly', tab: '能力装配', audience: '企业技术决策者 / 技术开发者',
    title: '为系统装上它真正需要的大脑', stageTitle: 'AI OS能力装配',
    subtitle: '把语言、视觉、视频、语音、代码和多智能体能力变成可装配的系统模块。',
    slogan: '不是调用一个模型，而是组装一套智能系统',
    coreVisual: '页面像一个AI主板。用户把能力芯片拖入中枢：视觉理解、语言推理、语音交互、策略生成、代码生成、万相视觉。芯片连线形成能力链路。',
    copywriting: '自动驾驶靠的不只是识别红绿灯，而是理解复杂路况；智能硬件靠的不只是听懂指令，而是提前知道你需要什么。选择能力，就是定义系统如何思考。',
    actionPrompt: '点击或拖拽能力芯片，装配一条AI OS能力链。',
    kind: 'workflow', apiType: 'workflowAgent', apiLabel: 'AI OS能力装配接口',
    apiDesc: '调用千问生成能力模块组合、调用顺序和API接口建议。', heroImageTone: 'os-assembly',
    inputs: ['诊断结果', '目标终端', '可用数据'], outputs: ['能力链路', '接口清单', '模块说明'],
    cards: [
      { title: '视觉理解', desc: '识别路况、家庭物体、设备状态和画面内容。', tag: 'Qwen VL' },
      { title: '语言推理', desc: '理解模糊需求、业务规则和用户意图。', tag: 'Qwen LLM' },
      { title: '万相生成', desc: '把抽象创意生成海报、关键帧和视频画面。', tag: 'Wanxiang' },
      { title: 'AI Coding', desc: '生成界面原型、API路由和交互代码。', tag: 'Code' }
    ],
    steps: [
      { title: '感知层', desc: '从文本、图像、视频、传感器中读取世界。' },
      { title: '推理层', desc: '理解意图并判断风险、优先级和下一步。' },
      { title: '生成层', desc: '生成文案、视觉、视频、代码和行动建议。' },
      { title: '执行层', desc: '将结果交付到应用界面或硬件动作。' }
    ],
    demo: { label: '硬件管家装配演示', before: '扫地机器人只能机械规划路线。', after: '识别玩具、头发和液体后，决定绕行、加强清洁或提醒用户。', userInput: '客厅有玩具、宠物毛发和一滩水，如何清扫？', aiOutput: '能力链：视觉识别→环境判断→风险分类→清扫策略→语音提醒。建议避开液体，先收集毛发，提醒用户移走玩具。', emotionalValue: '让硬件看起来不是机器，而是会照顾人的管家。' },
    designNotes: ['用“主板/芯片”隐喻操作系统。', '模块必须有输入输出说明。', '可视化能力链而非堆模型名。'],
    interactionLogic: ['点击模块查看能力说明。', '点击生成输出推荐接口链。', '继续进入多智能体工作流页。'],
    qwenValue: ['千问把模型能力组织为可运行系统。', '展示多模态与Agent如何协同。'],
    defaultPrompt: '请根据“智能硬件管家”场景装配千问AI OS能力链。场景：扫地机器人识别玩具、宠物毛发和液体，并决定如何清扫。请输出感知层、推理层、生成层、执行层和API调用建议。'
  },
  {
    id: 'enterprise-agent-flow', order: 7, path: '/enterprise/agent-flow', tab: '智能体流程', audience: '企业技术决策者 / 技术开发者',
    title: '让一个模型，进化成一支智能团队', stageTitle: '多智能体工作流',
    subtitle: '展示千问如何把复杂任务拆成多个智能体协作完成。',
    slogan: '复杂任务不再靠人一步步操作，而由AI协同完成',
    coreVisual: '节点式工作流横向展开：感知Agent、推理Agent、策略Agent、生成Agent、代码Agent、报告Agent。点击启动后节点依次发光并吐出执行日志。',
    copywriting: '当任务变复杂，单一回答已经不够。千问像操作系统一样调度不同智能体，让一个问题被一支AI团队接力完成。',
    actionPrompt: '点击“启动工作流”，查看每个Agent的输入、动作和输出。',
    kind: 'workflow', apiType: 'workflowAgent', apiLabel: '多智能体编排接口',
    apiDesc: '调用千问生成多智能体节点、任务说明、输入输出和质量检查规则。', heroImageTone: 'agent-flow',
    inputs: ['任务目标', '能力模块', '输出格式'], outputs: ['Agent链路', '执行日志', '质量检查'],
    cards: [
      { title: '感知Agent', desc: '接收图像、路况、设备状态或用户输入。', tag: 'AGENT 01' },
      { title: '推理Agent', desc: '判断意图、风险、上下文和约束条件。', tag: 'AGENT 02' },
      { title: '策略Agent', desc: '生成可执行路径、优先级和响应动作。', tag: 'AGENT 03' },
      { title: '生成Agent', desc: '输出文案、视觉、视频、代码或报告。', tag: 'AGENT 04' }
    ],
    steps: [
      { title: '接收任务', desc: '读取用户需求、行业场景和目标输出。' },
      { title: '拆解任务', desc: '把复杂问题拆成多个智能体节点。' },
      { title: '协同生成', desc: '节点并行产出并互相校验。' },
      { title: '合成结果', desc: '输出应用原型、决策建议或传播物料。' }
    ],
    demo: { label: '软件智能体演示', before: '传统软件需要用户打开多个菜单、手动整理数据和排版。', after: 'AI软件理解“帮我做一份复盘报告”，自动读取数据、生成分析、设计版式。', userInput: '帮我把本月项目数据做成一页汇报。', aiOutput: '已拆解：数据摘要Agent→洞察分析Agent→图表生成Agent→PPT文案Agent→页面排版Agent。', emotionalValue: '让软件从工具集合进化为任务伙伴。' },
    designNotes: ['工作流强调执行过程可见。', '每个Agent卡片都要展示职责。', '节点点亮增强互动感。'],
    interactionLogic: ['点击启动后生成流程。', '点击节点展开输出。', '结果进入原型页。'],
    qwenValue: ['千问体现系统调度能力。', '多智能体协作是“AI OS”的关键证据。'],
    defaultPrompt: '请为“AI时代的软件”生成一个多智能体工作流：用户说“帮我把本月项目数据做成一页汇报”。请列出Agent节点、输入、处理、输出和页面展示方式。'
  },
  {
    id: 'enterprise-prototype', order: 8, path: '/enterprise/prototype', tab: '应用原型', audience: '企业技术决策者 / 技术开发者',
    title: '从一条需求，到一个真正能跑起来的AI应用', stageTitle: '行业应用原型生成',
    subtitle: '把业务痛点、能力链和智能体流程合成为可体验的企业级AI应用Demo。',
    slogan: '从行业问题到可体验原型，只差一次千问调用',
    coreVisual: '左侧是文件树和API路由，中间是应用预览卡，右侧是生成摘要。可切换自动驾驶驾驶舱、智能硬件管家、AI办公软件三种原型。',
    copywriting: '千问不止给你答案，它还能把答案长成产品。一个会预判路况的驾驶系统，一个会照看全家的硬件管家，一个会主动完成任务的软件助手，都可以从这里诞生。',
    actionPrompt: '点击“生成应用原型”，让千问输出页面结构、API调用和Demo文案。',
    kind: 'code', apiType: 'qwenCode', apiLabel: 'AI Coding原型生成接口',
    apiDesc: '调用千问生成页面结构、组件清单、API路由和交互说明。', heroImageTone: 'prototype-code',
    inputs: ['业务需求', '接口类型', '页面结构'], outputs: ['组件清单', 'API路由', '演示文案'],
    cards: [
      { title: '自动驾驶驾驶舱', desc: '展示路况理解、风险预判和目的地推理。', tag: 'Demo A' },
      { title: '智能硬件管家面板', desc: '展示家庭物体识别、环境判断和主动提醒。', tag: 'Demo B' },
      { title: 'AI办公软件助手', desc: '展示任务拆解、文档生成和一键交付。', tag: 'Demo C' },
      { title: '服务端API代理', desc: '隐藏密钥，前端只传页面上下文和生成需求。', tag: 'API' }
    ],
    demo: { label: '原型生成演示', before: '只有概念，没有可体验界面。', after: '生成可演示的页面结构、组件、接口和文案。', userInput: '生成一个智能硬件管家Demo。', aiOutput: '已生成：家庭状态面板、识别结果卡片、清扫策略建议、语音提醒模块、/api/ai/generate接口说明。', emotionalValue: '让创意变成可以点开的作品。' },
    designNotes: ['页面必须让开发者相信它能接API。', '代码区和预览区并列，增强工程可信度。', '强调密钥不暴露在前端。'],
    interactionLogic: ['点击生成调用qwenCode。', '复制代码摘要或进入分享页。', '可切换三个应用原型视图。'],
    qwenValue: ['千问降低从想法到原型的开发门槛。', '证明AI Coding参与创作过程。'],
    defaultPrompt: '请为“智能硬件管家”生成Next.js交互原型方案，包含页面结构、组件清单、API调用流程、核心代码片段、UI文案和演示路径。'
  },
  {
    id: 'creator', order: 9, path: '/creator', tab: '创作者专区', audience: '内容创作者',
    title: '把一句灵感，做成一整套作品', stageTitle: '创作工作台',
    subtitle: '面向媒体、广告、MCN和个人创作者，展示千问+万相如何降低创作门槛。',
    slogan: '千问，让每个想法都有被看见的能力',
    coreVisual: '一个未来感创作桌面展开：脚本、分镜、海报、视频、音轨五个入口围绕灵感输入框。光线从一句话输入流向成片时间轴。',
    copywriting: '很多人不是没有创意，而是没有工具把创意变成作品。千问负责读懂你的灵感，万相负责把它长成画面与视频。',
    actionPrompt: '输入一句灵感，选择创作任务，启动“从灵感到成片”流程。',
    kind: 'gallery', apiType: 'qwenText', apiLabel: '创作者导览接口',
    apiDesc: '调用千问生成创作任务、脚本方向和多模态资产清单。', heroImageTone: 'creator-zone',
    inputs: ['创意灵感', '作品类型', '传播渠道'], outputs: ['任务规划', '脚本方向', '资产清单'],
    cards: [
      { title: '短视频广告', desc: '从一句需求生成脚本、分镜、视频和尾帧Slogan。', tag: 'Video AD' },
      { title: 'A3海报', desc: '生成主视觉文案、画面提示词和版式建议。', tag: 'Poster' },
      { title: '社媒传播包', desc: '生成小红书封面、微博话题和微信图文。', tag: 'Social' },
      { title: '产品详情页', desc: '把抽象技术能力转化为用户能看懂的卖点模块。', tag: 'Landing' }
    ],
    demo: { label: '创作工作台演示', before: '一句模糊灵感停留在备忘录里。', after: '系统生成脚本、画面、视频和传播物料。', userInput: '我想做一支广告，让普通人明白千问是AI时代的操作系统。', aiOutput: '已规划：标题、Slogan、30秒视频脚本、4张分镜、1张A3海报、3条社媒文案。', emotionalValue: '让普通创作者也拥有完整生产能力。' },
    designNotes: ['创作者页要更轻盈、更有灵感感。', '强调千问文本理解+万相视觉创作闭环。', '入口卡片直接对应后续生成步骤。'],
    interactionLogic: ['选择任务类型进入脚本页。', '右侧面板生成创作计划。', '结果流向视觉和视频页。'],
    qwenValue: ['千问降低创作前期策划门槛。', '万相承接视觉和视频生产。'],
    defaultPrompt: '请为内容创作者生成“从一句灵感到成片”的创作计划。输入灵感：我想做一支广告，让普通人明白千问是AI时代的操作系统。输出脚本、分镜、视觉资产和传播物料清单。'
  },
  {
    id: 'creator-script', order: 10, path: '/creator/script', tab: '脚本生成', audience: '内容创作者',
    title: '先有一句话，再有一个世界', stageTitle: '文案与脚本生成',
    subtitle: '用千问把模糊灵感转化为标题、Slogan、分镜、旁白和节奏。',
    slogan: '不是每个灵感都来得完整，但每个灵感都值得被完成',
    coreVisual: '左侧是一句话灵感输入框，右侧脚本卡片逐步生成：广告标题、核心冲突、分镜节奏、旁白、尾帧Slogan。',
    copywriting: '你只需要说出想法，剩下的交给千问。它会把模糊的灵感翻译成清晰的故事节奏，让每个创作者都拥有导演级表达力。',
    actionPrompt: '输入一句灵感，选择风格，生成脚本和分镜。',
    kind: 'prompt', apiType: 'qwenText', apiLabel: '千问脚本生成接口',
    apiDesc: '调用千问生成广告标题、脚本、分镜、旁白和社媒文案。', heroImageTone: 'script-lab',
    inputs: ['一句灵感', '时长', '视觉风格'], outputs: ['标题', '脚本', '分镜', '旁白'],
    cards: [
      { title: '广告标题', desc: '用一句话抓住“AI操作系统”的传播记忆点。', tag: 'Title' },
      { title: '故事冲突', desc: '从“冷冰冰的工具”到“会思考的新物种”。', tag: 'Conflict' },
      { title: '分镜脚本', desc: '把抽象技术拆成可拍、可生成的镜头。', tag: 'Storyboard' },
      { title: '尾帧口号', desc: '形成可记忆、可定帧的传播Slogan。', tag: 'End Frame' }
    ],
    demo: { label: '脚本生成演示', before: '创作者只有一句“AI很强”的空泛表达。', after: '千问生成有情节、有画面、有结尾的30秒广告脚本。', userInput: '我想讲大模型让机器拥有灵魂。', aiOutput: '片名《开机之后》：灰色城市中工具沉睡，千问核心点亮后，汽车懂路况、玩具会陪伴、软件主动交付。尾帧：千问，给万物一个会思考的大脑。', emotionalValue: '把技术卖点变成故事记忆。' },
    designNotes: ['脚本页承接内容创作第一步。', '文案要生动，避免技术说明书。', '脚本结果要可进入视觉生成。'],
    interactionLogic: ['输入灵感调用千问。', '选择科技感/温暖感/电影感等风格。', '生成结果可一键发送到视觉页。'],
    qwenValue: ['千问将模糊想法结构化为可拍脚本。', '降低内容策划门槛。'],
    defaultPrompt: '请基于灵感“AI时代的创新不是升级补丁，而是数字生命的进化”，生成一支30秒千问大模型广告脚本，包含标题、4个分镜、旁白、画面描述、尾帧Slogan。'
  },
  {
    id: 'creator-visual', order: 11, path: '/creator/visual', tab: '万相视觉', audience: '内容创作者',
    title: '让语言，长出画面', stageTitle: '万相视觉生成',
    subtitle: '千问理解脚本，万相生成海报、角色、关键帧和分镜视觉。',
    slogan: '千问负责读懂你，万相负责看见你',
    coreVisual: '页面呈现分镜瀑布流：每张卡从文字脚本变为视觉提示词，再生成海报/关键帧预览。用户可在未来科技、温暖生活、电影写实、轻科幻中切换风格。',
    copywriting: '有些想法只靠文字说不清，但万相可以把它变成看得见的世界。你写下故事，千问读懂它，万相把它变成角色、场景和光。',
    actionPrompt: '选择脚本段落和视觉风格，生成关键画面。',
    kind: 'gallery', apiType: 'wanxiangTextToImage', apiLabel: '万相文生图接口',
    apiDesc: '调用万相文生图或生成可复制的视觉提示词，输出海报和关键帧。', heroImageTone: 'wanxiang-visual',
    inputs: ['脚本文案', '视觉风格', '画面比例'], outputs: ['海报提示词', '关键帧', '角色设定'],
    cards: [
      { title: '主视觉海报', desc: 'AI核心点亮万物，形成强传播主图。', tag: 'Poster' },
      { title: '汽车进化帧', desc: '车辆从机械执行进化为懂路况的出行伙伴。', tag: 'Mobility' },
      { title: '玩具陪伴帧', desc: '玩具从固定语音进化为陪孩子成长的智能伙伴。', tag: 'Toy' },
      { title: '软件智能体帧', desc: '软件界面从按钮堆叠变成主动协作的任务空间。', tag: 'Software' }
    ],
    demo: { label: '文生图演示', before: '脚本里的“万物进化”很抽象。', after: '生成AI核心、极光轨道、汽车/玩具/软件被点亮的关键视觉。', userInput: '生成一张“千问给万物一个会思考的大脑”的海报主视觉。', aiOutput: '提示词：未来城市夜色，发光AI核心悬浮，极光流连接汽车、玩具、软件、智能硬件，冷暖渐变，高级商业海报，强中心构图。', emotionalValue: '把抽象的“大模型底座”转为一眼能懂的画面。' },
    designNotes: ['页面必须体现千问+万相协作。', '卡片要像创作资产库。', '每个视觉结果都可继续进入视频页。'],
    interactionLogic: ['点击脚本段落生成提示词。', '选择风格生成视觉。', '选中画面作为视频首帧。'],
    qwenValue: ['千问负责语义理解与提示词改写。', '万相负责视觉生成。'],
    defaultPrompt: '请将广告脚本“千问给万物一个会思考的大脑”转换为4组万相文生图提示词：主视觉海报、自动驾驶、智能硬件管家、AI时代软件。每组包含画面描述、风格、构图、光效和文字建议。'
  },
  {
    id: 'creator-video', order: 12, path: '/creator/video', tab: '视频生成', audience: '内容创作者',
    title: '让画面动起来，让故事自己开口', stageTitle: '图生视频与首尾帧生成',
    subtitle: '展示文生视频、图生视频、首尾帧视频和原生音画同步能力。',
    slogan: '从一句话，到一支片，创作门槛被重新定义',
    coreVisual: '视频时间轴从左到右展开：首帧、镜头运动、中间动作、尾帧、配音、字幕。中间是16:9视频预览窗，右侧是音画同步和角色一致性开关。',
    copywriting: '从文生视频，到图生视频，再到原生音画同步，万相不只是让画面动，而是让表达完整发生。你负责灵感，AI负责成片。',
    actionPrompt: '选择首帧，输入镜头运动，开启配音与字幕，生成视频片段。',
    kind: 'video', apiType: 'wanxiangTextToVideo', apiLabel: '万相文生视频接口',
    apiDesc: '调用万相文生视频/图生视频配置，生成视频任务或可复制提示词。', heroImageTone: 'video-generation',
    inputs: ['首帧', '镜头运动', '音画同步'], outputs: ['视频提示词', '镜头脚本', '配音文案'],
    cards: [
      { title: '文生视频', desc: '一句话生成未来城市与AI核心点亮场景。', tag: 'Text2Video' },
      { title: '图生视频', desc: '让上一页关键帧产生推镜、环绕、点亮等运动。', tag: 'Image2Video' },
      { title: '首尾帧控制', desc: '从“冷机器”过渡到“AI新物种”。', tag: 'Frame' },
      { title: '原生音画同步', desc: '让旁白、节奏、字幕和画面自然匹配。', tag: 'Audio' }
    ],
    demo: { label: '成片演示', before: '静态海报只能表达一个瞬间。', after: '万相生成15秒视频：AI核心点亮，汽车、玩具、软件依次苏醒。', userInput: '镜头从城市上空推进到AI核心，能量流点亮汽车、玩具和软件界面。', aiOutput: '视频脚本：0-3秒灰色城市；3-7秒千问核心启动；7-12秒万物被点亮；12-15秒尾帧Slogan与旁白同步。', emotionalValue: '让观众感到“未来正在被启动”。' },
    designNotes: ['突出从灵感到成片闭环。', '展示音画同步和首尾帧，不只做普通视频生成。', '预览区保持强视觉冲击。'],
    interactionLogic: ['选择视觉卡作为首帧。', '输入运动和旁白。', '调用接口生成视频任务或提示词。'],
    qwenValue: ['千问负责脚本、分镜和旁白。', '万相负责视频和音画表达。'],
    defaultPrompt: '请为万相生成一段15秒视频提示词：主题“千问大模型，AI时代的操作系统”。要求包含首帧、尾帧、镜头运动、旁白、字幕、音画同步节奏和4段分镜。'
  },
  {
    id: 'public-new-species', order: 13, path: '/public/new-species', tab: 'AI新物种', audience: '泛科技兴趣人群',
    title: '当工具开始懂你，未来就不只是未来', stageTitle: 'AI新物种体验',
    subtitle: '普通用户选择日常物体，输入愿望，看它如何被千问进化为AI新物种。',
    slogan: '千问，给万物一个会思考的大脑',
    coreVisual: '页面采用“进化前/进化后”对比。用户点击汽车、玩具、眼镜、扫地机器人、手机、路灯等物体，物体被能量环包裹，显示新名字、新能力和情感价值。',
    copywriting: '一辆车不再只是四个轮子，一个玩具不再只是塑料外壳，一个扫地机器人也不再只会撞墙。有了千问，万物都可以拥有灵魂，开始理解你、陪伴你、帮助你。',
    actionPrompt: '选择一个日常物体，输入“我希望它能……”。',
    kind: 'mobile', apiType: 'qwenText', apiLabel: 'AI新物种生成接口',
    apiDesc: '调用千问生成AI新物种设定、交互方式和真实价值。', heroImageTone: 'new-species',
    inputs: ['物体', '用户愿望', '使用场景'], outputs: ['新物种设定', '交互方式', '价值说明'],
    cards: [
      { title: '汽车', desc: '从交通工具进化为理解目的和情绪的出行伙伴。', tag: 'Mobility' },
      { title: '玩具', desc: '从固定语音进化为陪孩子成长的学习伙伴。', tag: 'Toy' },
      { title: '眼镜', desc: '从穿戴设备进化为实时翻译和场景理解助手。', tag: 'Glasses' },
      { title: '扫地机器人', desc: '从机械清扫进化为会判断环境的家庭管家。', tag: 'Home' }
    ],
    demo: { label: '新物种演示', before: '玩具只能播放固定语音。', after: '玩具能陪孩子学英语、识别情绪、生成故事并给出鼓励。', userInput: '我希望玩具能陪孩子学习英语，孩子难过时还能安慰他。', aiOutput: '新物种：Qwen Buddy。能力：双语陪练、情绪识别、故事生成、成长记录。交互：孩子说“我不会”，玩具回答“我们一起试一次”。', emotionalValue: '让普通人理解大模型不是冷技术，而是陪伴和帮助。' },
    designNotes: ['操作必须轻，适合大众。', '用进化前后对比解释技术价值。', '文案要有情感温度。'],
    interactionLogic: ['点击物体卡。', '输入愿望。', '生成AI新物种设定并进入未来城市。'],
    qwenValue: ['千问成为AI应用背后的大脑。', '把大模型价值转译为生活体验。'],
    defaultPrompt: '用户选择“玩具”，愿望是“陪孩子学习英语并安慰情绪”。请生成一个由千问驱动的AI新物种设定，包括名字、能力、交互方式、真实价值和一句传播文案。'
  },
  {
    id: 'public-future-city', order: 14, path: '/public/future-city', tab: '未来城市', audience: '泛科技兴趣人群',
    title: '千问在底层，未来在眼前', stageTitle: '未来城市互动地图',
    subtitle: '点击城市中的交通、校园、医疗、创作、家居和城市服务场景，查看千问如何进入真实世界。',
    slogan: 'AI不只在屏幕里，也在每一次生活发生的地方',
    coreVisual: '一张未来城市地图铺满屏幕。建筑上有发光热区：智能交通站、智慧校园站、智能医疗站、内容创作站、智能家居站、城市服务站。点击建筑弹出痛点与解决方案。',
    copywriting: '未来不是某个遥远的科幻镜头，而是每一次出行更安全、每一次学习更懂你、每一次表达更容易。千问在底层，让城市中的每个系统开始理解人。',
    actionPrompt: '点击一个城市区域，查看千问如何解决真实问题。',
    kind: 'gallery', apiType: 'qwenVision', apiLabel: '未来场景生成接口',
    apiDesc: '调用千问生成未来城市场景解释，也可扩展为视觉理解接口。', heroImageTone: 'future-city',
    inputs: ['城市区域', '用户角色', '真实问题'], outputs: ['场景说明', '千问能力', '解决方案'],
    cards: [
      { title: '智能交通站', desc: '理解复杂路况和模糊出行需求。', tag: 'Traffic' },
      { title: '智慧校园站', desc: '为学生生成个性化讲解和学习路径。', tag: 'Campus' },
      { title: '智能医疗站', desc: '辅助健康教育、病历摘要和随访。', tag: 'Medical' },
      { title: '内容创作站', desc: '一键生成脚本、海报、视频和传播物料。', tag: 'Creator' },
      { title: '智能家居站', desc: '理解家庭环境并主动服务。', tag: 'Home' },
      { title: '城市服务站', desc: '把政策、服务和用户需求连接起来。', tag: 'Service' }
    ],
    demo: { label: '城市互动演示', before: '市民需要在多个系统中寻找信息。', after: '千问统一理解需求，主动连接服务。', userInput: '我明天带老人去医院，想避开堵车，还要知道挂号和停车。', aiOutput: '已连接交通、医院、停车和提醒服务：建议提前40分钟出发，选择东门停车，挂号信息已整理为清单。', emotionalValue: '让AI从炫技变成可靠的生活帮手。' },
    designNotes: ['用城市地图增强沉浸感。', '场景必须指向真实问题。', '避免过度科幻，保留生活温度。'],
    interactionLogic: ['点击建筑热区。', '选择角色或输入问题。', '生成场景解决方案并进入分享。'],
    qwenValue: ['千问把AI从屏幕带入真实世界。', '用公众场景提升品牌美誉度。'],
    defaultPrompt: '请生成“千问驱动的未来城市”互动地图内容，包含智能交通、智慧校园、智能医疗、内容创作、智能家居、城市服务6个场景，每个说明真实痛点、千问能力调用和大众情感价值。'
  },
  {
    id: 'share', order: 15, path: '/share', tab: '结果分享', audience: '全部用户',
    title: '把你的未来，带给更多人看见', stageTitle: '作品结果与分享',
    subtitle: '汇总用户在三条受众路径中的选择、生成结果和作品说明。',
    slogan: '用AI传播AI，让作品自己说明价值',
    coreVisual: '成果总面板展示用户选择的受众路径、创意主旨、生成内容、海报/视频/原型预览和二维码。右侧生成大广赛作品说明与社媒发布文案。',
    copywriting: '这不仅是一场体验，更是一份关于未来的提案。你看到的不是一个模型在回答，而是一个操作系统在生长。',
    actionPrompt: '点击生成作品说明，导出二维码、传播文案和提交材料。',
    kind: 'submission', apiType: 'submissionPack', apiLabel: '作品提交包生成接口',
    apiDesc: '调用千问生成作品阐述、AI创作融合说明、二维码说明和社媒传播文案。', heroImageTone: 'share-pack',
    inputs: ['选择路径', '生成结果', '体验链接'], outputs: ['作品阐述', '提交说明', '社媒文案'],
    cards: [
      { title: '创意说明', desc: '解释为什么用AI操作系统而非聊天机器人作为核心隐喻。', tag: 'Concept' },
      { title: '交互说明', desc: '说明15个页面如何组成完整主流程。', tag: 'Interaction' },
      { title: 'AI融合说明', desc: '记录千问、万相、AI Coding和API接口的使用方式。', tag: 'AIGC' },
      { title: '传播文案', desc: '生成适合小红书、微博、微信传播的发布内容。', tag: 'Social' }
    ],
    demo: { label: '分享演示', before: '体验结果散落在各个页面。', after: '系统汇总为可提交的作品说明和传播包。', userInput: '生成大广赛提交说明。', aiOutput: '已生成：创意来源、15页交互流程、AI工具融合说明、社会价值表达、社媒发布文案。', emotionalValue: '让作品从可体验变成可传播。' },
    designNotes: ['分享页是所有路径的收束。', '二维码区域用于部署后替换真实体验链接。', '重点满足大广赛提交表达。'],
    interactionLogic: ['点击生成作品说明。', '复制文案或截图。', '返回首页重新体验其他路径。'],
    qwenValue: ['千问生成作品，也生成作品背后的阐述。', '完整体现用AI传播AI。'],
    defaultPrompt: '请为大广赛阿里云千问命题互动网页生成作品提交说明，主题为“千问大模型——AI时代的操作系统”。请包含创意来源、15页交互流程、AI创作融合、三大受众路径、社会价值和社媒传播文案。'
  }
]

export function getLabPage(id: string) {
  const page = labPages.find((item) => item.id === id)
  if (!page) throw new Error(`Unknown page id: ${id}`)
  return page
}

export function getNeighborPage(id: string) {
  const index = labPages.findIndex((item) => item.id === id)
  return {
    prev: index > 0 ? labPages[index - 1] : null,
    next: index >= 0 && index < labPages.length - 1 ? labPages[index + 1] : null
  }
}
