'use client'

import { useEffect, useState } from 'react'

interface Star {
  id: number
  left: string
  top: string
  size: number
  duration: string
  delay: string
}

export default function BackgroundPage() {
  const [stars, setStars] = useState<Star[]>([])

  useEffect(() => {
    let seed = 42
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296
      return seed / 4294967296
    }
    const generated: Star[] = Array.from({ length: 160 }, (_, i) => ({
      id: i,
      left: `${rand() * 100}%`,
      top: `${rand() * 100}%`,
      size: 1.5 + rand() * 2.5,
      duration: `${2 + rand() * 3.5}s`,
      delay: `${rand() * 3}s`,
    }))
    setStars(generated)
  }, [])

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        overflow: 'hidden',
        background: 'linear-gradient(to bottom, #0d1117 0%, #161b22 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#ffffff',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <style>{`
        @keyframes bg-twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        @keyframes bg-rotate-light {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .bg-content-wrapper {
          position: relative;
          z-index: 1;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 20px;
        }
        @media screen and (min-width: 1024px) {
          .bg-content-wrapper {
            transform: scale(1.5);
          }
        }
        .bg-ring-wrap {
          position: relative;
          display: inline-block;
          border-radius: 50%;
          width: 200px;
          height: 200px;
          z-index: 1;
        }
        .bg-ring-wrap::before {
          content: '';
          position: absolute;
          top: -5px;
          left: -5px;
          width: 210px;
          height: 210px;
          border-radius: 50%;
          background: conic-gradient(
            from 0deg,
            rgba(255, 255, 255, 0.1),
            white,
            rgba(255, 255, 255, 0.1)
          );
          animation: bg-rotate-light 20s linear infinite;
          z-index: -1;
        }
        .bg-social-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          margin-top: 8px;
        }
        .bg-social-row a {
          color: #ffffff;
          opacity: 0.9;
          transition: opacity 0.2s ease, transform 0.2s ease;
          display: inline-flex;
        }
        .bg-social-row a:hover {
          opacity: 1;
          transform: translateY(-1px);
        }
      `}</style>

      {/* Twinkling starfield */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        {stars.map((s) => (
          <div
            key={s.id}
            style={{
              position: 'absolute',
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              background: '#ffffff',
              borderRadius: '50%',
              animation: `bg-twinkle ${s.duration} ${s.delay} infinite ease-in-out`,
            }}
          />
        ))}
      </div>

      <div className="bg-content-wrapper">
        <div className="bg-ring-wrap">
          <img
            src="/images/face.jpg"
            alt="Akash Dubey"
            style={{
              borderRadius: '50%',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        <p
          style={{
            fontSize: '45px',
            fontWeight: 'bold',
            color: '#ffffff',
            marginTop: '12px',
            marginBottom: '6px',
            lineHeight: 1.15,
          }}
        >
          Akash Dubey
        </p>

        <div className="bg-social-row">
          <a href="https://akashdubey.me" aria-label="Website">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.93 9h-3.17a15.6 15.6 0 00-1.38-5.01A8.03 8.03 0 0118.93 11zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14a8.1 8.1 0 010-4h3.38a16.5 16.5 0 00-.14 2c0 .68.05 1.35.14 2H4.26zm.81 2h3.17a15.6 15.6 0 001.38 5.01A8.03 8.03 0 015.07 16zm3.17-8H5.07a8.03 8.03 0 014.55-5.01A15.6 15.6 0 008.24 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66a14.7 14.7 0 01-.16-2c0-.68.06-1.35.16-2h4.68c.1.65.16 1.32.16 2s-.06 1.35-.16 2zm.04 5.01A15.6 15.6 0 0015.76 16h3.17a8.03 8.03 0 01-4.55 5.01zM16.36 14c.09-.65.14-1.32.14-2s-.05-1.35-.14-2h3.38a8.1 8.1 0 010 4h-3.38z" />
            </svg>
          </a>
          <a href="mailto:akashdub06@gmail.com" aria-label="Email">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/akash-dubey-06" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
          <a href="https://github.com/AkeBoss-tech" target="_blank" rel="noreferrer" aria-label="GitHub">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 015.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
            </svg>
          </a>
          <a href="https://www.youtube.com/@akashdubey7056" target="_blank" rel="noreferrer" aria-label="YouTube">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  )
}
