import Link from 'next/link'
import type { LabPage } from '@/lib/types'
import {
  AbilityChipAssembler,
  AgentFlowBoard,
  AiOsCoreInteraction,
  AutonomousDrivingGame,
  CreativeDirectionCardsInteraction,
  CreatorWorkbench,
  EnterpriseScenarioInteraction,
  FutureCityMap,
  IndustryGridInteraction,
  InspirationToFilmWorkbench,
  NewSpeciesEvolutionGame,
  PrototypeDevicePreview,
  ScriptGenerationCards,
  ShareExperienceBoard,
  VisualWaterfall
} from '@/components/interactions/page-interactions'

const primaryCardLinks: Record<string, string[]> = {
  home: ['/enterprise', '/creator', '/public/new-species'],
  'creative-direction': ['/home', '/enterprise', '/creator', '/public/future-city', '/public/new-species'],
  enterprise: ['/enterprise/industry', '/enterprise/painpoint', '/enterprise/prototype'],
  'enterprise-industry': ['/enterprise/painpoint', '/enterprise/painpoint', '/enterprise/painpoint', '/enterprise/painpoint', '/enterprise/painpoint', '/enterprise/painpoint'],
  'enterprise-painpoint': ['/enterprise/os-assembly', '/enterprise/os-assembly', '/enterprise/os-assembly', '/enterprise/os-assembly'],
  'enterprise-os-assembly': ['/enterprise/agent-flow', '/enterprise/agent-flow', '/creator/visual', '/enterprise/prototype'],
  'enterprise-agent-flow': ['/enterprise/prototype', '/enterprise/prototype', '/enterprise/prototype', '/enterprise/prototype'],
  'enterprise-prototype': ['/share', '/share', '/share', '/api-settings'],
  creator: ['/creator/script', '/creator/visual', '/creator/video', '/share'],
  'creator-script': ['/creator/visual', '/creator/visual', '/creator/visual', '/creator/video'],
  'creator-visual': ['/creator/video', '/creator/video', '/creator/video', '/creator/video'],
  'creator-video': ['/share', '/share', '/share', '/share'],
  'public-new-species': ['/public/future-city', '/public/future-city', '/public/future-city', '/public/future-city'],
  'public-future-city': ['/share', '/share', '/share', '/share', '/share', '/share'],
  share: ['/home', '/creative-direction', '/api-settings', '/share']
}

export function PageVisual({ page }: { page: LabPage }) {
  if (page.id === 'home') return <AiOsCoreInteraction page={page} />
  if (page.id === 'creative-direction') return <CreativeDirectionCardsInteraction page={page} />
  if (page.id === 'enterprise') return <EnterpriseScenarioInteraction page={page} />
  if (page.id === 'enterprise-industry') return <IndustryGridInteraction page={page} />
  if (page.id === 'enterprise-painpoint') return <AutonomousDrivingGame page={page} />
  if (page.id === 'enterprise-os-assembly') return <AbilityChipAssembler page={page} />
  if (page.id === 'enterprise-agent-flow') return <AgentFlowBoard page={page} />
  if (page.id === 'enterprise-prototype') return <PrototypeDevicePreview page={page} />
  if (page.id === 'creator') return <CreatorWorkbench page={page} />
  if (page.id === 'creator-script') return <ScriptGenerationCards page={page} />
  if (page.id === 'creator-visual') return <VisualWaterfall page={page} />
  if (page.id === 'creator-video') return <InspirationToFilmWorkbench page={page} />
  if (page.id === 'public-new-species') return <NewSpeciesEvolutionGame page={page} />
  if (page.id === 'public-future-city') return <FutureCityMap page={page} />
  if (page.id === 'share') return <ShareExperienceBoard page={page} />
  if (page.kind === 'workflow') return <WorkflowVisual page={page} />
  if (page.kind === 'prompt') return <PromptVisual page={page} />
  if (page.kind === 'code') return <CodeVisual page={page} />
  if (page.kind === 'submission') return <SubmissionVisual page={page} />
  return <GalleryVisual page={page} dense={page.kind === 'grid'} />
}

function HomeOSVisual({ page }: { page: LabPage }) {
  return (
    <div className="stage3-visual stage3-home-os">
      <div className="os-core-stage">
        <div className="os-energy os-energy-a" />
        <div className="os-energy os-energy-b" />
        <div className="os-core">
          <i />
          <b>QWEN OS</b>
          <span>Language · Vision · Image · Video · Code · Agent</span>
        </div>
      </div>
      <div className="audience-gates">
        {page.cards.map((card, index) => <ActionTile key={card.title} card={card} index={index} href={primaryCardLinks[page.id]?.[index]} />)}
      </div>
      <CapabilityChips />
      <BrandProofMetrics />
    </div>
  )
}

