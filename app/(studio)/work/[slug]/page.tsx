import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { WorkCover } from '@/components/work-cover'
import { studioContent, type Evidence } from '@/data/portfolio'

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

function EvidenceFigure({ evidence }: { evidence: Evidence }) {
  return (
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
  )
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params
  const position = works.findIndex((item) => item.slug === slug)
  if (position < 0) notFound()

  const work = works[position]
  const next = works[(position + 1) % works.length]
  const [firstEvidence, ...moreEvidence] = work.evidence

  return (
    <main id="main" className={`case ${work.theme}`}>
      <div className="cover"><WorkCover slug={work.slug} /></div>
      <div className="body">
        <header>
          <h1>{work.title}</h1>
          <p className="lead">{work.lead}</p>
          <dl className="facts">
            {work.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <dl className="metrics">
          {work.metrics.map((metric) => (
            <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>

        <section className="part">
          <h2>배경</h2>
          <div className="prose">
            {work.background.map((text) => <p key={text}>{text}</p>)}
          </div>
        </section>

        <EvidenceFigure evidence={firstEvidence} />

        <section className="part">
          <h2>어려웠던 점</h2>
          <div className="trials">
            {work.trials.map((trial) => (
              <article key={trial.title}>
                <h3>{trial.title}</h3>
                <p>{trial.happened}</p>
                <p className="fix">{trial.changed}</p>
              </article>
            ))}
          </div>
        </section>

        {moreEvidence.map((evidence) => <EvidenceFigure key={evidence.title} evidence={evidence} />)}

        <section className="part">
          <h2>선택과 이유</h2>
          <div className="choices">
            {work.decisions.map((decision) => (
              <article key={decision.chosen}>
                <h3>{decision.chosen}</h3>
                <p>{decision.reason}</p>
                {decision.others && (
                  <dl>
                    <dt className="sr">고르지 않은 방법</dt>
                    {decision.others.map((other) => (
                      <dd key={other.name}><s>{other.name}</s><span>{other.why}</span></dd>
                    ))}
                  </dl>
                )}
              </article>
            ))}
          </div>
        </section>

        {work.results && (
          <section className="part">
            <h2>바뀐 결과</h2>
            <table className="change">
              <thead>
                <tr>
                  <th scope="col"><span className="sr">항목</span></th>
                  {work.results.columns.map((column) => <th key={column} scope="col">{column}</th>)}
                </tr>
              </thead>
              <tbody>
                {work.results.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.before}</td>
                    <td>{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        <section className="part">
          <h2>배운 점과 한계</h2>
          <ul className="prose">
            {work.lessons.map((text) => <li key={text}>{text}</li>)}
          </ul>
        </section>

        <p className="stack">{work.stack}</p>
        <Link className="next" href={`/work/${next.slug}`}>
          <span>다음 작업</span>
          <strong>{next.title}</strong>
        </Link>
      </div>
    </main>
  )
}
