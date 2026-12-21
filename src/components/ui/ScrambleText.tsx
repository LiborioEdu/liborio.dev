import { useCallback, useEffect, useRef, useState } from 'react'

interface ScrambleTextProps {
  readonly text: string
  readonly className?: string
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#<>+'

/**
 * Micro-interação de decodificação estilo terminal técnico:
 * Ao entrar na tela ou passar o mouse, embaralha caracteres técnicos rapidamente
 * até resolver o rótulo original, preservando aria-label acessível.
 */
export function ScrambleText({ text, className = '' }: ScrambleTextProps) {
  const spanRef = useRef<HTMLSpanElement | null>(null)
  const [displayText, setDisplayText] = useState(text)
  const intervalRef = useRef<number | null>(null)

  const triggerScramble = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current)
    }

    let iteration = 0
    const totalLength = text.length
    const step = Math.max(0.8, totalLength / 16)

    intervalRef.current = window.setInterval(() => {
      const next = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' '
          if (idx < iteration) return text[idx]
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        })
        .join('')

      setDisplayText(next)
      iteration += step

      if (iteration >= totalLength) {
        setDisplayText(text)
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current)
          intervalRef.current = null
        }
      }
    }, 24)
  }, [text])

  useEffect(() => {
    const element = spanRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          triggerScramble()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current)
      }
    }
  }, [triggerScramble])

  return (
    <span
      ref={spanRef}
      aria-label={text}
      onMouseEnter={triggerScramble}
      className={className}
    >
      <span aria-hidden="true">{displayText}</span>
    </span>
  )
}