function BrandProofMetrics() {
  return (
    <div className="brand-proof-metrics">
      <div><b>100万+</b><span>服务企业</span></div>
      <div><b>400+</b><span>开源模型</span></div>
      <div><b>20万+</b><span>衍生模型</span></div>
      <div><b>10亿+</b><span>全球下载</span></div>
    </div>
  )
}

function EnterpriseSceneVisual({ page }: { page: LabPage }) {
  return (
    <div className="stage3-visual enterprise-scene-visual">
      <div className="enterprise-command-center">
        <span>理解 · 推理 · 预判 · 行动</span>
        <h2>技术调用演示中枢</h2>
        <div className="radar-screen"><i /><i /><i /><b>QWEN<br />REASONING CORE</b></div>
      </div>
      <div className="scene-card-row">
        {page.cards.map((card, index) => <ActionTile key={card.title} card={card} index={index} href={primaryCardLinks[page.id]?.[index]} />)}
      </div>
      <div className="reasoning-chain">
        {(page.steps ?? []).map((step, index) => <div key={step.title}><span>{String(index + 1).padStart(2, '0')}</span><b>{step.title}</b><p>{step.desc}</p></div>)}
      </div>
    </div>
  )
}

function CreatorStudioVisual({ page }: { page: LabPage }) {
  return (
    <div className="stage3-visual creator-studio-visual">
      <div className="creator-desk">
        <div className="idea-input-card"><span>一句灵感</span><b>我想让普通人理解千问是AI时代的操作系统</b></div>
        <div className="creator-flow-arrow">→</div>
        <div className="asset-wheel">
          {['脚本', '分镜', '海报', '视频', '音轨'].map((item) => <i key={item}>{item}</i>)}
        </div>
      </div>
      <div className="creator-task-grid">{page.cards.map((card, idx) => <ActionTile key={card.title} card={card} index={idx} href={primaryCardLinks[page.id]?.[idx]} />)}</div>
    </div>
  )
}

