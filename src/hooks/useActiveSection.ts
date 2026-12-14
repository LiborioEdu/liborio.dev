import { useEffect, useState } from 'react'
import type { SectionId } from '../types/portfolio'

/**
 * Custom Hook de Scroll Spy usando IntersectionObserver.
 * Observa as 4 seções da página única e devolve o ID da seção atualmente em foco
 * para destacar automaticamente o item correspondente no Header fixo.
 */
export function useActiveSection(sectionIds: readonly SectionId[]): SectionId {
  const [activeId, setActiveId] = useState<SectionId>(sectionIds[0] ?? 'hero')

  useEffect(() => {
    const visibleRatios = new Map<SectionId, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio)
          } else {
            visibleRatios.delete(id)
          }
        }

        if (visibleRatios.size === 0) return

        let bestId: SectionId | null = null
        let bestRatio = -1
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }

        if (bestId) {
          setActiveId(bestId)
        }
      },
      {
        // Compensa a altura do Header fixo (64px) e foca na faixa superior/central da tela
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      },
    )

    for (const id of sectionIds) {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    }

    return () => {
      observer.disconnect()
    }
  }, [sectionIds])

  return activeId
}
