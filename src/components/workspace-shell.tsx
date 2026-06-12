'use client'

import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { BrowserTabs } from '@/components/browser-tabs'
import { BrandLogo } from '@/components/brand-logo'
import { isLoggedIn } from '@/lib/storage'

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const router = useRouter()
  const isProductionBuild = process.env.NODE_ENV === 'production'
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    if (!isLoggedIn()) {
      router.replace('/')
      return
    }
    setChecked(true)
  }, [router])

  if (!checked) {
    return <div className="boot-screen">正在进入 Qwen AI OS 工作台...</div>
  }

  return (
    <div className="workspace-app stage2-workspace-app">
      <BrowserTabs />
      <div className="workspace-main">
        <aside className="left-rail stage2-left-rail">
          <BrandLogo />
          <div className="workspace-select">
            <span>作品空间</span>
            <strong>qwen_ai_os_final_stage4</strong>
          </div>
          <div className="rail-menu stage2-rail-menu">
            <b>受众动线</b>
            <Link href="/enterprise">企业技术决策者</Link>
            <Link href="/creator">内容创作者</Link>
            <Link href="/public/new-species">泛科技兴趣人群</Link>
            <b>作品交付</b>
            {!isProductionBuild ? <Link href="/api-settings">真实API设置</Link> : null}
            <Link href="/share">结果分享与技术说明</Link>
          </div>
        </aside>
        <section className="content-stage">{children}</section>
      </div>
    </div>
  )
}
