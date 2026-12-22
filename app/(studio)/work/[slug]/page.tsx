import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { WorkCover } from '@/components/work-cover'
import { studioContent } from '@/data/portfolio'

interface WorkPageProps {
  params: Promise<{ slug: string }>
}

const { works } = studioContent

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }))
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params
  const work = works.find((item) => item.slug === slug)
  return { title: work?.title, description: work?.summary }
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params
  const position = works.findIndex((item) => item.slug === slug)
  if (position < 0) notFound()

  const work = works[position]
  const next = works[(position + 1) % works.length]
  const { evidence } = work

  return (
    <main id="main" className={`case ${work.theme}`}>
      <div className="cover"><WorkCover slug={work.slug} /></div>
      <div className="body">
        <header>
          <h1>{work.title}</h1>
          <p className="lead">{work.lead}</p>
        </header>

        <dl>
          {work.metrics.map((metric) => (
            <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>

        <div className="story">
          {work.story.map((part) => (
            <section key={part.title}>
              <h2>{part.title}</h2>
              <p>{part.body}</p>
            </section>
          ))}
        </div>

        <figure className="ev">
          <figcaption>{evidence.title}</figcaption>
          {evidence.kind === 'meter' ? (
            <ul className="meter">
              {evidence.rows.map((row) => (
                <li key={row.label}>
                  <span>{row.label}</span>
                  <i style={{ '--v': `${row.percent}%` } as CSSProperties} />
                  <b>{row.percent}%</b>
                </li>
              ))}
            </ul>
          ) : (
            <ol className="steps">
              {evidence.rows.map((row) => (
                <li key={row.label} className={row.state}>
                  <strong>{row.label}</strong>
                  <span>{row.note}</span>
                </li>
              ))}
            </ol>
          )}
        </figure>

        <p className="stack">{work.stack}</p>
        <Link className="next" href={`/work/${next.slug}`}>
          <span>다음 작업</span>
          <strong>{next.title}</strong>
        </Link>
      </div>
    </main>
  )
}
