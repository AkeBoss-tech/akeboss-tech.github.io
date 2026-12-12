'use client'

import { SiteIcon } from '@/components/site-icon'
import Link from 'next/link'
import { useFilter } from '../use-filter'
import { useMemo } from 'react'

import type { WikiPage } from '@/lib/wiki'

type WikiSearchItem = Pick<WikiPage, 'slug' | 'title' | 'subtitle' | 'domain' | 'tags'> & { kind?: string, difficulty?: WikiPage["difficulty"] }

export function WikiSearch({ pages, coursesOnly = false }: { pages: WikiSearchItem[], coursesOnly?: boolean }) {
  const kinds = ['All', ...new Set(pages.map(page => page.kind ?? 'Project'))]
  const domains = ['All', ...new Set(pages.map(page => page.domain))]
  const [kind, setKind] = useFilter<string>('collection', 'All', kinds)
  const [query, setQuery] = useFilter<string>('q', '')
  const [domain, setDomain] = useFilter<string>('topic', 'All', domains)

  const filteredPages = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return pages.filter((page) => {
      const matchesDomain = domain === 'All' || page.domain === domain
      if (kind !== 'All' && (page.kind ?? 'Project') !== kind) return false
      if (!matchesDomain) return false
      if (!normalizedQuery) return true
      const haystack = `${page.title} ${page.subtitle} ${page.domain} ${page.difficulty ?? ""} ${page.tags.join(' ')}`.toLowerCase()
      return normalizedQuery.split(/\s+/).every(term => haystack.includes(term))
    })
  }, [kind, domain, pages, query])

  return (
    <section className="wiki-search-panel" aria-label="Search wiki explainers">
      <div className="course-filters" role="group" aria-label="Filter by collection">
        {kinds.map(item => (
          <button key={item} aria-pressed={kind === item} onClick={() => setKind(item)}>
            {item === 'Project' ? 'Projects' : item === 'Course' ? 'Courses' : item}
          </button>
        ))}
      </div>
      <label className="wiki-search-box">
        <SiteIcon name="search" size={20} />
        <span className="sr-only">Search explainers</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by topic or course code…"
        />
      </label>
      <label className="domain-select">
        <span className="sr-only">Filter by topic</span>
        <select value={domain} onChange={event => setDomain(event.target.value)}>
          {domains.map(item => <option key={item} value={item}>{item === 'All' ? 'All topics' : item}</option>)}
        </select>
      </label>
      <p className="wiki-search-count" aria-live="polite">{filteredPages.length} of {pages.length} {coursesOnly ? "primers" : "explainers"}</p>
      {filteredPages.length === 0 && <button className="clear-search" onClick={() => {setKind('All'); setDomain('All'); setQuery('')}}>Clear search and filters</button>}
      <div className="lesson-index">
        {filteredPages.map(page => (
          <Link key={page.slug} href={`/wiki/${page.slug}`}>
            <span>{page.domain}{page.kind && (!coursesOnly || page.kind !== 'Course') && <small>{page.kind}</small>}</span>
            <div><h2>{page.subtitle}</h2><p>{page.title}</p></div>
            <span aria-hidden="true"><SiteIcon name="diagonal" /></span>
          </Link>
        ))}
      </div>
    </section>
  )
}
