import Link from 'next/link'
import { WikiSearch } from '@/components/wiki/wiki-search'
import { courseRows } from '@/lib/course-primers'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'Course primers | Wiki',
  description: 'Explore short visual lessons in computing, mathematics, science, economics, education and the humanities.',
  path: '/wiki/courses',
})

export default function Courses() {
  return (
    <div className="container-wide py-10 sm:py-14">
      <section className="wiki-index-hero">
        <Link href="/wiki" className="eyebrow">← Wiki</Link>
        <h1>Course primers</h1>
        <p>One question, a visual walkthrough and a quick check for each course.</p>
      </section>
      <WikiSearch pages={courseRows} coursesOnly />
    </div>
  )
}
