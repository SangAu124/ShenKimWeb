import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'KimSangeun.exe 터미널',
  description: '명령어와 질문으로 둘러보는 김상은의 터미널 포트폴리오',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
