import { SiteIcon } from '@/components/site-icon'
import Link from 'next/link'

import { Markdown } from '@/components/markdown'
import { KnowledgeCheck } from './knowledge-check'
import { LessonLab } from './lesson-lab'
import { WikiInteractive } from '@/components/wiki/wiki-interactive'

import type { WikiPage } from '@/lib/wiki'

function WikiTableView({ table }: { table: { columns: string[]; rows: string[][] } }) {
  return (
    <div className="wiki-table-wrap" tabIndex={0} role="region" aria-label={table.columns.join(", ")}>
      <table>
        <caption className="sr-only">Reference table for this concept</caption>
        <thead>
          <tr>{table.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join('|')}>{row.map((cell, index) => <td key={index} data-column={table.columns[index]}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function WikiPageRenderer({ page, related, next }: { page: WikiPage; related: WikiPage[]; next?: WikiPage }) {
  const sectionLinks = [
    { id: 'checkpoint', label: 'Test your intuition' },
    { id: 'visual-model', label: 'Interactive model' },
    ...page.sections.map((section, index) => ({ id: `section-${index + 1}`, label: section.heading })),
    { id: 'common-pitfalls', label: 'Common pitfalls' },
  ]

  return (
    <article className="wiki-article">
      <div className="wiki-progress" aria-hidden="true" />
      <header className="wiki-header">
        <Link href="/wiki" className="wiki-back"><SiteIcon name="back" /> Wiki</Link>
        <div className="wiki-kicker">
          <span>{page.title}</span>
          <span>{page.difficulty}</span>
        </div>
        <h1>{page.lesson.question}</h1>
        <p className="wiki-lede">{page.lesson.idea}</p>
      </header>

      <div className="wiki-layout">
        <nav className="wiki-toc" aria-label="On this page">
          <strong>On this page</strong>
          <ol>
            {sectionLinks.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}
          </ol>
        </nav>

        <div className="wiki-body">
          <KnowledgeCheck key={page.slug} lesson={page.lesson} />
          <section id="visual-model" className="lesson-model" aria-label="Interactive model">
            {page.lesson.demo ? <WikiInteractive type={page.artifact.type} /> : <LessonLab key={page.slug} slug={page.slug} />}
          </section>

          {page.contentBlocks?.some(block => block.type === 'latex' || block.type === 'markdown') ? (
            <section className="wiki-section wiki-freeform">
              {page.contentBlocks.filter(block => block.type === 'latex' || block.type === 'markdown').map((block, index) => (
                'content' in block && <Markdown key={index} content={block.content} className="wiki-freeform-markdown" />
              ))}
            </section>
          ) : null}

          {page.sections.map((section, index) => (
            <section key={section.heading} className="wiki-section reveal" id={`section-${index + 1}`}>
              <h2>{section.heading.replace(/^Worked Example: /, 'Worked example · ')}</h2>
              {section.body.map((paragraph) => /[$`]/.test(paragraph) ? <Markdown key={paragraph} content={paragraph} /> : <p key={paragraph}>{paragraph}</p>)}
              {section.callout ? <blockquote>{section.callout}</blockquote> : null}
              {section.table ? <WikiTableView table={section.table} /> : null}
            </section>
          ))}

          <section className="wiki-section wiki-pitfalls" id="common-pitfalls">
            <h2>Common pitfalls</h2>
            <ul className="wiki-list">
              {page.pitfalls.map((pitfall) => <li key={pitfall}>{pitfall}</li>)}
            </ul>
          </section>

          <section className="wiki-source-box">
            <div>
              <p className="eyebrow">Where this shows up</p>
              <Markdown content={page.summary} />
              {page.sourceStatus ? (
                <p className="wiki-source-status"><strong>{page.sourceStatus.label}:</strong> {page.sourceStatus.note}</p>
              ) : null}
            </div>
            <div className="wiki-source-links">
              {page.sourceLinks.map((source) => (
                <Link key={source.href} href={source.href}>{source.label} <SiteIcon name="arrow" /></Link>
              ))}
            </div>
          </section>

          <section className="wiki-section">
            <h2>Further reading</h2>
            <div className="wiki-source-grid">
              {page.externalSources.map((source) => (
                <a key={source.href} href={source.href} target="_blank" rel="noreferrer">{source.label} <SiteIcon name="external" /></a>
              ))}
            </div>
            {page.sourceFiles.length ? (
              <details className="wiki-provenance">
                <summary>Repository sources ({page.sourceFiles.length})</summary>
                <ul>
                  {page.sourceFiles.map((sourceFile) => (
                    <li key={sourceFile}>
                      <a href={`https://github.com/AkeBoss-tech/akeboss-tech.github.io/blob/master/${sourceFile}`} target="_blank" rel="noreferrer">
                        <code>{sourceFile}</code>
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </section>

          {next && !related.length ? (
            <Link href={`/wiki/${next.slug}`} className="wiki-next reveal" data-spotlight>
              <span className="wiki-next-label">Next explainer <SiteIcon name="arrow" /></span>
              <strong>{next.title}</strong>
              <em>{next.subtitle}</em>
            </Link>
          ) : null}

          {related.length > 0 ? (
            <section className="wiki-section">
              <h2>Related</h2>
              <div className="wiki-related-grid">
                {related.map((item) => (
                  <Link key={item.slug} href={`/wiki/${item.slug}`} data-spotlight>
                    <span>{item.domain}</span>
                    <strong>{item.lesson.question}</strong>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </article>
  )
}
