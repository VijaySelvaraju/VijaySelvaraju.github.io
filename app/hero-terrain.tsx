'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

function HalftoneField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let pointer: { x: number; y: number } | null = null
    let frame = 0
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    function draw() {
      if (!canvas || !ctx) return
      const { width, height } = canvas.getBoundingClientRect()
      if (!width || !height) return
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      const pixelWidth = Math.round(width * scale)
      const pixelHeight = Math.round(height * scale)
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth
        canvas.height = pixelHeight
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      ctx.clearRect(0, 0, width, height)

      // A tilted print screen with larger dots along the ridge of the terrain.
      const pitch = 9
      const tilt = 0.42
      for (
        let row = -Math.ceil((width * tilt) / pitch);
        row * pitch < height + pitch;
        row++
      ) {
        for (let x = ((row % 2) * pitch) / 2; x < width + pitch; x += pitch) {
          const y = row * pitch + x * tilt
          if (y < -5 || y > height + 5) continue
          const ridge =
            height *
            (0.1 + (0.8 * x) / width + 0.07 * Math.sin((9 * x) / width))
          const density = Math.max(0, 1 - ((y - ridge) / (height * 0.55)) ** 2)
          const highlight =
            pointer && !reducedMotion.matches
              ? Math.max(
                  0,
                  1 - Math.hypot(x - pointer.x, y - pointer.y) / 46,
                ) ** 2
              : 0
          const radius = 3.1 * density + 2.2 * highlight
          if (radius < 0.35) continue
          ctx.fillStyle = `rgba(65, 65, 72, ${0.38 + highlight * 0.55})`
          ctx.beginPath()
          ctx.arc(x, y, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    function scheduleDraw() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    function move(event: PointerEvent) {
      if (reducedMotion.matches) return
      const bounds = (
        event.currentTarget as HTMLCanvasElement
      ).getBoundingClientRect()
      pointer = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      }
      scheduleDraw()
    }
    function clear() {
      pointer = null
      scheduleDraw()
    }

    const resize = new ResizeObserver(scheduleDraw)
    resize.observe(canvas)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', clear)
    canvas.addEventListener('pointercancel', clear)
    reducedMotion.addEventListener('change', clear)
    return () => {
      resize.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', clear)
      canvas.removeEventListener('pointercancel', clear)
      reducedMotion.removeEventListener('change', clear)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full dark:invert"
    />
  )
}

export function HeroTerrain() {
  const [paused, setPaused] = useState(false)

  return (
    <div
      className="hero-terrain group relative my-7 h-40 sm:my-9 sm:h-48"
      data-paused={paused}
    >
      <HalftoneField />
      <svg
        viewBox="0 0 600 190"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-zinc-800 dark:text-zinc-200"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
        >
          <path
            className="terrain-route"
            pathLength="1"
            vectorEffect="non-scaling-stroke"
            d="M18 15 C65 29 55 80 130 76 S280 46 340 48 S402 60 388 96 S394 127 452 121 S500 140 558 155"
          />
          <path
            className="terrain-route terrain-route-alt"
            pathLength="1"
            vectorEffect="non-scaling-stroke"
            d="M18 15 C52 35 147 26 144 62 S101 126 165 115 S310 73 338 95 S319 145 398 141 S492 137 558 155"
          />
        </g>
      </svg>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[81.58%] left-[93%] size-2.5 -translate-1/2 rotate-[-8deg] rounded-[1px] bg-zinc-800 dark:bg-zinc-200"
      />
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={
          paused ? 'Play terrain animation' : 'Pause terrain animation'
        }
        className="terrain-playback absolute bottom-0 left-0 inline-flex size-8 items-center justify-center rounded text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:opacity-100 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
      >
        {paused ? (
          <Play size={13} aria-hidden="true" />
        ) : (
          <Pause size={13} aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
