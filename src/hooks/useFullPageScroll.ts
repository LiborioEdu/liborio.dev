import { useCallback, useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import type { SectionId } from '../types/portfolio'

interface UseFullPageScrollResult {
  readonly containerRef: RefObject<HTMLElement | null>
  readonly activeSection: SectionId
  readonly activeIndex: number
  readonly totalSections: number
  readonly goToSection: (id: SectionId) => void
  readonly goToIndex: (index: number) => void
  readonly goNext: () => void
  readonly goPrev: () => void
}

const WHEEL_LOCK_MS = 720
const INTERNAL_BOUNDARY_SETTLE_MS = 380
const MIN_WHEEL_DELTA = 14

/**
 * Controla a navegação Full-Page (1 seção = 100% da tela):
 * - A cada rolagem do mouse/trackpad avança ou volta exatamente 1 seção.
 * - Respeita rolagem interna caso alguma seção tenha conteúdo expandido maior que a tela.
 * - Suporta teclado (Setas, PageUp/PageDown, Home/End) e links âncora (#hero, #stack, etc.).
 */
export function useFullPageScroll(sectionIds: readonly SectionId[]): UseFullPageScrollResult {
  const containerRef = useRef<HTMLElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeIndexRef = useRef(0)
  const isLockedRef = useRef(false)
  const unlockTimerRef = useRef<number | null>(null)
  const lastInternalScrollAtRef = useRef(0)

  const lockScrollTemporarily = useCallback(() => {
    isLockedRef.current = true
    if (unlockTimerRef.current !== null) {
      window.clearTimeout(unlockTimerRef.current)
    }
    unlockTimerRef.current = window.setTimeout(() => {
      isLockedRef.current = false
      unlockTimerRef.current = null
    }, WHEEL_LOCK_MS)
  }, [])

  const goToIndex = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(sectionIds.length - 1, targetIndex))
      const container = containerRef.current
      const targetId = sectionIds[clamped]
      if (!container || !targetId) return

      const sectionEl = document.getElementById(targetId)
      if (!sectionEl) return

      lockScrollTemporarily()
      activeIndexRef.current = clamped
      setActiveIndex(clamped)

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      container.scrollTo({
        top: sectionEl.offsetTop,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    },
    [lockScrollTemporarily, sectionIds],
  )

  const goToSection = useCallback(
    (id: SectionId) => {
      const idx = sectionIds.indexOf(id)
      if (idx !== -1) {
        goToIndex(idx)
      }
    },
    [goToIndex, sectionIds],
  )

  const goNext = useCallback(() => {
    goToIndex(activeIndexRef.current + 1)
  }, [goToIndex])

  const goPrev = useCallback(() => {
    goToIndex(activeIndexRef.current - 1)
  }, [goToIndex])

  // Sincroniza activeIndex caso o usuário role via touch swipe ou barra de rolagem
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      if (isLockedRef.current) return
      const viewportHeight = container.clientHeight
      if (viewportHeight <= 0) return

      const computedIndex = Math.round(container.scrollTop / viewportHeight)
      const clamped = Math.max(0, Math.min(sectionIds.length - 1, computedIndex))
      if (clamped !== activeIndexRef.current) {
        activeIndexRef.current = clamped
        setActiveIndex(clamped)
      }
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => container.removeEventListener('scroll', handleScroll)
  }, [sectionIds.length])

  // Intercepta rolagem do mouse (wheel) para avançar 1 seção por gesto
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleWheel = (event: WheelEvent) => {
      // Não interfere com zoom do navegador ou modais <dialog> abertos
      if (event.ctrlKey) return
      const target = event.target as HTMLElement | null
      if (target?.closest('dialog')) return

      if (Math.abs(event.deltaY) < MIN_WHEEL_DELTA) return

      const currentId = sectionIds[activeIndexRef.current]
      const currentSectionEl = currentId ? document.getElementById(currentId) : null

      // Se a seção atual tiver overflow interno (ex.: todos os projetos visíveis ou mobile),
      // permite rolar até a borda interna e faz uma breve pausa de estabilização na borda
      // antes de trocar para a seção vizinha no próximo giro do mouse
      if (currentSectionEl && currentSectionEl.scrollHeight > currentSectionEl.clientHeight + 4) {
        const isScrollingDown = event.deltaY > 0
        const atBottom =
          currentSectionEl.scrollTop + currentSectionEl.clientHeight >=
          currentSectionEl.scrollHeight - 6
        const atTop = currentSectionEl.scrollTop <= 6

        if ((isScrollingDown && !atBottom) || (!isScrollingDown && !atTop)) {
          lastInternalScrollAtRef.current = performance.now()
          return
        }

        if (performance.now() - lastInternalScrollAtRef.current < INTERNAL_BOUNDARY_SETTLE_MS) {
          event.preventDefault()
          return
        }
      }

      event.preventDefault()
      if (isLockedRef.current) return

      if (event.deltaY > 0) {
        if (activeIndexRef.current < sectionIds.length - 1) {
          goToIndex(activeIndexRef.current + 1)
        }
      } else if (event.deltaY < 0) {
        if (activeIndexRef.current > 0) {
          goToIndex(activeIndexRef.current - 1)
        }
      }
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [goToIndex, sectionIds])

  // Suporte a navegação por teclado e cliques em links âncora (#hero, #stack, #projects, #contact)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const activeEl = document.activeElement as HTMLElement | null
      const tag = activeEl?.tagName
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        activeEl?.closest('dialog')
      ) {
        return
      }

      if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault()
        if (!isLockedRef.current) goNext()
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault()
        if (!isLockedRef.current) goPrev()
      } else if (event.key === 'Home') {
        event.preventDefault()
        goToIndex(0)
      } else if (event.key === 'End') {
        event.preventDefault()
        goToIndex(sectionIds.length - 1)
      }
    }

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return

      const rawHash = anchor.getAttribute('href')?.slice(1) as SectionId | undefined
      if (rawHash && sectionIds.includes(rawHash)) {
        event.preventDefault()
        goToSection(rawHash)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('click', handleAnchorClick)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('click', handleAnchorClick)
    }
  }, [goNext, goPrev, goToIndex, goToSection, sectionIds])

  useEffect(() => {
    return () => {
      if (unlockTimerRef.current !== null) {
        window.clearTimeout(unlockTimerRef.current)
      }
    }
  }, [])

  return {
    containerRef,
    activeSection: sectionIds[activeIndex] ?? 'hero',
    activeIndex,
    totalSections: sectionIds.length,
    goToSection,
    goToIndex,
    goNext,
    goPrev,
  }
}
