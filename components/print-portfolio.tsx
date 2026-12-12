import Link from 'next/link'
import { ContactIcon } from './contact-icon-links'
import { getPosts } from '@/lib/content'
import s from './print-portfolio.module.css'

const selected = [
  ['scarlet-sync', 'Scarlet Sync', 'Course search and degree planning for Rutgers students.'],
  ['lykke', 'Lykke', 'An AI study companion built around your course materials.'],
  ['tamp-research', 'Dual-arm robotics', 'Teaching robots to spot promising motion plans earlier.'],
]

function Arrow({ straight = false }: { straight?: boolean }) {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{transform: straight ? undefined : 'rotate(-45deg)'}}>
    <path d="M3 12h17m-7-7 7 7-7 7"/>
  </svg>
}

export function PrintPortfolio() {
  return (
    <div className={s.page} id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <main id="main">
        <div className={s.scene}>
          <header className={s.wrap}>
            <Link href="/" className={s.mark} aria-label="Akash Dubey home">AD<span>.</span></Link>
            <nav aria-label="Main">
              <Link aria-current="page" href="/">Home</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/writing">Writing</Link>
              <Link href="/about">About</Link>
            </nav>
            <Link href="/resume" className={s.resume}>Resume <Arrow /></Link>
          </header>
          <section className={s.wrap}>
            <div className={s.role}>
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
                {Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i*22.5} 12 12)`} stroke="currentColor" strokeWidth="2" d="M12 0v24"/>)}
              </svg>
              Software &amp; AI Engineer
            </div>
            <h1>Akash Dubey<span>.</span></h1>
            <p>I build AI tools for students and research how robots plan. I study computer science and mathematics at Rutgers University.</p>
            <div className={s.actions}>
              <Link href="/contact">Get in touch <Arrow /></Link>
              <a href="https://github.com/AkeBoss-tech" aria-label="GitHub"><ContactIcon icon="github" /></a>
              <a href="https://www.linkedin.com/in/akash---dubey/" aria-label="LinkedIn"><ContactIcon icon="linkedin" /></a>
              <a href="mailto:akash.dubey@rutgers.edu" aria-label="Email"><ContactIcon icon="email" /></a>
            </div>
          </section>
        </div>
        <section className={s.wrap} id="work">
          <div className={s.heading}>
            <h2>Selected work</h2>
            <Link href="/projects">All projects <Arrow straight /></Link>
          </div>
          <div className={s.grid}>
            {selected.map(([slug, name, description], i) => (
              <Link key={slug} href={`/projects/${slug}`}>
                <div className={s.cover}><div style={{backgroundPosition: `center ${i*50}%`}} /></div>
                <h3>{name} <Arrow /></h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className={s.wrap}>
          <div className={s.heading}>
            <h2>Writing</h2>
            <Link href="/writing">All writing <Arrow straight /></Link>
          </div>
          {getPosts().slice(0,3).map(post => (
            <Link className={s.article} key={post.slug} href={`/writing/${post.slug}`}>
              {post.title} <Arrow />
            </Link>
          ))}
        </section>
      </main>
      <footer className={s.wrap}>
        <Link href="#top" className={s.mark}>AD<span>.</span></Link>
        <Link href="/interactive">Interactive portfolio <Arrow /></Link>
        <Link href="/contact">Contact <Arrow /></Link>
      </footer>
    </div>
  )
}
