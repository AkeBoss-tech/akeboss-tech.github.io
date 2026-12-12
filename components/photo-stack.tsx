'use client'

import { SiteIcon } from '@/components/site-icon'
import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { ResponsiveImage } from './responsive-image'

const photos = [
  ['/images/homepage/2026-05-29/better-akash-enhanced.png', 'Akash Dubey', '#25c6bb'],
  ['/images/homepage/2026-05-10/img_2461.png', 'Rutgers campus', '#76bb62'],
  ['/images/homepage/2026-05-10/img_7197.png', 'Golden Gate Bridge', '#4cb9ff'],
  ['/images/homepage/2026-05-10/img_2465.png', 'Campus at dusk', '#f99351'],
  ['/images/homepage/2026-05-10/img_7175.png', 'NVIDIA campus', '#96c950'],
  ['/images/homepage/2026-05-10/img_7203.png', 'Sunlight over the coast', '#fcca73'],
]

export function PhotoStack() {
  const [current, setCurrent] = useState(0)
  const deck = useRef<HTMLButtonElement>(null)
  const start = useRef<number | null>(null)
  const dragged = useRef(false)
  const turning = useRef(false)

  async function move(step: number) {
    const front = deck.current?.querySelector<HTMLElement>('[data-depth="0"]')
    if (!front || turning.current) return
    turning.current = true
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const flight = front.animate([
        { transform: getComputedStyle(front).transform, opacity: 1 },
        { transform: `translate(${-step * 90}%, -12%) rotate(${-step * 19}deg)`, opacity: 0 },
      ], { duration: 245, easing: 'ease-out', fill: 'forwards' })
      await flight.finished.catch(() => {})
      flight.cancel()
    }
    setCurrent(i => (i + step + photos.length) % photos.length)
    turning.current = false
  }

  function drag(event: PointerEvent<HTMLButtonElement>) {
    if (start.current === null) return
    const dx = event.clientX - start.current
    if (Math.abs(dx) > 6) dragged.current = true
    event.currentTarget.style.setProperty('--offset', `${dx}px`)
    event.currentTarget.style.setProperty('--tilt', `${dx / 15}deg`)
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    if (start.current === null) return
    const dx = event.clientX - start.current
    start.current = null
    if (event.type === 'pointerup' && Math.abs(dx) > 36) void move(dx < 0 ? 1 : -1)
    event.currentTarget.style.removeProperty('--offset')
    event.currentTarget.style.removeProperty('--tilt')
    event.currentTarget.removeAttribute('data-dragging')
  }

  return (
    <div className="snapshots" aria-label="Personal photos" role="group">
      <div className="photo-light" style={{ backgroundColor: photos[current][2] }} />
      <button
        className="photo-stack" ref={deck} aria-label="Show next photo" title="Drag or tap to flip"
        onClick={event => { if (!dragged.current || event.detail === 0) void move(1) }}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0 || turning.current) return
          start.current = event.clientX
          dragged.current = false
          event.currentTarget.setPointerCapture(event.pointerId)
          event.currentTarget.dataset.dragging = 'true'
        }}
        onPointerMove={drag} onPointerUp={release} onPointerCancel={release}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            void move(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
      >
        {[2,1,0].map(depth => {
          const [src,caption] = photos[(current+depth)%photos.length]
          return <span key={src} data-depth={depth} aria-hidden={depth !== 0}>
            <ResponsiveImage src={src} alt={caption} sizes="(max-width: 740px) 52vw, 330px" loading="eager" />
          </span>
        })}
        <svg className="photo-rays" viewBox="0 0 70 68" aria-hidden="true">
          <path d="M9 32 Q11 18 17 4 M28 41 Q42 23 55 18 M39 58 Q50 53 65 55" />
        </svg>
      </button>
      <div className="photo-controls">
        <button onClick={()=>move(-1)} aria-label="Previous photo"><SiteIcon name="back" /></button>
        <span aria-live="polite">
          {current === 0 ? 'Drag or tap' : photos[current][1]}
          <span className="sr-only"> {current+1} of {photos.length}</span>
        </span>
        <button onClick={()=>move(1)} aria-label="Next photo"><SiteIcon name="arrow" /></button>
      </div>
    </div>
  )
}
