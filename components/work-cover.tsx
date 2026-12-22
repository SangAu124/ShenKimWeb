import type { CSSProperties } from 'react'
import { PagesCanvas } from '@/components/pages-canvas'

const TOKENS_BEFORE = [332, 457, 801, 1187, 1501]
const TOKENS_AFTER = [3, 1, 1, 3, 1]

// 30초마다 잰 점수 예시. 최근 세 번 중 두 번이 기준을 넘으면 울린다
const THRESHOLD = 0.72
const SCORES = [
  0.222, 0.285, 0.332, 0.388, 0.371, 0.411, 0.243, 0.303, 0.361, 0.273,
  0.28, 0.102, 0.135, 0.073, 0.117, 0.127, 0.05, 0.11, 0.161, 0.323,
  0.345, 0.283, 0.439, 0.352, 0.458, 0.377, 0.349, 0.489, 0.344, 0.316,
  0.423, 0.376, 0.252, 0.365, 0.514, 0.557, 0.504, 0.679, 0.686, 0.791,
  0.834,
]

// 행마다 색 구역 번호, 그리고 말이 놓인 열
const ZONES = ['00022111', '00222111', '22222517', '33355567', '35554467', '35566667', '36666777', '36677777']
const QUEENS = [1, 6, 3, 0, 5, 2, 4, 7]

function TokenBars({ label, values }: { label: string; values: number[] }) {
  return (
    <ol aria-label={label}>
      {values.map((value, i) => (
        <li key={i}>
          <i style={{ '--h': value / 1501 } as CSSProperties} />
          <span>{value.toLocaleString('en-US')}</span>
        </li>
      ))}
    </ol>
  )
}

function AlarmGraph() {
  const x = (i: number) => +(20 + i * 6.2).toFixed(1)
  const y = (score: number) => +(350 - score * 300).toFixed(1)
  const last = SCORES.length - 1

  return (
    <svg viewBox="0 20 400 380" role="img" aria-label="30초마다 잰 점수가 기준선 0.72를 넘어 06:50에 알람이 울리는 예시">
      <line className="th" x1="20" x2="386" y1={y(THRESHOLD)} y2={y(THRESHOLD)} />
      <g className="bars">
        {SCORES.map((score, i) => (
          <line key={i} className={score >= THRESHOLD ? 'hot' : undefined} x1={x(i)} x2={x(i)} y1="350" y2={y(score)} />
        ))}
      </g>
      {Array.from({ length: 60 - SCORES.length }, (_, i) => (
        <circle key={i} cx={x(SCORES.length + i)} cy="350" r="1" />
      ))}
      <text x="20" y={y(THRESHOLD) - 7}>기준 0.72</text>
      <text x="20" y="374">06:30</text>
      <text className="now" x={x(last)} y={y(SCORES[last]) - 12} textAnchor="middle">06:50</text>
      <text x="386" y="374" textAnchor="end">07:00</text>
    </svg>
  )
}

function QueensBoard() {
  return (
    <svg viewBox="0 0 80 80" role="img" aria-label="여덟 가지 색 구역마다 말이 하나씩 놓인 8×8 퍼즐판">
      {ZONES.flatMap((row, r) =>
        [...row].map((zone, c) => <rect key={`${r}${c}`} className={`z${zone}`} x={c * 10} y={r * 10} width="10" height="10" />),
      )}
      {QUEENS.map((column, r) => <circle key={r} cx={column * 10 + 5} cy={r * 10 + 5} r="2.6" />)}
    </svg>
  )
}

export function WorkCover({ slug }: { slug: string }) {
  switch (slug) {
    case 'rag':
      return (
        <>
          <PagesCanvas />
          <span className="legend"><b>2,906조각에서</b><b>근거 다섯 개</b></span>
        </>
      )
    case 'db':
      return <span className="over"><i /><b className="top">199GB 약정</b><b className="lim">141GB 한도</b></span>
    case 'cost':
      return (
        <span className="tok">
          <b>캐시 수정 전</b>
          <b>캐시 수정 후</b>
          <TokenBars label="캐시 수정 전 호출별 입력 토큰" values={TOKENS_BEFORE} />
          <TokenBars label="캐시 수정 후 호출별 입력 토큰" values={TOKENS_AFTER} />
        </span>
      )
    case 'sesoft':
      return (
        <>
          <img src="/work/sesoft-chat.jpg" alt="상은소프트 앱의 채팅 화면" width={800} height={1740} loading="lazy" />
          <img src="/work/sesoft-approval.jpg" alt="상은소프트 앱의 승인 화면. 코드 푸시를 승인하거나 거부한다" width={800} height={1740} loading="lazy" />
        </>
      )
    case 'late':
      return <img src="/work/late.jpg" alt="Late 앱의 첫 화면. 몇 시까지 도착해야 하나요?" width={1206} height={1150} loading="lazy" />
    case 'gabbun':
      return <AlarmGraph />
    case 'queens':
      return <QueensBoard />
    default:
      return null
  }
}
