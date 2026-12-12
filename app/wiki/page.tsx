import Link from 'next/link'
import { courseRows } from '@/lib/course-primers'
import { RevealTitle } from '@/components/reveal-title'
import { WikiSearch } from '@/components/wiki/wiki-search'
import { getWikiPages } from '@/lib/wiki'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Wiki Explainers by Akash Dubey',
  description: 'Interactive explainers for concepts from Akash Dubey’s courses and projects across AI, robotics, data, biology, math, and systems.',
  path: '/wiki',
  image: '/opengraph-image',
})

export default function WikiIndexPage() {
  const pages = getWikiPages()

  return (
    <div className="container-wide py-10 sm:py-14">
      <section className="wiki-index-hero">
        <p className="eyebrow">Wiki · {pages.length} project explainers</p>
        <RevealTitle text="Learning notebook" />
        <p>Questions from my projects and classes, explained with examples you can try.</p>
        <Link href="/wiki/courses" className="course-link">
          Browse all {courseRows.length} course primers <span aria-hidden="true">→</span>
        </Link>
      </section>

      <WikiSearch pages={[...pages.map(({slug, title, domain, difficulty, tags, lesson}) => ({
        slug, title, domain, difficulty, tags, subtitle: lesson.question,
      })), ...courseRows]} />
    </div>
  )
}
