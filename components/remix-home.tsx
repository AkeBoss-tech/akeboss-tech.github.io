import { Motto } from './motto'
import { SiteIcon } from '@/components/site-icon'
import Link from 'next/link'
import { getRelatedWikiPages } from '@/lib/wiki'
import { ContactIcon } from './contact-icon-links'
import { PhotoStack } from './photo-stack'
import { ResponsiveImage } from './responsive-image'

const picks = [
  ['scarlet-sync','Scarlet Sync','Find Rutgers classes that fit your degree, your commute, and each other.','scarlet-sync/generated-schedule.jpg'],
  ['field-microscopy-studio','FIELD Microscopy Studio','Explore microscopy images one layer at a time and annotate what you find.','field-microscopy-studio/cover.jpg'],
  ['curobo-metal','cuRobo Metal','Plan robot arm movements on a Mac using Apple’s GPU.','curobo-metal/franka-motion-plan.gif'],
]

const experiences = [
  {
    title: 'Lykke', role: 'Founding software engineer', href: '/projects/lykke',
    src: '/images/portfolio/lykke/visual-lab-surface.jpg',
    text: 'I build the systems that turn lecture slides, assignments, and notes into study guides students can trace back to the source.',
  },
  {
    title: 'Rutgers ARC Lab', role: 'Research assistant', href: '/projects/tamp-research',
    src: '/images/homepage/arc-lab/setup.png',
    text: 'When two robot arms pass an object, even a small change in timing matters. I study how to spot promising plans before running expensive motion checks.',
  },
  {
    title: 'New York Life', role: 'Software engineering intern · Summer 2026', href: '/experience/new-york-life',
    src: '/images/homepage/2026-05-29/nyl.avif',
    text: 'I prototyped a claims assistant that could pick up a conversation across the web, phone, and text messages.',
  },
]

export function RemixHome() {
  const lessons = getRelatedWikiPages([
    'conflict-free-schedule-generation',
    'dual-arm-tamp-pipeline',
    'rag-pipeline-student-documents',
  ])
  return <div className="container-wide remix-home">
    <section className="intro-remix">
      <div>
        <div className="role-label"><i/>Software &amp; AI Engineer</div>
        <h1>Akash Dubey</h1>
        <p>I love life</p>
        <div className="intro-links">
          <Link href="/contact">Get in touch <span><SiteIcon name="diagonal" /></span></Link>
          <a href="https://github.com/AkeBoss-tech" aria-label="GitHub"><ContactIcon icon="github" /></a>
          <a href="https://www.linkedin.com/in/akash---dubey/" aria-label="LinkedIn"><ContactIcon icon="linkedin" /></a>
          <a href="mailto:akash.dubey@rutgers.edu" aria-label="Email"><ContactIcon icon="email" /></a>
        </div>
      </div>
      <PhotoStack />
      <a className="scroll-cue" href="#work">Selected work <SiteIcon name="arrow" size={16} /></a>
    </section>
    <Motto />
    <section id="work">
      <div className="remix-heading"><h2>Selected work</h2><Link href="/projects">All projects <SiteIcon name="arrow" /></Link></div>
      <div className="remix-picks">
        {picks.map(([slug,name,area,image]) => <Link key={slug} href={`/projects/${slug}`}>
          <div><ResponsiveImage src={`/images/portfolio/${image}`} alt="" sizes="(max-width: 700px) 90vw, 360px" /></div>
          <h3>{name}<span><SiteIcon name="diagonal" /></span></h3><p>{area}</p>
        </Link>)}
      </div>
    </section>
    <section className="home-experience">
      <div className="remix-heading"><h2>Work &amp; research</h2><Link href="/experience">Full timeline <SiteIcon name="arrow" /></Link></div>
      {experiences.map(item => (
        <Link href={item.href} key={item.title}>
          <ResponsiveImage src={item.src} alt="" sizes="(max-width: 740px) 88vw, 225px" />
          <div>
            <h3>{item.title} <span><SiteIcon name="diagonal" /></span></h3>
            <small>{item.role}</small>
            <p>{item.text}</p>
          </div>
        </Link>
      ))}
    </section>
    <section>
      <div className="remix-heading"><h2>Inside the work</h2><Link href="/wiki">All explainers <SiteIcon name="arrow" /></Link></div>
      {lessons.map(({ slug, lesson, domain }) => (
        <Link key={slug} className="note-line" href={`/wiki/${slug}`}>
          {lesson.question}<span>{domain} <SiteIcon name="diagonal" /></span>
        </Link>
      ))}
    </section>
    <section className="home-personal">
      <div className="remix-heading"><h2>Beyond the screen</h2><Link href="/about">About me <SiteIcon name="arrow" /></Link></div>
      <p>I study computer science and mathematics at Rutgers. Some of my favorite problems start on campus, like figuring out <Link href="/projects/rutgers-bus-analysis">when the buses fill up</Link>.</p>
      <div className="home-film">
        <ResponsiveImage src="/images/homepage/2026-05-10/img_6293.png" alt="Clouds reflected in wet sand at the beach" sizes="35vw" />
        <ResponsiveImage src="/images/homepage/2026-05-10/img_1596.png" alt="Blossoms against a dark sky" sizes="25vw" />
        <ResponsiveImage src="/images/homepage/2026-05-10/img_7075.png" alt="A hillside view over San Francisco" sizes="35vw" />
      </div>
    </section>
  </div>
}
