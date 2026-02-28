import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'MotorKit — 电机选型',
  description: '电机分类、参数对比与选型推荐',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <Navbar />
        <main className="max-w-5xl mx-auto px-6 py-12">{children}</main>
      </body>
    </html>
  )
}
