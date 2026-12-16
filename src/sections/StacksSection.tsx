import { useState } from 'react'
import { Terminal } from 'lucide-react'
import { STACK_CATEGORIES, TECH_STICKERS } from '../data/stacks'
import type { StackCategory, TechSticker, ThemeMode } from '../types/portfolio'
import { EyebrowChip } from '../components/ui/EyebrowChip'
import { FilterChip } from '../components/ui/FilterChip'
import { SectionWrapper } from '../components/ui/SectionWrapper'

interface StacksSectionProps {
  readonly theme: ThemeMode
}

export function StacksSection({ theme }: StacksSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<StackCategory>('all')
  const [activeSticker, setActiveSticker] = useState<TechSticker>(TECH_STICKERS[0])
  const isLight = theme === 'light'

  const filteredStickers =
    selectedCategory === 'all'
      ? TECH_STICKERS
      : TECH_STICKERS.filter((sticker) => sticker.category === selectedCategory)

  return (
    <SectionWrapper id="stack">
      <div className="flex flex-col items-start gap-gutter-md mb-gutter-lg">
        <EyebrowChip label="ARSENAL // TECH STACK" />

        <div className="flex flex-wrap items-baseline gap-gutter-md">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
            STACKS &amp; TECNOLOGIAS
          </h2>
          <span className="font-label text-label-sm sm:text-label-md uppercase text-on-surface-variant">
            • {filteredStickers.length} DIE-CUT STICKERS •
          </span>
        </div>

        {/* Filtros por Camada da Stack */}
        <div
          className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm pt-gutter-xs"
          role="group"
          aria-label="Filtrar tecnologias por categoria"
        >
          {STACK_CATEGORIES.map((category) => (
            <FilterChip
              key={category.id}
              label={category.label}
              isActive={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
            />
          ))}
        </div>
      </div>

      {/* Barra de Inspeção do Sticker Selecionado */}
      <div
        aria-live="polite"
        className="mb-gutter-lg rounded-md bg-surface-container-low dark:bg-surface-container border border-outline px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm shadow-xs dark:shadow-none"
      >
        <div className="flex items-center gap-gutter-sm">
          <Terminal className="w-4 h-4 text-accent-ink shrink-0" aria-hidden="true" />
          <span className="font-headline text-title-md uppercase text-accent-ink">
            {activeSticker.name}
          </span>
          <span className="font-body text-body-sm sm:text-body-md text-on-surface-variant">
            — {activeSticker.tagline}
          </span>
        </div>
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          {activeSticker.code} // {activeSticker.category}
        </span>
      </div>

      {/* Grid 6x3 de Cards Quadrados (aspect-square) sem corte nos stickers */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-sm sm:gap-gutter-md">
        {filteredStickers.map((sticker) => {
          const isSelected = activeSticker.id === sticker.id
          return (
            <button
              key={sticker.id}
              type="button"
              onClick={() => setActiveSticker(sticker)}
              onMouseEnter={() => setActiveSticker(sticker)}
              onFocus={() => setActiveSticker(sticker)}
              aria-pressed={isSelected}
              className={`group aspect-square rounded-lg bg-surface-container-low border p-3 sm:p-gutter-md flex flex-col items-center justify-between gap-2 text-center transition-all duration-150 ease-card-lift hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink ${
                isSelected
                  ? 'border-on-surface ring-1 ring-on-surface bg-surface-container dark:ring-0 dark:border-primary dark:bg-surface-container'
                  : 'border-outline hover:border-on-surface dark:hover:border-primary/70 hover:bg-surface-container'
              }`}
            >
              <div className="flex-1 min-h-0 w-full flex items-center justify-center p-1">
                <img
                  src={isLight ? sticker.lightImage : sticker.image}
                  alt={`Sticker ${sticker.name}`}
                  loading="lazy"
                  className="max-h-full max-w-full w-auto h-auto object-contain drop-shadow-[0_3px_8px_rgba(18,19,22,0.2)] dark:drop-shadow-[0_6px_14px_rgba(0,0,0,0.55)] transition-transform duration-200 ease-card-lift group-hover:scale-110 group-hover:-rotate-2"
                />
              </div>

              <div className="flex flex-col items-center gap-0.5 shrink-0">
                <span className="font-headline text-sm sm:text-base font-bold uppercase text-on-surface tracking-wide leading-tight">
                  {sticker.name}
                </span>
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  {sticker.code}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
