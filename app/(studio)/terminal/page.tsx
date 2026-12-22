import type { Metadata } from 'next'
import { HomeWorldDemo } from '@/components/home-world-demo'
import { portfolioContent } from '@/data/portfolio'

const { title, description } = portfolioContent.persona

export const metadata: Metadata = { title, description }

export default function TerminalPage() {
  return (
    <main id="main" className="term c-rag">
      <header>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
      </header>
      <HomeWorldDemo />
    </main>
  )
}
