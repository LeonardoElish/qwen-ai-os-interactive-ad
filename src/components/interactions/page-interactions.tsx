'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import type { ApiType, LabPage } from '@/lib/types'
import { loadApiSettings } from '@/lib/storage'

const audienceLinks = ['/enterprise', '/creator', '/public/new-species']
const directionLinks = ['/home', '/enterprise', '/creator', '/public/future-city', '/public/new-species']

type Card = LabPage['cards'][number]

type MiniResult = {
  title: string
  content: string
  mode?: string
}

async function callAI(pageId: string, apiType: ApiType, prompt: string): Promise<MiniResult> {
  const response = await fetch('/api/ai/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pageId, apiType, prompt, settings: loadApiSettings() })
  })
  const data = await response.json()
  return {
    title: data.title || 'AI生成完成',
    content: data.content || '已生成演示内容。',
    mode: data.mode
  }
}

function useMiniAI(page: LabPage, prompt: string) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<MiniResult | null>(null)

  async function run(customPrompt?: string) {
    setLoading(true)
    try {
      const output = await callAI(page.id, page.apiType, customPrompt || prompt)
      setResult(output)
    } catch (error) {
      setResult({ title: '演示结果', content: error instanceof Error ? error.message : '接口调用失败，已进入本地演示模式。', mode: 'mock' })
    } finally {
      setLoading(false)
    }
  }

  return { loading, result, run }
}

