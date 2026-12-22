'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { PersonaChatSection } from '@/components/persona-chat-section'
import { portfolioContent } from '@/data/portfolio'
import { COMMAND_GUIDE } from '@/lib/terminal-commands'

// Three.js는 play를 실행할 때만 내려받는다
const WorldRoomCanvas = dynamic(
  () => import('@/components/world-room-canvas').then((mod) => mod.WorldRoomCanvas),
  { ssr: false },
)

type WorldState = 'closed' | 'entering' | 'open' | 'leaving'

// 3D 모니터에 붙일 화면. 터미널 패널과 같은 색과 글꼴로 그린다
function buildMonitorCanvas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = 1280
  canvas.height = 700
  const ctx = canvas.getContext('2d')!
  const css = getComputedStyle(document.querySelector('.term')!)
  const color = (name: string) => css.getPropertyValue(name).trim()
  const sans = color('--font')
  const mono = color('--mono')

  ctx.fillStyle = color('--bg')
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  ctx.fillStyle = color('--fg')
  ctx.font = `500 26px ${sans}`
  ctx.fillText(portfolioContent.persona.emptyState, 72, 100)

  COMMAND_GUIDE.filter((row) => !row.run.includes('<')).forEach((row, i) => {
    const y = 168 + i * 48
    ctx.fillStyle = color('--fg')
    ctx.font = `500 22px ${mono}`
    ctx.fillText(row.run, 72, y)
    ctx.fillStyle = color('--line')
    ctx.font = `400 22px ${sans}`
    ctx.fillText(row.note, 300, y)
  })

  ctx.font = `500 26px ${mono}`
  ctx.fillStyle = color('--hit')
  ctx.fillText('❯', 72, 628)
  ctx.fillStyle = color('--fg')
  ctx.fillText('play', 112, 628)

  return canvas
}

export function HomeWorldDemo() {
  const [world, setWorld] = useState<WorldState>('closed')
  const [debugMode, setDebugMode] = useState(false)
  const [captureCanvas, setCaptureCanvas] = useState<HTMLCanvasElement | null>(null)
  const exitButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('debug') === '1') setDebugMode(true)
    if (params.get('world') === '1') {
      setCaptureCanvas(buildMonitorCanvas())
      setWorld('open')
    }
  }, [])

  useEffect(() => {
    if (world !== 'open') return
    exitButtonRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') leave()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [world])

  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function enter() {
    setCaptureCanvas(buildMonitorCanvas())
    setWorld(reducedMotion() ? 'open' : 'entering')
  }

  function leave() {
    if (reducedMotion()) close()
    else setWorld('leaving')
  }

  function close() {
    setWorld('closed')
    setCaptureCanvas(null)
    document.querySelector<HTMLInputElement>('.prompt input')?.focus({ preventScroll: true })
  }

  return (
    <>
      <PersonaChatSection onPlay={enter} />

      {world !== 'closed' && (
        <div className={`world ${world}`} role="dialog" aria-modal="true" aria-label="3D 방">
          <WorldRoomCanvas
            captureCanvas={captureCanvas}
            cameraDirection={world === 'entering' ? 'in' : world === 'leaving' ? 'out' : null}
            onAnimationComplete={world === 'leaving' ? close : () => setWorld('open')}
          />
          {world === 'open' && (
            <div className="world-bar">
              <p>방금 보던 터미널이 모니터에 켜져 있습니다. 드래그해서 둘러보세요.</p>
              <button ref={exitButtonRef} type="button" onClick={leave}>터미널로 돌아가기</button>
            </div>
          )}
        </div>
      )}

      {debugMode && (
        <div className="debug">
          <p>world: {world}, canvas: {captureCanvas ? `${captureCanvas.width}x${captureCanvas.height}` : 'null'}</p>
          {captureCanvas && <img src={captureCanvas.toDataURL('image/png')} alt="모니터에 붙인 화면" />}
        </div>
      )}
    </>
  )
}
