import { CourseLab } from '@/components/wiki/course-lab'
import { getProject } from '@/lib/content'
import { courseConnections } from '@/lib/course-connections'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Walkthrough } from '@/components/wiki/walkthrough'
import { primers, sources } from '@/lib/course-primers'
import { buildPageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return primers.map(({ slug }) => ({ slug }))
}

async function findLesson({ params }: Props) {
  const { slug } = await params
  return primers.find(item => item.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const page = await findLesson(props)
  return buildPageMetadata({
    title: page.title + ' | Course primers',
    description: page.question,
    path: '/wiki/courses/' + page.slug,
    type: 'article',
  })
}

export default async function Primer(props: Props) {
  const page = await findLesson(props)
  const connection = courseConnections[page.code]
  const project = connection && getProject(connection[0])
  const next = primers[(primers.indexOf(page) + 1) % primers.length]
  return (
    <article className="primer container-wide">
      <nav aria-label="Breadcrumb"><Link href="/wiki">Wiki</Link> / <Link href="/wiki/courses">Course primers</Link></nav>
      <p className="eyebrow">{page.code} · {page.title}</p>
      <h1>{page.question}</h1>
      <p>{page.idea}</p>
      <Walkthrough key={page.slug} steps={page.steps} code={page.code} />
      <CourseLab key={page.code} code={page.code} />
      <section>
        <h2>Check your understanding</h2>
        <p>{page.check}</p>
        <details key={page.slug + "-check"}><summary>Show reasoning</summary><p>{page.answer}</p></details>
        <details key={page.slug + "-context"}>
          <summary>How this connects to the course</summary>
          <p>{page.outlook}</p>
        </details>
      </section>
      {project && <aside className="course-application">
        <Link href={'/projects/' + project.slug}>{project.title} →</Link>
        <p>{connection[1]}</p>
      </aside>}
      <footer>
        <small>{sources[page.source]}</small>
        <Link href={'/wiki/courses/' + next.slug}>Next · {next.title} →</Link>
      </footer>
    </article>
  )
}
