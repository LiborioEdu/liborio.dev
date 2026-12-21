import { useEffect, useRef, useState } from 'react'

interface KineticHeadlineProps {
  readonly text: string
  readonly as?: 'h1' | 'h2'
  readonly className?: string
  readonly baseDelayMs?: number
  readonly staggerMs?: number
}

/**
 * Título cinético com máscara por palavra (Masked Word Stagger):
 * Cada palavra emerge de trás de sua linha de base com leve inclinação e easing exponencial,
 * mantendo um único aria-label limpo para leitores de tela.
 */
export function KineticHeadline({
  text,
  as: Tag = 'h2',
  className = '',
  baseDelayMs = 80,
  staggerMs = 65,
}: KineticHeadlineProps) {
  const ref = useRef<HTMLHeadingElement | null>(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        setIsVisible(entry.isIntersecting)
      },
      {
        threshold: 0.12,
        rootMargin: '30px 0px 30px 0px',
      },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const words = text.split(' ')

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] mr-[0.24em] last:mr-0"
        >
          <span
            style={{
              transitionDuration: '680ms',
              transitionDelay: isVisible ? `${baseDelayMs + index * staggerMs}ms` : '0ms',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className={`inline-block transition-[transform,opacity] will-change-transform motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
              isVisible
                ? 'translate-y-0 rotate-0 opacity-100'
                : 'translate-y-[112%] rotate-2 opacity-0'
            }`}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  )
}
