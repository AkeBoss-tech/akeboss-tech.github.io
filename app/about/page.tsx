import { SiteIcon } from '@/components/site-icon'
import { LlmMarkdown } from '@/components/llm-markdown'
import { ResponsiveImage } from '@/components/responsive-image'
import Link from 'next/link'
import { buildAboutLlmMarkdown } from '@/lib/llm'
import { buildPageMetadata, siteName, siteUrl } from '@/lib/seo'

export const metadata = buildPageMetadata({
  title: 'About Akash Dubey',
  description:
    'About Akash Dubey: builder, researcher, and operator working across software engineering, AI, product, and quantitative research.',
  path: '/about',
  image: '/about/opengraph-image',
})

export default function AboutPage() {
  const llmMarkdown = buildAboutLlmMarkdown()
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteName,
    url: `${siteUrl}/about`,
    image: `${siteUrl}/images/face.jpg`,
    jobTitle: 'Software engineer and researcher',
    sameAs: ['https://github.com/AkeBoss-tech', 'https://www.linkedin.com/in/akash---dubey/'],
  }

  return (
    <div className="container-wide py-10 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <LlmMarkdown content={llmMarkdown} />
      <section className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="panel-soft overflow-hidden rounded-[32px]">
          <ResponsiveImage
            src="/images/face.jpg"
            alt="Akash Dubey"
            className="h-full w-full object-cover"
            sizes="(max-width: 1024px) 92vw, 32rem"
            loading="eager"
          />
        </div>

        <div>
          <p className="eyebrow">About</p>
          <h1 className="mt-4 text-5xl text-text sm:text-7xl">Hi, I&apos;m Akash.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-text-muted">
            I study CS and Math at Rutgers. I like turning messy systems into tools people actually use.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/story" className="rounded-full border border-text/12 bg-text/[0.04] px-5 py-3 text-sm text-text-muted hover:border-text/25 hover:text-text">
              Read the timeline
            </Link>
            <Link href="/projects" className="rounded-full border border-text/12 bg-text/[0.04] px-5 py-3 text-sm text-text-muted hover:border-text/25 hover:text-text">
              Browse projects
            </Link>
          </div>
        </div>
      </section>
      <section className="photo-notes">
        <h2>From the field</h2>
        <div>
          {[
            ['/writing/robotics-development', '/images/posts/frc24/comp/image5.jpg', 'Programming with Team 1257'],
            ['/projects/tamp-research', '/images/homepage/arc-lab/setup.png', 'Planning for two robot arms'],
            ['/experience/new-york-life', '/images/homepage/2026-05-29/nyl.avif', 'Applied AI at New York Life'],
          ].map(([href, src, title]) => (
            <Link key={href} href={href}>
              <ResponsiveImage src={src} alt="" sizes="(max-width: 740px) 88vw, 360px" />
              {title} <SiteIcon name="diagonal" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