export function AiOsCoreInteraction({ page }: { page: LabPage }) {
  const [active, setActive] = useState(0)
  const { loading, result, run } = useMiniAI(page, '请基于用户选择的受众，生成一条千问AI操作系统互动体验推荐路径。')
  const capability = ['语言理解', '视觉理解', '图像生成', '视频创作', '语音交互', 'AI Coding', 'Agent工作流']

  return (
    <section className="stage4-interactive-visual ai-os-interaction">
      <div className="interactive-eyebrow">AI OS ENTRY</div>
      <div className="ai-os-layout">
        <div className="ai-os-core-scene" aria-label="千问AI操作系统中枢">
          <div className="core-orbit orbit-one" />
          <div className="core-orbit orbit-two" />
          <div className="core-orbit orbit-three" />
          <div className="qwen-core-sphere">
            <span>QWEN</span>
            <b>AI OS</b>
            <i>让万物开机，让未来思考</i>
          </div>
          {capability.map((item, index) => (
            <button
              key={item}
              className={`orbit-chip orbit-chip-${index} ${active === index ? 'active' : ''}`}
              onMouseEnter={() => setActive(index)}
              onClick={() => run(`请用一句生动文案解释千问的“${item}”能力如何成为AI时代操作系统的一部分。`)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="audience-route-panel">
          <div className="route-title"><span>选择体验路径</span><b>{page.cards[active % page.cards.length]?.title || '三类受众入口'}</b></div>
          <div className="audience-path-list">
            {page.cards.map((card, index) => (
              <Link key={card.title} href={audienceLinks[index] || '/creative-direction'} className={active % 3 === index ? 'active' : ''} onMouseEnter={() => setActive(index)}>
                <span>0{index + 1}</span>
                <b>{card.title}</b>
                <p>{card.desc}</p>
              </Link>
            ))}
          </div>
          <button className="mini-ai-button" onClick={() => run()} disabled={loading}>{loading ? '千问规划中...' : '让千问推荐路线'}</button>
          <MiniAIResult result={result} />
        </div>
      </div>
      <div className="brand-proof-metrics interaction-metrics">
        <div><b>100万+</b><span>服务企业</span></div>
        <div><b>400+</b><span>开源模型</span></div>
        <div><b>20万+</b><span>衍生模型</span></div>
        <div><b>10亿+</b><span>全球下载</span></div>
      </div>
    </section>
  )
}

export function CreativeDirectionCardsInteraction({ page }: { page: LabPage }) {
  const [active, setActive] = useState(0)
  const activeCard = page.cards[active]
  const { loading, result, run } = useMiniAI(page, `请围绕创意主旨“${activeCard?.title || page.title}”，生成一段适合互动网页首页的Slogan与开场文案。`)

  return (
    <section className="stage4-interactive-visual direction-playground">
      <div className="direction-core-preview">
        <span>当前主旨</span>
        <h2>{activeCard?.title || '万物有灵计划'}</h2>
        <p>{activeCard?.desc || '选择一种未来叙事，让千问成为AI时代新物种的大脑。'}</p>
        <button className="mini-ai-button" onClick={() => run()} disabled={loading}>{loading ? '生成中...' : '生成该主旨文案'}</button>
        <MiniAIResult result={result} />
      </div>
      <div className="direction-card-deck">
        {page.cards.map((card, index) => (
          <Link href={directionLinks[index] || '/home'} className={`flip-direction-card ${active === index ? 'active' : ''}`} key={card.title} onMouseEnter={() => setActive(index)}>
            <div className="flip-inner">
              <div className="flip-front">
                <span>{card.tag}</span>
                <b>{card.title}</b>
                <i>hover 翻转</i>
              </div>
              <div className="flip-back">
                <b>世界观</b>
                <p>{card.desc}</p>
                <em>点击进入路径 →</em>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function EnterpriseScenarioInteraction({ page }: { page: LabPage }) {
  const [active, setActive] = useState(0)
  const scenarios = page.cards.slice(0, 3)
  return (
    <section className="stage4-interactive-visual enterprise-command-game">
      <div className="enterprise-radar-panel">
        <span>QWEN REASONING CORE</span>
        <h2>{scenarios[active]?.title || '技术调用演示中枢'}</h2>
        <p>{scenarios[active]?.desc || '理解、推理、预判、行动。'}</p>
        <div className="radar-grid">
          <i className="radar-sweep" />
          <b>UNDERSTAND</b>
          <b>REASON</b>
          <b>PREDICT</b>
          <b>ACT</b>
        </div>
      </div>
      <div className="scenario-mockups">
        {scenarios.map((card, index) => (
          <button key={card.title} className={`scenario-mock-card ${active === index ? 'active' : ''}`} onClick={() => setActive(index)}>
            <span>{card.tag}</span>
            <b>{card.title}</b>
            <p>{card.desc}</p>
            <div className="mock-screen"><i /><i /><i /></div>
          </button>
        ))}
      </div>
    </section>
  )
}

export function IndustryGridInteraction({ page }: { page: LabPage }) {
  const [active, setActive] = useState(0)
  const selected = page.cards[active]
  const keywords = useMemo(() => ['真实问题', '数据输入', '理解能力', '视觉判断', '智能体流程', '可体验原型'], [active])
  return (
    <section className="stage4-interactive-visual industry-market-interaction">
      <div className="industry-market-grid">
        {page.cards.map((card, index) => (
          <button key={card.title} className={`industry-market-card ${active === index ? 'active' : ''}`} onClick={() => setActive(index)}>
            <span>{card.tag}</span>
            <b>{card.title}</b>
            <p>{card.desc}</p>
          </button>
        ))}
      </div>
      <div className="keyword-cloud-panel">
        <span>痛点关键词云</span>
        <h2>{selected?.title}</h2>
        <p>{selected?.desc}</p>
        <div className="keyword-cloud">
          {keywords.map((word, index) => <i key={word} className={`cloud-${index}`}>{word}</i>)}
        </div>
        <Link className="mini-link-button" href="/enterprise/painpoint">进入痛点诊断 →</Link>
      </div>
    </section>
  )
}

export function AutonomousDrivingGame({ page }: { page: LabPage }) {
  const [choice, setChoice] = useState<string | null>(null)
  const [step, setStep] = useState<'observe' | 'choose' | 'result'>('observe')
  const { loading, result, run } = useMiniAI(page, '请模拟千问驱动自动驾驶系统，在无红绿灯路口对行人、电动车和前车减速进行理解、推理、预判，并给出安全策略。')

  const decisions = [
    { id: 'go', label: '立即直行', risk: 92, text: '规则系统可能认为“前方无红灯，可直行”。' },
    { id: 'slow', label: '减速观察', risk: 28, text: '千问综合行人犹豫、电动车轨迹和前车减速，建议减速观察。' },
    { id: 'wait', label: '等待通过', risk: 18, text: '安全优先策略，适合人车混行且意图不稳定的场景。' }
  ]
  const selected = decisions.find((item) => item.id === choice)

  async function makeDecision(id: string) {
    setChoice(id)
    setStep('result')
    await run(`自动驾驶预判挑战，用户选择：${decisions.find((d) => d.id === id)?.label}。请解释千问如何进行感知、推理、预判和决策。`)
  }

  return (
    <section className="stage4-interactive-visual driving-game">
      <div className="game-header"><span>互动小游戏 01</span><h2>自动驾驶预判挑战</h2><p>点击你的通行策略，对比“规则系统”和“千问推理系统”的判断差异。</p></div>
      <div className="road-simulator">
        <div className="road-cross"><i className="lane horizontal" /><i className="lane vertical" /></div>
        <div className="game-object pedestrian"><b>行人</b><em>犹豫</em></div>
        <div className="game-object ebike"><b>电动车</b><em>可能变道</em></div>
        <div className="game-object car-main"><b>本车</b><em>Qwen OS</em></div>
        <div className="game-object car-front"><b>前车</b><em>减速</em></div>
        <div className="risk-line risk-a" />
        <div className="risk-line risk-b" />
      </div>
      <div className="decision-panel">
        <div className="decision-options">
          {decisions.map((item) => (
            <button key={item.id} onClick={() => makeDecision(item.id)} className={choice === item.id ? 'active' : ''} disabled={loading}>
              <span>{item.label}</span>
              <b>风险 {item.risk}%</b>
            </button>
          ))}
        </div>
        <div className="decision-result">
          <span>{step === 'observe' ? '观察阶段' : '推理结果'}</span>
          <h3>{selected ? selected.label : '请选择系统动作'}</h3>
          <p>{selected ? selected.text : '千问会同时观察路口目标、轨迹变化、用户意图和安全约束。'}</p>
          <MiniAIResult result={result} />
        </div>
      </div>
    </section>
  )
}

export function AbilityChipAssembler({ page }: { page: LabPage }) {
  const chips = ['语言理解', '视觉理解', '轨迹推理', '语音交互', '代码生成', '万相视觉', 'Agent协同']
  const [assembled, setAssembled] = useState<string[]>(['语言理解'])
  const { loading, result, run } = useMiniAI(page, '请根据已装配能力，生成AI OS能力链路说明。')

  function toggleChip(chip: string) {
    setAssembled((prev) => prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip])
  }

  return (
    <section className="stage4-interactive-visual ability-assembler">
      <div className="chip-bank">
        <span>能力芯片库</span>
        <h2>点击芯片，装配AI OS</h2>
        {chips.map((chip) => <button key={chip} onClick={() => toggleChip(chip)} className={assembled.includes(chip) ? 'active' : ''}>{chip}</button>)}
      </div>
      <div className="os-mainboard">
        <div className="mainboard-core"><b>QWEN OS</b><span>{assembled.length}/7 已接入</span></div>
        <div className="assembled-chain">
          {assembled.map((chip, index) => <i key={chip} style={{ ['--i' as string]: index }}>{chip}</i>)}
        </div>
        <button className="mini-ai-button" onClick={() => run(`已装配能力：${assembled.join('、')}。请生成一条适合智能硬件管家的AI OS能力链路。`)} disabled={loading}>{loading ? '生成链路中...' : '生成能力链路'}</button>
      </div>
      <MiniAIResult result={result} />
    </section>
  )
}

export function AgentFlowBoard({ page }: { page: LabPage }) {
  const [running, setRunning] = useState(false)
  const [completed, setCompleted] = useState(0)
  const nodes = page.cards.length ? page.cards : [
    { title: '感知Agent', desc: '读取输入', tag: 'AGENT 01' },
    { title: '推理Agent', desc: '判断风险', tag: 'AGENT 02' },
    { title: '生成Agent', desc: '输出结果', tag: 'AGENT 03' }
  ]

  function runFlow() {
    setRunning(true)
    setCompleted(0)
    nodes.forEach((_, index) => {
      window.setTimeout(() => setCompleted(index + 1), 500 + index * 520)
    })
    window.setTimeout(() => setRunning(false), 500 + nodes.length * 520)
  }

  return (
    <section className="stage4-interactive-visual agent-flow-board">
      <div className="flow-toolbar"><span>多智能体工作流</span><button onClick={runFlow}>{running ? '执行中...' : '启动工作流'}</button></div>
      <div className="agent-flow-nodes">
        {nodes.map((node, index) => (
          <div key={node.title} className={`agent-flow-node ${completed > index ? 'done' : ''} ${completed === index ? 'active' : ''}`}>
            <span>{node.tag}</span>
            <b>{node.title}</b>
            <p>{node.desc}</p>
            {index < nodes.length - 1 ? <i>→</i> : <em>✓</em>}
          </div>
        ))}
      </div>
      <div className="flow-log-panel">
        <b>执行日志</b>
        <p>{completed === 0 ? '等待启动。' : `已完成 ${completed}/${nodes.length} 个Agent节点。${completed === nodes.length ? '结果已合成，可进入应用原型。' : '下一节点正在接收上下文。'}`}</p>
      </div>
    </section>
  )
}

export function PrototypeDevicePreview({ page }: { page: LabPage }) {
  const devices = ['车载屏', '智能家居屏', '办公软件', '移动端']
  const [device, setDevice] = useState(devices[0])
  const { loading, result, run } = useMiniAI(page, '请生成一个千问驱动的AI应用原型说明，包含界面模块、API调用和演示路径。')

  return (
    <section className="stage4-interactive-visual prototype-preview-lab">
      <div className="device-switcher">{devices.map((item) => <button key={item} onClick={() => setDevice(item)} className={device === item ? 'active' : ''}>{item}</button>)}</div>
      <div className={`device-frame ${device === '车载屏' ? 'wide' : device === '移动端' ? 'phone' : ''}`}>
        <div className="device-topbar"><span>{device}</span><i>LIVE DEMO</i></div>
        <div className="device-content">
          <h3>{page.title}</h3>
          <p>{page.demo?.after || '千问正在把业务需求合成为可体验应用。'}</p>
          <div className="device-widgets"><b>理解</b><b>推理</b><b>生成</b><b>执行</b></div>
        </div>
      </div>
      <button className="mini-ai-button" disabled={loading} onClick={() => run(`请为${device}生成AI应用原型Demo说明。`)}>{loading ? '原型生成中...' : '生成原型说明'}</button>
      <MiniAIResult result={result} />
    </section>
  )
}

export function CreatorWorkbench({ page }: { page: LabPage }) {
  const [active, setActive] = useState(0)
  return (
    <section className="stage4-interactive-visual creator-workbench">
      <div className="idea-console"><span>一句灵感</span><b>我想做一支广告，让大家明白千问是AI时代的操作系统。</b><i>Qwen Prompt Ready</i></div>
      <div className="creator-tool-dock">
        {page.cards.map((card, index) => <button key={card.title} className={active === index ? 'active' : ''} onClick={() => setActive(index)}><span>{card.tag}</span><b>{card.title}</b></button>)}
      </div>
      <div className="creator-preview-card"><h3>{page.cards[active]?.title}</h3><p>{page.cards[active]?.desc}</p><Link href="/creator/script">开始创作 →</Link></div>
    </section>
  )
}

export function ScriptGenerationCards({ page }: { page: LabPage }) {
  const [text, setText] = useState('我想做一支广告，让普通人明白千问是AI时代的操作系统。')
  const [generated, setGenerated] = useState(false)
  const cards = ['标题', 'Slogan', '30秒脚本', '三段分镜', '旁白文案']
  return (
    <section className="stage4-interactive-visual script-generator-demo">
      <div className="script-input-panel"><span>输入一句灵感</span><textarea value={text} onChange={(event) => setText(event.target.value)} /><button onClick={() => setGenerated(true)}>生成脚本卡片</button></div>
      <div className="script-card-stack">
        {cards.map((card, index) => <div key={card} className={generated ? 'show' : ''} style={{ transitionDelay: `${index * 120}ms` }}><span>0{index + 1}</span><b>{card}</b><p>{generated ? `千问已根据“${text.slice(0, 18)}...”生成${card}。` : '等待生成'}</p></div>)}
      </div>
    </section>
  )
}

export function VisualWaterfall({ page }: { page: LabPage }) {
  const styles = ['未来科技', '电影写实', '温暖生活', '国风幻想']
  const [style, setStyle] = useState(styles[0])
  const [selected, setSelected] = useState<string[]>([])
  return (
    <section className="stage4-interactive-visual visual-waterfall-lab">
      <div className="style-tabs">{styles.map((item) => <button key={item} onClick={() => setStyle(item)} className={style === item ? 'active' : ''}>{item}</button>)}</div>
      <div className="waterfall-grid">
        {page.cards.concat(page.cards).slice(0, 6).map((card, index) => (
          <button key={`${card.title}-${index}`} className={`waterfall-card h-${index % 3}`} onClick={() => setSelected((prev) => prev.includes(card.title) ? prev : [...prev, card.title])}>
            <span>{style}</span><b>{card.title}</b><p>{card.desc}</p>
          </button>
        ))}
      </div>
      <div className="storyboard-strip"><b>故事板</b>{selected.length ? selected.map((item) => <i key={item}>{item}</i>) : <span>点击图片加入故事板</span>}</div>
    </section>
  )
}

export function InspirationToFilmWorkbench({ page }: { page: LabPage }) {
  const [step, setStep] = useState(0)
  const steps = ['脚本', '文生图', '图生视频', '音画同步', '传播物料']
  const { loading, result, run } = useMiniAI(page, '请生成“从灵感到成片”的15秒短视频创作流程，包含脚本、画面、运镜、配音、字幕和尾帧。')

  async function next() {
    const nextStep = Math.min(step + 1, steps.length - 1)
    setStep(nextStep)
    if (nextStep === steps.length - 1) await run()
  }

  return (
    <section className="stage4-interactive-visual film-workbench">
      <div className="film-preview"><span>WANXIANG VIDEO LAB</span><h2>{steps[step]}生成中</h2><div className="play-pulse">▶</div><p>{page.demo?.after}</p></div>
      <div className="film-timeline">
        {steps.map((item, index) => <button key={item} onClick={() => setStep(index)} className={index <= step ? 'active' : ''}><span>0{index + 1}</span><b>{item}</b></button>)}
      </div>
      <button className="mini-ai-button" onClick={next} disabled={loading}>{loading ? '合成中...' : step === steps.length - 1 ? '重新生成成片方案' : '推进下一步'}</button>
      <MiniAIResult result={result} />
    </section>
  )
}

export function NewSpeciesEvolutionGame({ page }: { page: LabPage }) {
  const objects = page.cards.map((card) => card.title)
  const chips = ['语言理解', '视觉理解', '记忆', '推理', '语音交互', '创作能力']
  const [object, setObject] = useState(objects[0] || '玩具')
  const [inserted, setInserted] = useState<string[]>(['语言理解'])
  const { loading, result, run } = useMiniAI(page, '请生成一个AI新物种进化结果。')
  const level = Math.min(100, inserted.length * 16 + 4)

  function toggle(chip: string) {
    setInserted((prev) => prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip])
  }

  return (
    <section className="stage4-interactive-visual species-evolution-game">
      <div className="species-selector"><span>选择普通物体</span>{objects.map((item) => <button key={item} className={object === item ? 'active' : ''} onClick={() => setObject(item)}>{item}</button>)}</div>
      <div className="evolution-lab">
        <div className="before-object"><span>进化前</span><b>{object}</b><p>只能等待明确指令。</p></div>
        <div className="evolution-core"><i style={{ width: `${level}%` }} /><b>QWEN BRAIN</b><span>灵魂注入 {level}%</span></div>
        <div className="after-object"><span>进化后</span><b>AI{object}</b><p>拥有{inserted.join('、')}能力。</p></div>
      </div>
      <div className="chip-insert-row">{chips.map((chip) => <button key={chip} className={inserted.includes(chip) ? 'active' : ''} onClick={() => toggle(chip)}>{chip}</button>)}</div>
      <button className="mini-ai-button" disabled={loading} onClick={() => run(`请生成一个AI新物种：${object}，已接入能力：${inserted.join('、')}。`)}>{loading ? '进化中...' : '生成新物种设定'}</button>
      <MiniAIResult result={result} />
    </section>
  )
}

export function FutureCityMap({ page }: { page: LabPage }) {
  const [active, setActive] = useState(0)
  const selected = page.cards[active]
  return (
    <section className="stage4-interactive-visual future-city-map-game">
      <div className="city-illustration">
        <div className="city-core-beam">QWEN<br />CITY OS</div>
        {page.cards.map((card, index) => <button key={card.title} className={`building building-${index} ${active === index ? 'active' : ''}`} onClick={() => setActive(index)}><span>{card.tag}</span><b>{card.title}</b></button>)}
      </div>
      <div className="city-scenario-card"><span>千问能力已接入</span><h2>{selected?.title}</h2><p>{selected?.desc}</p><Link href="/share">生成城市故事 →</Link></div>
    </section>
  )
}

export function ShareExperienceBoard({ page }: { page: LabPage }) {
  return (
    <section className="stage4-interactive-visual share-experience-board">
      <div className="export-poster-preview"><span>作品成果海报</span><h2>万物有灵计划</h2><p>千问大模型——AI时代的操作系统</p><div className="poster-qr">QR</div></div>
      <div className="share-actions-grid">{page.cards.map((card) => <div key={card.title}><span>{card.tag}</span><b>{card.title}</b><p>{card.desc}</p></div>)}</div>
    </section>
  )
}

function MiniAIResult({ result }: { result: MiniResult | null }) {
  if (!result) return null
  return <div className="mini-ai-result"><span>{result.mode === 'real-api' ? 'REAL API' : 'DEMO'}</span><b>{result.title}</b><p>{result.content.slice(0, 260)}{result.content.length > 260 ? '...' : ''}</p></div>
}
