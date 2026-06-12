'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { labPages } from '@/config/pages'
import { setLoggedIn } from '@/lib/storage'
import { cx } from '@/lib/utils'

export function BrowserTabs() {
  const pathname = usePathname()
  const isProductionBuild = process.env.NODE_ENV === 'production'
  const router = useRouter()

  function logout() {
    setLoggedIn(false)
    router.push('/')
  }

  return (
    <header className="browser-chrome">
      <div className="window-dots"><i /><i /><i /></div>
      <nav className="tab-strip" aria-label="主功能页面切换">
        {labPages.map((page) => (
          <Link
            key={page.id}
            className={cx('browser-tab', pathname === page.path && 'active')}
            href={page.path}
            title={`${page.order}. ${page.title}`}
          >
            <span>{page.order}</span>{page.tab}
          </Link>
        ))}
      </nav>
      <div className="chrome-actions">
        {!isProductionBuild ? <Link href="/api-settings" className="api-link">API设置</Link> : null}
        <button onClick={logout}>退出</button>
      </div>
    </header>
  )
}
