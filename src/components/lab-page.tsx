import Link from 'next/link'
import { GeneratePanel } from '@/components/generate-panel'
import { PageVisual } from '@/components/page-visual'
import { WorkspaceShell } from '@/components/workspace-shell'
import { getLabPage, getNeighborPage } from '@/config/pages'

export function LabPageView({ pageId }: { pageId: string }) {
  const page = getLabPage(pageId)
  const { prev, next } = getNeighborPage(pageId)

  return (
    <WorkspaceShell>
      <div className="lab-page-grid stage3-lab-page-grid">
        <main className="lab-main">
          <section className="page-head stage3-page-head">
            <div>
              <div className="stage3-meta-row">
                <span className="page-step">STEP {String(page.order).padStart(2, '0')}</span>
                {page.audience ? <span className="audience-pill">{page.audience}</span> : null}
              </div>
              <h1>{page.title}</h1>
              <p>{page.subtitle}</p>
              {page.slogan ? <div className="slogan-bar stage3-slogan-bar">{page.slogan}</div> : null}
            </div>
            <div className="head-actions">
              <Link href="/api-settings">配置 API</Link>
              <button>保存当前方案</button>
            </div>
          </section>

          <section className="stage3-copy-board">
            <div className="copy-board-main">
              <span>{page.stageTitle || 'Stage 03 Content Design'}</span>
              <h2>{page.copywriting}</h2>
              <p>{page.coreVisual}</p>
            </div>
            <div className="copy-board-action">
              <b>交互动作提示</b>
              <p>{page.actionPrompt}</p>
            </div>
          </section>

          <GeneratePanel page={page} />

          <PageVisual page={page} />

          {page.id === 'share' ? <Stage4ProofBoard pageId={page.id} audience={page.audience} apiType={page.apiType} /> : null}

          {page.demo ? (
            <section className="stage3-demo-board">
              <div className="demo-title-block">
                <span>LIVE SCENE DEMO</span>
                <h2>{page.demo.label}</h2>
              </div>
              <div className="demo-before-after">
                <div>
                  <b>进化前</b>
                  <p>{page.demo.before}</p>
                </div>
                <div>
                  <b>千问驱动后</b>
                  <p>{page.demo.after}</p>
                </div>
              </div>
              <div className="demo-dialogue">
                <div className="demo-user"><span>用户输入</span><p>{page.demo.userInput}</p></div>
                <div className="demo-ai"><span>AI生成结果</span><p>{page.demo.aiOutput}</p></div>
              </div>
              <div className="demo-emotion"><b>共鸣价值</b><p>{page.demo.emotionalValue}</p></div>
            </section>
          ) : null}

          <section className="explain-section stage3-explain-section">
            <InfoBlock title="设计说明" items={page.designNotes} />
            <InfoBlock title="交互逻辑" items={page.interactionLogic} />
            <InfoBlock title="千问价值" items={page.qwenValue} />
          </section>

          <section className="bottom-pager">
            {prev ? <Link href={prev.path}>← 上一页：{prev.tab}</Link> : <span />}
            {next ? <Link href={next.path}>下一页：{next.tab} →</Link> : <Link href="/home">回到首页</Link>}
          </section>
        </main>
      </div>
    </WorkspaceShell>
  )
}

function Stage4ProofBoard({ pageId, audience, apiType }: { pageId: string; audience?: string; apiType: string }) {
  const isCreator = audience === '内容创作者'
  const isEnterprise = audience === '企业技术决策者 / 技术开发者'
  const isShare = pageId === 'share'

  return (
    <section className="stage4-proof-board">
      <div className="stage4-proof-head">
        <span>STAGE 04 · 用AI传播AI</span>
        <h2>创作过程本身，就是千问能力的广告演示</h2>
        <p>
          本项目把千问、万相、AI Coding 与秒悟部署链路嵌入到网页体验中。用户不是观看静态说明，而是在真实页面里输入需求、调用接口、生成内容、获得可分享结果。
        </p>
      </div>
      <div className="stage4-proof-grid">
        <div><b>千问</b><p>{isEnterprise ? '梳理底层技术调用，生成理解、推理、预判与Agent工作流。' : '完成页面文案、用户动线、前端组件逻辑与API提示词生成。'}</p></div>
        <div><b>万相</b><p>{isCreator ? '承接文生图、图生视频、文生视频、原生音画同步与核心视觉资产生成。' : '生成星云海报、数字生命、AI新物种和未来城市等视觉资产方向。'}</p></div>
        <div><b>真实接口</b><p>当前页面使用 <code>{apiType}</code>，统一经由 <code>POST /api/ai/generate</code> 代理调用，未配置密钥时返回演示内容。</p></div>
        <div><b>秒悟 Meoo</b><p>将已完成的信息架构、页面交互和生成逻辑分钟级转化为可体验应用，并用于一键发布与二维码传播。</p></div>
      </div>
      {isShare ? <TechStatement /> : null}
    </section>
  )
}

function TechStatement() {
  return (
    <div className="stage4-tech-statement">
      <span>AI技术实现与创作说明</span>
      <p>
        本作品以“用AI传播AI”为核心方法，将千问大模型、万相视觉生成能力与秒悟 Meoo 云端AI应用创作平台纳入完整创作流程。千问用于前期创意策划、站点地图梳理、15个核心页面的信息架构设计、用户动线推演、前端组件结构规划、API调用逻辑设计和作品说明生成；同时通过AI Coding辅助形成可运行的Next.js页面、服务端接口和生成面板，使广告创意具备真实交互能力。万相用于核心视觉资产的生成，包括AI操作系统中枢、数字生命进化、星云海报卡片、AI新物种、未来城市和“灵感到成片”的多模态场景。秒悟 Meoo用于将页面结构、交互流程和生成逻辑快速转化为云端可体验产品，并支持分钟级原型搭建、一键发布和二维码传播。最终作品不是静态介绍千问，而是让用户在网页中亲自输入需求、调用AI接口、生成文案、视觉、视频提示词、行业方案和应用原型，完整证明千问是AI时代应用创新的操作系统。
      </p>
    </div>
  )
}

function InfoBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="info-block stage3-info-block">
      <h2>{title}</h2>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  )
}