function VisualStoryboard({ page }: { page: LabPage }) {
  return (
    <div className="stage3-visual visual-storyboard">
      <div className="storyboard-head"><span>Qwen Prompt → Wanxiang Visual</span><b>文字正在长出画面</b></div>
      <div className="storyboard-grid">
        {page.cards.map((card, index) => (
          <div className="story-frame" key={card.title}>
            <div className={`frame-image frame-tone-${(index % 4) + 1}`}><span>{card.tag}</span></div>
            <b>{card.title}</b>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function VideoTimeline({ page }: { page: LabPage }) {
  return (
    <div className="stage3-visual video-timeline-visual">
      <div className="video-preview-window">
        <span>WANXIANG VIDEO</span>
        <h2>15秒音画同步预览</h2>
        <p>灰色城市 → 千问核心启动 → 万物点亮 → 尾帧Slogan定格</p>
        <div className="play-button">▶</div>
      </div>
      <div className="stage3-timeline">
        {page.cards.map((card, index) => <div key={card.title}><span>0{index + 1}</span><b>{card.title}</b><p>{card.desc}</p></div>)}
      </div>
    </div>
  )
}

function NewSpeciesVisual({ page }: { page: LabPage }) {
  return (
    <div className="stage3-visual new-species-visual">
      <div className="species-phone">
        <div className="phone-notch" />
        <h3>AI新物种生成器</h3>
        <div className="species-before-after"><span>普通工具</span><b>→</b><span>AI新物种</span></div>
        {page.cards.map((card) => <div className="species-item" key={card.title}><b>{card.title}</b><p>{card.desc}</p></div>)}
      </div>
      <div className="species-orbit">
        <div className="species-core">QWEN<br />BRAIN</div>
        {page.cards.map((card, index) => <i className={`species-dot dot-${index}`} key={card.title}>{card.tag}</i>)}
      </div>
    </div>
  )
}

function FutureCityVisual({ page }: { page: LabPage }) {
  return (
    <div className="stage3-visual future-city-visual">
      <div className="city-map">
        {page.cards.map((card, idx) => <ActionCityNode key={card.title} card={card} index={idx} href={primaryCardLinks[page.id]?.[idx]} />)}
        <div className="city-core">QWEN<br />CITY OS</div>
      </div>
    </div>
  )
}

function GalleryVisual({ page, dense }: { page: LabPage; dense?: boolean }) {
  const links = primaryCardLinks[page.id] || []
  return (
    <div className="stage3-visual stage3-gallery-visual">
      <div className="stage3-filter-row">
        {['全部', '企业', '创作', '公众', '视觉', '工作流'].map((item, idx) => <span className={idx === 0 ? 'active' : ''} key={item}>{item}</span>)}
        <input placeholder="搜索场景 / 能力 / 页面" />
      </div>
      <div className={dense ? 'stage3-card-grid dense' : 'stage3-card-grid'}>
        {page.cards.map((card, idx) => <ActionTile key={card.title} card={card} index={idx} href={links[idx]} />)}
      </div>
    </div>
  )
}

function WorkflowVisual({ page }: { page: LabPage }) {
  return (
    <div className="stage3-visual stage3-workflow-visual">
      <div className="agent-flow-strip">
        {page.cards.map((card, idx) => (
          <div className="agent-card" key={card.title}>
            <span>{card.tag}</span>
            <b>{card.title}</b>
            <p>{card.desc}</p>
            <i>{idx < page.cards.length - 1 ? '→' : '✓'}</i>
          </div>
        ))}
      </div>
      <div className="stage3-node-board">
        {(page.steps ?? []).map((step, idx) => <div className="stage3-node" key={step.title}><span>NODE {idx + 1}</span><b>{step.title}</b><p>{step.desc}</p></div>)}
      </div>
    </div>
  )
}

function PromptVisual({ page }: { page: LabPage }) {
  return (
    <div className="stage3-visual stage3-prompt-visual">
      <div className="stage3-chat-window">
        <div className="chat-top">Qwen · Prompt Driven Experience</div>
        <div className="bubble user">{page.demo?.userInput || `我想把“${page.slogan || page.title}”变成可交互作品。`}</div>
        <div className="bubble ai">{page.demo?.aiOutput || '已理解：我会拆解受众、痛点、页面流程和多模态输出。'}</div>
      </div>
      <div className="diagnosis-stack">
        {page.cards.map((card) => <div key={card.title}><span>{card.tag}</span><b>{card.title}</b><p>{card.desc}</p></div>)}
      </div>
    </div>
  )
}

function CodeVisual({ page }: { page: LabPage }) {
  return (
    <div className="stage3-visual stage3-code-visual">
      <div className="code-prototype-preview">
        <div className="file-tree">
          <b>qwen-ai-os-prototype</b>
          {['src/app/enterprise/prototype', 'src/components/ai-widget', 'src/app/api/ai/generate', 'src/config/pages', 'src/lib/storage'].map((item) => <span key={item}>▸ {item}</span>)}
        </div>
        <pre>{`POST /api/ai/generate
{
  pageId: '${page.id}',
  apiType: '${page.apiType}',
  prompt: userPrompt,
  settings: localStorageApiSettings
}`}</pre>
      </div>
      <div className="code-card-row">{page.cards.map((card, idx) => <ActionTile key={card.title} card={card} index={idx} href={primaryCardLinks[page.id]?.[idx]} />)}</div>
    </div>
  )
}

function SubmissionVisual({ page }: { page: LabPage }) {
  return (
    <div className="stage3-visual stage3-submission-visual stage4-submission-visual">
      <div className="qr-box stage3-qr"><span>QR</span><small>秒悟 Meoo 发布后替换为真实体验链接二维码</small><b>Qwen Genesis Lab</b></div>
      <div className="stage4-ai-pipeline">
        <div><span>01</span><b>千问</b><p>生成IA、文案、前端逻辑、API提示词和AI Coding原型。</p></div>
        <div><span>02</span><b>万相</b><p>生成核心UI视觉资产、海报、关键帧和影视级视频方向。</p></div>
        <div><span>03</span><b>秒悟 Meoo</b><p>云端极速搭建交互应用，完成一键发布和二维码传播。</p></div>
      </div>
      <div className="submit-list stage3-submit-list">{page.cards.map((card, idx) => <ActionTile key={card.title} card={card} index={idx} href={primaryCardLinks[page.id]?.[idx]} />)}</div>
    </div>
  )
}

function CapabilityChips() {
  return <div className="stage3-capability-chips">{['语言理解', '视觉理解', '图像生成', '视频生成', '语音交互', '代码生成', 'Agent编排'].map((item, index) => <span key={item}><b>{String(index + 1).padStart(2, '0')}</b>{item}</span>)}</div>
}

function ActionTile({ card, index, href }: { card: { title: string; desc: string; tag: string }; index: number; href?: string }) {
  const body = (
    <div className="stage3-action-tile">
      <div className={`stage3-tile-cover tone-${(index % 6) + 1}`}><strong>{card.tag}</strong><em>点击进入</em></div>
      <div className="stage3-tile-body"><b>{card.title}</b><p>{card.desc}</p></div>
    </div>
  )
  return href ? <Link href={href}>{body}</Link> : body
}

function ActionCityNode({ card, index, href }: { card: { title: string; desc: string; tag: string }; index: number; href?: string }) {
  const body = <div className={`city-node city-node-${index}`}><span>{card.tag}</span><b>{card.title}</b><p>{card.desc}</p></div>
  return href ? <Link href={href}>{body}</Link> : body
}
