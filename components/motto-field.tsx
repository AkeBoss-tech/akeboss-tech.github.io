'use client'

import { useEffect, useRef } from 'react'

// Draw the terrain once per size. The arrows follow the downhill slope.
export function MottoField() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    function draw() {
      if (!canvas || !ctx) return
      const { clientWidth: width, clientHeight: height } = canvas
      const scale = Math.min(devicePixelRatio, 2)
      canvas.width = width * scale
      canvas.height = height * scale
      ctx.scale(scale, scale)
      const cell = width < 600 ? 16 : 22
      const elevation = (x: number, y: number) =>
        Math.sin(x / 132 + y / 125) * Math.cos(y / 103) + .55 * Math.cos(x / 85 - y / 143)
      const project = (x: number, y: number): [number, number] =>
        [x + 23 * Math.sin(y / 90), y - 49 * elevation(x, y)]
      for (let x = -cell * 3; x < width + 45; x += cell) {
        for (let y = -cell * 4; y < height + 90; y += cell) {
          const h = elevation(x, y)
          const hue = 184 + h * 57
          const [px, py] = project(x, y)
          ctx.beginPath()
          ctx.moveTo(...project(x + cell, y))
          ctx.lineTo(px, py)
          ctx.lineTo(...project(x, y + cell))
          ctx.lineTo(...project(x + cell, y))
          ctx.strokeStyle = `hsla(${hue},65%,78%,.18)`
          ctx.lineWidth = .8
          ctx.stroke()
          if (x % (cell * 3) || y % (cell * 3)) continue
          ctx.save()
          ctx.translate(px, py)
          ctx.rotate(Math.atan2(h - elevation(x, y + 1), h - elevation(x + 1, y)))
          ctx.fillStyle = `hsl(${hue},80%,73%)`
          ctx.beginPath()
          ctx.moveTo(-11, -.55)
          ctx.lineTo(4, -.55)
          ctx.lineTo(4, -2)
          ctx.lineTo(11, 0)
          ctx.lineTo(4, 2)
          ctx.lineTo(4, .55)
          ctx.lineTo(-11, .55)
          ctx.fill()
          ctx.restore()
        }
      }
    }
    const observer = new ResizeObserver(draw)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [])
  return <canvas ref={ref} aria-hidden="true" />
}
