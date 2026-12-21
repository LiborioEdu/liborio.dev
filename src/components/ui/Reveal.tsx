import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

export type RevealVariant =
  | 'fade-up'
  | 'fade-down'
  | 'slide-left'
  | 'slide-right'
  | 'scale-pop'
  | 'blur-in'

interface RevealProps {
  readonly children: ReactNode
  readonly variant?: RevealVariant
  readonly delayMs?: number
  readonly durationMs?: number
  readonly className?: string
  readonly replay?: boolean
}

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  'fade-up': 'opacity-0 translate-y-7 blur-[4px]',
  'fade-down': 'opacity-0 -translate-y-6 blur-[4px]',
  'slide-left': 'opacity-0 -translate-x-9 blur-[4px]',
  'slide-right': 'opacity-0 translate-x-9 blur-[4px]',
  'scale-pop': 'opacity-0 translate-y-5 scale-[0.91] blur-[3px]',
  'blur-in': 'opacity-0 scale-[0.97] blur-[8px]',
}

/**
 * Componente de revelação coreografada via IntersectionObserver.
 * Anima entradas com curvas exponenciais suaves (estilo Linear / Awwwards)
 * e respeita automaticamente prefers-reduced-motion.
 */
export function Reveal({
  children,
  variant = 'fade-up',
  delayMs = 0,
  durationMs = 680,
  className = '',
  replay = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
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

        if (entry.isIntersecting) {
          setIsVisible(true)
          if (!replay) {
            observer.unobserve(element)
          }
        } else if (replay) {
          setIsVisible(false)
        }
      },
      {
        threshold: 0.08,
        rootMargin: '40px 0px 40px 0px',
      },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [replay])

  const transitionStyle: CSSProperties = {
    transitionDuration: `${durationMs}ms`,
    transitionDelay: isVisible ? `${delayMs}ms` : '0ms',
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
  }

  return (
    <div
      ref={ref}
      style={transitionStyle}
      className={`transition-[opacity,transform,filter] will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-none motion-reduce:scale-100 motion-reduce:blur-none ${
        isVisible
          ? 'opacity-100 translate-x-0 translate-y-0 scale-100 blur-0'
          : HIDDEN_CLASSES[variant]
      } ${className}`}
    >
      {children}
    </div>
  )
}
