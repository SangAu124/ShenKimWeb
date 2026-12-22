'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { portfolioContent, studioContent } from '@/data/portfolio'
import { resolvePersonaResponse } from '@/lib/chat-resolver'
import { EXAMPLE_QUESTIONS } from '@/lib/persona-responses'
import { COMMAND_GUIDE, parseTerminalCommand, TERMINAL_COMMANDS, type TerminalRow } from '@/lib/terminal-commands'

type TerminalMessage = {
  type: 'command' | 'output' | 'error'
  content: string
  rows?: TerminalRow[]
  cta?: { label: string; href: string }
}

const WELCOME: TerminalMessage = {
  type: 'output',
  content: portfolioContent.persona.emptyState,
  rows: COMMAND_GUIDE.filter((row) => !row.run.includes('<')),
}

export function PersonaChatSection({ onPlay }: { onPlay: () => void }) {
  const router = useRouter()
  const [messages, setMessages] = useState<TerminalMessage[]>([WELCOME])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState<number | null>(null)
  const [draftInput, setDraftInput] = useState('')
  const logRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const suggestions = useMemo(() => {
    const query = input.trimStart().toLowerCase()
    if (!query) return EXAMPLE_QUESTIONS.map((question) => `ask ${question}`)

    const projectCommands = studioContent.works.map((work) => `open ${work.slug}`)
    return [...TERMINAL_COMMANDS, ...(query.startsWith('open') ? projectCommands : [])]
      .filter((command) => command.startsWith(query) && command !== query)
      .slice(0, 7)
  }, [input])

  // 키보드가 있는 기기에서는 바로 입력할 수 있게 한다
  useEffect(() => {
    if (window.matchMedia('(hover: hover)').matches) inputRef.current?.focus({ preventScroll: true })
  }, [])

  // 답이 길어도 방금 입력한 명령부터 보이게 한다
  useEffect(() => {
    const log = logRef.current
    const lastCommand = log && [...log.querySelectorAll<HTMLElement>('.cmd')].at(-1)
    if (log) log.scrollTop = lastCommand ? lastCommand.offsetTop - 24 : 0
  }, [messages, isLoading])

  function append(message: TerminalMessage) {
    setMessages((prev) => [...prev, message])
  }

  async function runTerminalInput(text: string) {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    append({ type: 'command', content: trimmed })
    setHistory((prev) => [trimmed, ...prev.filter((item) => item !== trimmed)].slice(0, 20))
    setHistoryIndex(null)
    setDraftInput('')
    setInput('')

    if (trimmed.toLowerCase() === 'play') {
      append({ type: 'output', content: '방으로 나갑니다.' })
      onPlay()
      return
    }

    const explicitAsk = trimmed.toLowerCase().startsWith('ask ')
    const result = explicitAsk ? null : parseTerminalCommand(trimmed)

    if (result?.type === 'clear') {
      setMessages([WELCOME])
      return
    }

    if (result) {
      append({ ...result, type: result.type === 'unknown' ? 'error' : 'output' })
      if (result.type === 'output' && result.navigateTo) router.push(result.navigateTo)
      return
    }

    setIsLoading(true)
    try {
      const question = explicitAsk ? trimmed.slice(4).trim() : trimmed
      append({ type: 'output', content: await resolvePersonaResponse(question) })
    } catch {
      append({ type: 'error', content: '답을 불러오지 못했습니다. 다시 입력해 주세요.' })
    } finally {
      setIsLoading(false)
    }
  }

  // <작업>처럼 채울 값이 남은 명령은 입력창에 옮기고, 나머지는 바로 실행한다
  function pickCommand(command: string) {
    const blank = command.indexOf('<')
    if (blank < 0) {
      runTerminalInput(command)
      return
    }
    handleInputChange(command.slice(0, blank))
    inputRef.current?.focus()
  }

  function moveHistory(step: 1 | -1) {
    const next = (historyIndex ?? -1) + step
    if (next >= history.length || (historyIndex === null && step < 0)) return
    if (historyIndex === null) setDraftInput(input)
    setHistoryIndex(next < 0 ? null : next)
    setInput(next < 0 ? draftInput : history[next])
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    // 한글을 조합하는 중에 누른 키는 입력기가 처리한다
    if (e.nativeEvent.isComposing) return

    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      moveHistory(e.key === 'ArrowUp' ? 1 : -1)
    } else if (e.key === 'Tab' && !e.shiftKey && input.trim() && suggestions.length > 0) {
      e.preventDefault()
      handleInputChange(suggestions[0].replace(/<.*/, ''))
    }
  }

  function handleInputChange(value: string) {
    setHistoryIndex(null)
    setInput(value)
  }

  return (
    <div className="screen">
      <div ref={logRef} className="log" role="log" aria-label="터미널 출력" tabIndex={0}>
        {messages.map((message, index) =>
          message.type === 'command' ? (
            <p key={index} className="cmd">{message.content}</p>
          ) : (
            <div key={index} className={`out ${message.type}`}>
              <p>{message.content}</p>
              {message.rows && (
                <ul>
                  {message.rows.map((row) => (
                    <li key={row.run}>
                      <button type="button" onClick={() => pickCommand(row.run)}>
                        <b>{row.run}</b>
                        <span>{row.note}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {message.cta && <Link href={message.cta.href}>{message.cta.label}</Link>}
            </div>
          ),
        )}
        {isLoading && <p className="out">답을 찾고 있습니다.</p>}
      </div>

      <form
        className="prompt"
        onSubmit={(e) => {
          e.preventDefault()
          runTerminalInput(input)
        }}
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="명령어나 질문"
          placeholder={portfolioContent.persona.inputPlaceholder}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
        />
        <button type="submit" disabled={!input.trim() || isLoading}>실행</button>
      </form>

      <div className="hints">
        {suggestions.map((suggestion) => (
          <button key={suggestion} type="button" onClick={() => pickCommand(suggestion)}>
            {suggestion.replace(/^ask (?!<)/, '')}
          </button>
        ))}
      </div>
    </div>
  )
}
