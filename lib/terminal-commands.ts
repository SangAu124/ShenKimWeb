import { portfolioContent, studioContent } from '@/data/portfolio'

export type TerminalRow = { run: string; note: string }

export type TerminalCommandResult =
  | { type: 'clear' }
  | {
      type: 'output'
      content: string
      rows?: TerminalRow[]
      navigateTo?: string
      cta?: { label: string; href: string }
    }
  | { type: 'unknown'; content: string; rows: TerminalRow[] }

const ROUTES = {
  home: { href: '/', note: '홈' },
  about: { href: '/#about', note: '소개' },
  projects: { href: '/#work', note: '작업' },
}

// help와 첫 화면에 보이는 명령. 누르면 실행되고, <값>이 있으면 입력창으로 옮겨진다
export const COMMAND_GUIDE: TerminalRow[] = [
  { run: 'projects', note: '작업 목록' },
  { run: 'about', note: '소개' },
  { run: 'skills', note: '다루는 기술' },
  { run: 'resume', note: '경력' },
  { run: 'contact', note: '연락처' },
  { run: 'play', note: '3D 방으로 나가기' },
  { run: 'open <작업>', note: '작업 요약 보기' },
  { run: 'search <단어>', note: '작업과 기술에서 찾기' },
  { run: 'ask <질문>', note: '궁금한 것 묻기' },
]

export const TERMINAL_COMMANDS = [
  'help',
  'clear',
  ...COMMAND_GUIDE.map((row) => row.run),
  ...Object.keys(ROUTES).map((route) => `goto ${route}`),
]

const helpRows: TerminalRow[] = [
  ...COMMAND_GUIDE,
  ...Object.entries(ROUTES).map(([route, { note }]) => ({ run: `goto ${route}`, note: `${note} 화면으로 이동` })),
  { run: 'clear', note: '화면 지우기' },
]

const { works, about, career } = studioContent
const { skills, contact } = portfolioContent.profileAssets
const skillLines = skills.map((skill) => `${skill.field}: ${skill.items}`)
const projectRows = (list = works): TerminalRow[] =>
  list.map((work) => ({ run: `open ${work.slug}`, note: work.title }))

export function parseTerminalCommand(input: string): TerminalCommandResult | null {
  const trimmed = input.trim()
  const normalized = trimmed.toLowerCase()
  const [command, ...rest] = normalized.split(/\s+/)
  const argument = rest.join(' ')

  if (!trimmed) return null

  switch (normalized) {
    case 'clear':
      return { type: 'clear' }
    case 'help':
      return { type: 'output', content: '쓸 수 있는 명령어입니다.', rows: helpRows }
    case 'about':
      return { type: 'output', content: about.join('\n'), cta: { label: '소개 보기', href: ROUTES.about.href } }
    case 'skills':
      return { type: 'output', content: skillLines.join('\n') }
    case 'projects':
      return {
        type: 'output',
        content: '누르면 요약을 볼 수 있습니다.',
        rows: projectRows(),
        cta: { label: '전체 작업 보기', href: ROUTES.projects.href },
      }
    case 'resume':
      return {
        type: 'output',
        content: career.map((item) => `${item.period}  ${item.org}, ${item.role}`).join('\n'),
        cta: { label: '소개 보기', href: ROUTES.about.href },
      }
    case 'contact':
      return {
        type: 'output',
        content: studioContent.contact.title,
        cta: { label: contact.email, href: `mailto:${contact.email}` },
      }
  }

  if (command === 'search' && argument) {
    const matches = works.filter((work) =>
      `${work.slug} ${work.title} ${work.summary} ${work.stack}`.toLowerCase().includes(argument),
    )
    const skillMatches = skillLines.filter((line) => line.toLowerCase().includes(argument))

    if (matches.length === 0 && skillMatches.length === 0) {
      return {
        type: 'unknown',
        content: `“${argument}”에 맞는 내용이 없습니다.`,
        rows: COMMAND_GUIDE.filter((row) => row.run === 'projects' || row.run === 'skills'),
      }
    }

    return {
      type: 'output',
      content: [`“${argument}” 검색 결과입니다.`, ...skillMatches].join('\n'),
      rows: projectRows(matches),
    }
  }

  if (command === 'open' && argument) {
    const work = works.find((item) => item.slug === argument || item.title.toLowerCase() === argument)
    if (!work) {
      return { type: 'unknown', content: `“${argument}” 작업을 찾지 못했습니다.`, rows: projectRows() }
    }
    return {
      type: 'output',
      content: `${work.title}\n${work.summary}\n${work.stack}`,
      cta: { label: '사례 읽기', href: `/work/${work.slug}` },
    }
  }

  if (command === 'goto') {
    const route = ROUTES[argument as keyof typeof ROUTES]
    if (route) return { type: 'output', content: `${route.note} 화면으로 이동합니다.`, navigateTo: route.href }
    return {
      type: 'unknown',
      content: '이동할 수 있는 화면은 세 곳입니다.',
      rows: helpRows.filter((row) => row.run.startsWith('goto')),
    }
  }

  // 한글이 섞이면 “AI를 어떻게 쓰나요?” 같은 질문으로 보고 답한다
  if (/^[a-z]/.test(normalized) && !/[가-힣]/.test(normalized)) {
    const similar = helpRows.filter((row) => row.run.startsWith(command))
    return {
      type: 'unknown',
      content: `“${trimmed}” 명령어는 없습니다.`,
      rows: similar.length > 0 ? similar : [{ run: 'help', note: '명령어 모두 보기' }],
    }
  }

  return null
}
