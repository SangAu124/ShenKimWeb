import './studio.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import { portfolioContent, studioContent } from '@/data/portfolio'

const description = `${studioContent.headline} ${studioContent.intro}`

export const metadata: Metadata = {
  metadataBase: new URL(portfolioContent.profileAssets.contact.website),
  title: { default: `김상은(${portfolioContent.header.brand}), 소프트웨어 엔지니어`, template: `%s | 김상은(${portfolioContent.header.brand})` },
  description,
  // './'는 페이지마다 자기 주소로 바뀐다. pages.dev에도 같은 내용이 있어 대표 주소를 알린다
  alternates: { canonical: './' },
  twitter: { card: 'summary_large_image' },
  openGraph: { url: './', siteName: portfolioContent.header.brand, locale: 'ko_KR', type: 'website' },
}

export default function StudioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { email } = portfolioContent.profileAssets.contact
  const { contact } = studioContent

  return (
    <html lang="ko">
      <body>
        <link
          rel="stylesheet"
          precedence="default"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <a className="skip" href="#main">본문으로 건너뛰기</a>
        <header className="bar">
          <Link href="/">{portfolioContent.header.brand}</Link>
          <nav aria-label="주요 메뉴">
            <Link href="/#work">작업</Link>
            <Link href="/#about">소개</Link>
            <a href="#contact">연락</a>
          </nav>
        </header>
        {children}
        <footer id="contact">
          <h2>{contact.title}</h2>
          <a className="mail" href={`mailto:${email}`}>{email}</a>
          <p>
            <span>{portfolioContent.knowledgeBase.identity.name}</span>
            <Link href="/terminal">터미널로 둘러보기</Link>
            <a href={contact.github}>GitHub</a>
          </p>
        </footer>
      </body>
    </html>
  )
}
