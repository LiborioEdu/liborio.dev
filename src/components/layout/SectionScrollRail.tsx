import { ChevronDown, ChevronUp } from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation'
import type { SectionId } from '../../types/portfolio'

interface SectionScrollRailProps {
  readonly activeSection: SectionId
  readonly activeIndex: number
  readonly totalSections: number
  readonly onSelectSection: (id: SectionId) => void
  readonly onPrev: () => void
  readonly onNext: () => void
}

export function SectionScrollRail({
  activeSection,
  activeIndex,
  totalSections,
  onSelectSection,
  onPrev,
  onNext,
}: SectionScrollRailProps) {
  const isFirst = activeIndex === 0
  const isLast = activeIndex === totalSections - 1

  return (
    <aside
      aria-label="Controle de rolagem entre seções"
      className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-2 select-none"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        aria-label="Ir para a seção anterior"
        className="w-8 h-8 rounded-full bg-surface-container-low/92 dark:bg-surface-container/90 backdrop-blur-md border border-outline text-on-surface-variant flex items-center justify-center transition-colors duration-120 hover:border-accent-ink hover:text-accent-ink disabled:opacity-30 disabled:pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink shadow-sm"
      >
        <ChevronUp className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="rounded-full bg-surface-container-low/95 dark:bg-surface-container/92 backdrop-blur-md border border-outline px-2 py-3 flex flex-col items-center gap-2.5 shadow-md dark:shadow-[0_10px_30px_rgba(0,0,0,0.55)]">
        <span
          aria-live="polite"
          className="font-label text-[10px] leading-none text-accent-ink font-semibold tabular-nums tracking-tighter pb-1 border-b border-outline-variant dark:border-outline"
        >
          0{activeIndex + 1}/0{totalSections}
        </span>

        <nav aria-label="Etapas do portfólio" className="flex flex-col items-center gap-2.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                aria-label={`Ir para ${item.label}`}
                aria-current={isActive ? 'step' : undefined}
                className="group relative flex items-center justify-center w-5 h-auto py-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink rounded-full"
              >
                {/* Tooltip lateral estilo HUD */}
                <span className="pointer-events-none absolute right-full mr-3 px-2.5 py-1 rounded bg-surface-container-low dark:bg-surface-container-high border border-on-surface dark:border-primary/50 font-label text-label-sm uppercase text-on-surface whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-150 shadow-lg">
                  {item.mobileLabel}
                </span>

                {/* Cápsula de status da seção */}
                <span
                  aria-hidden="true"
                  className={`rounded-full transition-all duration-200 ease-card-lift ${
                    isActive
                      ? 'w-2 h-7 bg-primary ring-1 ring-on-surface dark:ring-0 dark:shadow-[0_0_12px_rgba(212,255,30,0.65)]'
                      : 'w-2 h-2 bg-outline group-hover:bg-on-surface group-hover:scale-125'
                  }`}
                />
              </button>
            )
          })}
        </nav>
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        aria-label="Ir para a próxima seção"
        className="w-8 h-8 rounded-full bg-surface-container-low/92 dark:bg-surface-container/90 backdrop-blur-md border border-outline text-on-surface-variant flex items-center justify-center transition-colors duration-120 hover:border-accent-ink hover:text-accent-ink disabled:opacity-30 disabled:pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink shadow-sm"
      >
        <ChevronDown className="w-4 h-4" aria-hidden="true" />
      </button>
    </aside>
  )
}
