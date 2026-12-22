'use client'

import { useEffect, useRef } from 'react'

// 규정을 나눈 2,906조각. [조각 수, 줄 길이]로 문서 종류를 구분한다
const KINDS: [number, number][] = [
  [1291, 0.34], [689, 0.8], [309, 0.2], [115, 1], [134, 0.5], [215, 0.66], [118, 0.42], [35, 0.9],
]
const PARTS = KINDS.flatMap(([count, length]) => Array<number>(count).fill(length))
const HITS = [418, 1377, 1702, 1995, 2561]

export function PagesCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let pointer: { x: number; y: number } | null = null
    let frame = 0

    const draw = () => {
      frame = 0
      const { width: w, height: h } = canvas.getBoundingClientRect()
      if (!w) return
      const dpr = Math.min(devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.scale(dpr, dpr)

      const css = getComputedStyle(canvas)
      const small = w < 640
      const cols = small ? 91 : 207
      const rows = Math.ceil(PARTS.length / cols)
      const pad = small ? 20 : 48
      const foot = small ? 48 : 84
      const cw = (w - pad * 2) / cols
      const rh = (h - pad - foot) / rows
      const place = (i: number) => ({
        x: pad + ((i % cols) + 0.5) * cw,
        base: pad + (Math.floor(i / cols) + 0.9) * rh,
      })

      ctx.fillStyle = css.getPropertyValue('--line')
      const lineWidth = Math.max(0.8, cw * 0.2)
      PARTS.forEach((part, i) => {
        if (HITS.includes(i)) return
        const { x, base } = place(i)
        const near = pointer ? Math.max(0, 1 - Math.hypot(x - pointer.x, base - pointer.y) / 140) : 0
        const length = rh * 0.8 * Math.min(1, part + near * 0.5)
        ctx.globalAlpha = 0.6 + near * 0.4
        ctx.fillRect(x - lineWidth / 2, base - length, lineWidth, length)
      })

      ctx.fillStyle = css.getPropertyValue('--hit')
      ctx.globalAlpha = 1
      const hitWidth = small ? 4 : 8
      HITS.forEach((i) => {
        const { x, base } = place(i)
        ctx.fillRect(x - hitWidth / 2, base - rh * 1.3, hitWidth, rh * 1.3)
      })
    }
    const redraw = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      redraw()
    }
    const leave = () => {
      pointer = null
      redraw()
    }

    const observer = new ResizeObserver(redraw)
    observer.observe(canvas)
    if (matchMedia('(hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      canvas.addEventListener('pointermove', move)
      canvas.addEventListener('pointerleave', leave)
    }

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="규정을 나눈 2,906조각을 세로선으로 그리고, 답의 근거로 찾은 다섯 조각을 표시한 그림"
    />
  )
}
