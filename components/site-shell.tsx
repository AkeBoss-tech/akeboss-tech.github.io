'use client'

import { useEffect, useRef, useState, ViewTransition } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import posthog from 'posthog-js'

import { ContactIconLinks } from '@/components/contact-icon-links'
import { GradientDescentBackground } from '@/components/gradient-descent-background'
import { Spotlight } from '@/components/spotlight'
import { QuickSearch } from './quick-search'
import { Monogram, SiteIcon } from './site-icon'

const nav = [
  { href: '/projects', icon: 'projects', label: 'Projects' },
  { href: '/experience', icon: 'experience', label: 'Experience' },
  { href: '/wiki', icon: 'wiki', label: 'Wiki' },
  { href: '/writing', icon: 'writing', label: 'Writing' },
  { href: '/about', icon: 'about', label: 'About' },
  { href: '/contact', icon: 'contact', label: 'Contact' },
] as const

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`)

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const menuButton = useRef<HTMLButtonElement>(null)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('home-clean-body', pathname === '/interactive')
    setMobileNavOpen(false)
    return () => {
      document.body.classList.remove('home-clean-body')
    }
  }, [pathname])

  if (pathname === '/print') return <>{children}</>

  const captureNavigation = (destination: string, placement: 'brand' | 'desktop_nav' | 'mobile_nav' | 'footer') => {
    posthog.capture('site_navigation_selected', { destination, placement })
  }

  return (
    <div data-route={pathname.split("/")[1] || "home"} className={`relative min-h-screen text-text ${pathname === '/interactive' ? 'home-clean-shell bg-bg' : 'remix bg-bg'}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      {pathname !== '/interactive' && pathname !== '/background' ? (
        <div className="remix-field" aria-hidden="true">
          <GradientDescentBackground className="home-top-gradient" />
        </div>
      ) : null}
      <header className="site-header" onKeyDown={event => {
        if (event.key === 'Escape' && mobileNavOpen) {
          setMobileNavOpen(false)
          menuButton.current?.focus()
        }
      }} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMobileNavOpen(false)
      }}>
        <div className="site-bar">
          <Link href="/" aria-label="Akash Dubey home" onClick={() => {
            captureNavigation('home', 'brand')
            setMobileNavOpen(false)
          }}>
            <Monogram />
          </Link>
          <button ref={menuButton} type="button" className="site-menu"
            aria-expanded={mobileNavOpen} aria-controls="site-nav"
            aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => {
              setMobileNavOpen(!mobileNavOpen)
              posthog.capture('mobile_navigation_toggled', { state: mobileNavOpen ? 'closed' : 'opened' })
            }}>
            <SiteIcon name={mobileNavOpen ? 'close' : 'menu'} size={23} />
          </button>
          <nav id="site-nav" aria-label="Main" data-open={mobileNavOpen}>
            {nav.map(item => (
              <Link key={item.href} href={item.href}
                aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                onClick={() => {
                  captureNavigation(item.icon, mobileNavOpen ? 'mobile_nav' : 'desktop_nav')
                  setMobileNavOpen(false)
                }}>
                <SiteIcon name={item.icon} size={20} />
                {item.label}
              </Link>
            ))}
          </nav>
          <QuickSearch />
          <Link href="/resume" className="site-resume"
            aria-current={isActive(pathname, '/resume') ? 'page' : undefined}
            onClick={() => {
              captureNavigation('resume', window.innerWidth < 740 ? 'mobile_nav' : 'desktop_nav')
              setMobileNavOpen(false)
            }}>
            <SiteIcon name="resume" size={16} /> Resume
          </Link>
        </div>
      </header>

      <main id="main" className={`relative z-10 ${pathname === '/interactive' ? 'pt-0' : 'pt-16'}`}>
        <ViewTransition default="page-swap">{children}</ViewTransition>
      </main>
      <Spotlight />

      {pathname !== '/interactive' ? (
        <footer className="container-wide remix-footer">
          <div>
            <Link href="/" aria-label="Akash Dubey home"><Monogram /></Link>
            <ContactIconLinks />
          </div>
          <nav aria-label="More pages">
            {['projects','experience','writing','about','contact','resume','cv','sites','wiki','story'].map(path =>
              <Link href={`/${path}`} key={path} onClick={() => captureNavigation(path, 'footer')}>{path === 'cv' ? 'CV' : path}</Link>)}
          </nav>
        </footer>
      ) : null}
    </div>
  )
}
