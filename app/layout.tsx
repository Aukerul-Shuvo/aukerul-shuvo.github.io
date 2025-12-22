import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Md. Aukerul Moin Shuvo | Senior Software Engineer & ML Engineer',
  description: 'Portfolio of Md. Aukerul Moin Shuvo - Senior Software Engineer and Machine Learning Engineer specializing in GenAI, LLMs, and AI solutions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

