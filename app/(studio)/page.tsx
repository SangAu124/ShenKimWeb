import Link from 'next/link'
import { WorkCover } from '@/components/work-cover'
import { portfolioContent, studioContent } from '@/data/portfolio'

const { header, profileAssets, knowledgeBase } = portfolioContent
const site = profileAssets.contact.website

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: header.brand, alternateName: '김상은 포트폴리오', inLanguage: 'ko' },
    {
      '@type': 'ProfilePage',
      url: `${site}/`,
      isPartOf: { '@id': `${site}/#website` },
      mainEntity: {
        '@type': 'Person',
        '@id': `${site}/#person`,
        name: knowledgeBase.identity.name,
        alternateName: [header.brand, 'Kim Sangeun'],
        jobTitle: '소프트웨어 엔지니어',
        description: studioContent.intro,
        url: `${site}/`,
        sameAs: [studioContent.contact.github],
      },
    },
  ],
}

export default function HomePage() {
  const { headline, intro, works, index, about, career } = studioContent

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="hero">
        <h1>{headline}</h1>
        <p>{intro}</p>
      </section>

      <section id="work" className="grid" aria-label="주요 작업">
        {works.map((work) => (
          <article key={work.slug} className={`${work.theme} ${work.span}`}>
            <Link className="open" href={`/work/${work.slug}`}>
              <span className="cover"><WorkCover slug={work.slug} /></span>
              <span className="cap">
                <strong>{work.title}</strong>
                <span>{work.summary}</span>
                <small>{work.meta}</small>
              </span>
            </Link>
          </article>
        ))}
      </section>

      <section className="index">
        <h2>전체 작업</h2>
        <table>
          <thead className="sr">
            <tr><th>연도</th><th>작업</th><th>분야</th><th>소속</th></tr>
          </thead>
          <tbody>
            {index.map((row) => (
              <tr key={row.title}>
                <td>{row.year}</td>
                <th scope="row">{row.slug ? <Link href={`/work/${row.slug}`}>{row.title}</Link> : row.title}</th>
                <td>{row.field}</td>
                <td>{row.org}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="about" className="about">
        <h2>소개</h2>
        <div>
          {about.map((text) => <p key={text}>{text}</p>)}
          <ul>
            {career.map((item) => (
              <li key={item.org}>
                <strong>{item.org}</strong>
                <span>{item.role}</span>
                <time>{item.period}</time>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
