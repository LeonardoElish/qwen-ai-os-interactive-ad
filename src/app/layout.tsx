import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'Qwen Art Lab｜千问大模型互动广告工作台',
  description: '登录页、顶部标签切换、15个核心主功能页面、多模态API接口设置的工程化Next.js项目'
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
