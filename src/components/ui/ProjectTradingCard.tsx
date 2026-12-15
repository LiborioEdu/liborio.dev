import { ArrowUpRight, Star } from 'lucide-react'
import type { CardRarityAccent, Project } from '../../types/portfolio'

interface ProjectTradingCardProps {
  readonly project: Project
  readonly onSelect: (project: Project) => void
}

const ACCENT_STYLES: Record<
  CardRarityAccent,
  {
    readonly cardSurface: string
    readonly outerBorder: string
    readonly headerBorder: string
    readonly badgeBg: string
    readonly artworkBorder: string
    readonly loreBorder: string
  }
> = {
  secondary: {
    cardSurface: 'trading-card-gold',
    outerBorder: 'border-secondary hover:border-on-surface dark:border-secondary/85 dark:hover:border-secondary',
    headerBorder: 'border-secondary/45 bg-surface-container-low/85',
    badgeBg: 'bg-secondary text-on-secondary',
    artworkBorder: 'border-secondary/55',
    loreBorder: 'border-secondary/45',
  },
  tertiary: {
    cardSurface: 'trading-card-indigo',
    outerBorder: 'border-tertiary hover:border-on-surface dark:hover:border-primary/70',
    headerBorder: 'border-tertiary/55 dark:border-tertiary/80 bg-surface-container-low/85',
    badgeBg: 'bg-tertiary text-on-tertiary border border-white/15',
    artworkBorder: 'border-tertiary/75 dark:border-tertiary',
    loreBorder: 'border-tertiary/50 dark:border-tertiary/80',
  },
  copper: {
    cardSurface: 'trading-card-copper',
    outerBorder: 'border-copper hover:border-on-surface dark:border-copper/85 dark:hover:border-copper',
    headerBorder: 'border-copper/50 bg-surface-container-low/85',
    badgeBg: 'bg-copper text-on-copper',
    artworkBorder: 'border-copper/60',
    loreBorder: 'border-copper/50',
  },
}

export function ProjectTradingCard({ project, onSelect }: ProjectTradingCardProps) {
  const style = ACCENT_STYLES[project.accent]
  const isStickerArtwork = project.artwork.includes('/stickers/')

  return (
    <div className="flex flex-col items-center gap-gutter-md h-full">
      <article
        onClick={() => onSelect(project)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onSelect(project)
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`Abrir detalhes do projeto ${project.title}`}
        className={`group w-full flex-1 rounded-md ${style.cardSurface} border-2 ${style.outerBorder} ring-1 ring-inset ring-black/5 dark:ring-white/10 p-gutter-md flex flex-col gap-gutter-sm transition-transform duration-200 ease-card-lift hover:-translate-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink shadow-xs dark:shadow-none`}
      >
        {/* Barra de Título da Carta + Atributo */}
        <header
          className={`flex items-center justify-between gap-gutter-sm rounded-sm border ${style.headerBorder} px-3 py-1.5 shadow-inner`}
        >
          <h3 className="font-headline text-title-md uppercase text-on-surface tracking-wide truncate">
            {project.title}
          </h3>
          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className={`px-2 py-0.5 rounded-full font-label text-label-sm uppercase ${style.badgeBg}`}
            >
              {project.badgeLabel}
            </span>
            <span
              aria-hidden="true"
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${style.badgeBg}`}
            >
              {project.attributeKanji}
            </span>
          </div>
        </header>

        {/* Linha de Estrelas de Nível (estilo Trading Card) */}
        <div
          className="flex items-center justify-end gap-1 px-1"
          aria-label={`Nível de complexidade ${project.level} de 10`}
        >
          {Array.from({ length: project.level }).map((_, index) => (
            <span
              key={index}
              aria-hidden="true"
              className="w-4 h-4 rounded-full bg-amber-500/18 border border-amber-600/55 dark:border-amber-400/60 flex items-center justify-center"
            >
              <Star className="w-2.5 h-2.5 text-amber-600 fill-amber-500 dark:text-amber-400 dark:fill-amber-400" />
            </span>
          ))}
        </div>

        {/* Moldura da Arte do Projeto calibrada para viewport única */}
        <div
          className={`h-44 xl:h-52 2xl:h-60 w-full rounded-sm bg-surface-container dark:bg-surface-container-low border-2 ${style.artworkBorder} overflow-hidden relative flex items-center justify-center`}
        >
          <img
            src={project.artwork}
            alt={`Ilustração do projeto ${project.title}`}
            loading="lazy"
            className={`w-full h-full transition-transform duration-300 ease-card-lift group-hover:scale-105 ${
              isStickerArtwork
                ? 'object-contain p-5 drop-shadow-[0_4px_10px_rgba(18,19,22,0.2)] dark:drop-shadow-lg'
                : 'object-cover object-center'
            }`}
          />
        </div>

        {/* Caixa de Lore / Especificações Técnicas */}
        <div
          className={`flex-1 rounded-sm bg-surface-container/75 dark:bg-surface-container-low/95 border ${style.loreBorder} p-3 flex flex-col justify-between gap-3`}
        >
          <div className="flex flex-col gap-1.5">
            <p className="font-label text-label-md text-on-surface uppercase tracking-wide">
              {project.typeLine}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="pt-2 border-t border-outline-variant dark:border-outline flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              {project.techStack.join(' • ')}
            </span>
            <span className="font-label text-label-sm text-on-surface font-semibold tabular-nums">
              {project.metrics.map((metric) => `${metric.label}/ ${metric.value}`).join('  ')}
            </span>
          </div>
        </div>
      </article>

      {/* Botão Pill Inferior */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-surface-container-low dark:bg-surface-container border border-outline text-on-surface font-label text-label-md uppercase tracking-wide hover:border-accent-ink hover:text-accent-ink transition-colors duration-120 ease-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
      >
        <span>VER PROJETO</span>
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  )
}
