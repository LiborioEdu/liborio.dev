import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { ArrowUpRight, Lock, Star } from 'lucide-react'
import { PLAYING_CARD_SUITS } from '../../data/projects'
import type {
  CardRarityAccent,
  Project,
  ThemeMode,
} from '../../types/portfolio'

interface ProjectTradingCardProps {
  readonly project: Project
  readonly theme: ThemeMode
  readonly onSelect: (project: Project) => void
}

const YUGIOH_ACCENT_STYLES: Record<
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
    outerBorder: 'border-secondary/85 hover:border-secondary',
    headerBorder: 'border-secondary/45 bg-surface-container-low/85',
    badgeBg: 'bg-secondary text-on-secondary',
    artworkBorder: 'border-secondary/55',
    loreBorder: 'border-secondary/45',
  },
  tertiary: {
    cardSurface: 'trading-card-indigo',
    outerBorder: 'border-tertiary hover:border-primary/70',
    headerBorder: 'border-tertiary/80 bg-surface-container-low/85',
    badgeBg: 'bg-tertiary text-on-tertiary border border-white/15',
    artworkBorder: 'border-tertiary',
    loreBorder: 'border-tertiary/80',
  },
  copper: {
    cardSurface: 'trading-card-copper',
    outerBorder: 'border-copper/85 hover:border-copper',
    headerBorder: 'border-copper/50 bg-surface-container-low/85',
    badgeBg: 'bg-copper text-on-copper',
    artworkBorder: 'border-copper/60',
    loreBorder: 'border-copper/50',
  },
}

export function ProjectTradingCard({ project, theme, onSelect }: ProjectTradingCardProps) {
  const isLight = theme === 'light'
  const cardRef = useRef<HTMLElement | null>(null)
  const glareRef = useRef<HTMLDivElement | null>(null)
  const rafRef = useRef<number | null>(null)

  const resolvedArtwork =
    isLight && project.lightArtwork ? project.lightArtwork : project.artwork
  const isStickerArtwork = resolvedArtwork.includes('/stickers')

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const card = cardRef.current
    const glare = glareRef.current
    if (!card || !glare) return

    const rect = card.getBoundingClientRect()
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
    const rotateX = ((0.5 - py) * 13).toFixed(2)
    const rotateY = ((px - 0.5) * 13).toFixed(2)

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
    }

    rafRef.current = window.requestAnimationFrame(() => {
      card.style.transition = 'transform 85ms ease-out, border-color 200ms, box-shadow 200ms'
      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -6px, 0) scale3d(1.015, 1.015, 1.015)`
      glare.style.opacity = isLight ? '0.75' : '0.9'
      glare.style.background = isLight
        ? `radial-gradient(300px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.85), transparent 68%)`
        : `radial-gradient(320px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.11), transparent 70%)`
      rafRef.current = null
    })
  }

  const handlePointerLeave = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    const card = cardRef.current
    const glare = glareRef.current
    if (card) {
      card.style.transition =
        'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms, box-shadow 200ms'
      card.style.transform = ''
    }
    if (glare) {
      glare.style.opacity = '0'
    }
  }

  if (project.isFaceDown) {
    if (isLight) {
      return (
        <div className="flex flex-col items-center gap-gutter-md h-full">
          <article
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            aria-label="Carta de baralho virada para baixo — próximo projeto em breve"
            className="group relative overflow-hidden w-full flex-1 min-h-[27rem] sm:min-h-[29rem] rounded-2xl bg-[#F8F6F0] border border-neutral-300 hover:border-neutral-900 shadow-[0_6px_20px_rgba(18,19,22,0.07)] hover:shadow-[0_18px_34px_rgba(18,19,22,0.15)] will-change-transform select-none"
          >
            {/* Reflexo Especular de Carta de Baralho */}
            <div
              ref={glareRef}
              aria-hidden="true"
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-300 mix-blend-soft-light"
            />

            <img
              src={resolvedArtwork}
              alt="Verso clássico de carta de baralho posicionada virada para baixo aguardando novo projeto"
              loading="lazy"
              className="absolute inset-0 z-10 w-full h-full object-fill transition-transform duration-500 ease-card-lift group-hover:scale-[1.015]"
            />
          </article>

          <span className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-white/85 border border-outline/80 text-on-surface-variant font-label text-label-md uppercase tracking-wide select-none">
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>CARTA VIRADA // EM BREVE</span>
          </span>
        </div>
      )
    }

    // Modo Escuro: Carta de Yu-Gi-Oh! Virada para Baixo (Arte Gerada com Nano Banana)
    return (
      <div className="flex flex-col items-center gap-gutter-md h-full">
        <article
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-label="Carta virada para baixo — próximo projeto em breve"
          className="group relative overflow-hidden w-full flex-1 min-h-[27rem] sm:min-h-[29rem] rounded-md bg-[#1A130D] border-2 border-[#8B673C] hover:border-secondary ring-1 ring-inset ring-white/10 shadow-[0_14px_32px_rgba(0,0,0,0.55)] will-change-transform select-none"
        >
          {/* Camada Holográfica Foil seguindo o cursor sobre o sleeve da carta */}
          <div
            ref={glareRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-20 rounded-md transition-opacity duration-300"
          />

          <img
            src={project.artwork}
            alt="Carta estilo Yu-Gi-Oh! posicionada virada para baixo aguardando novo projeto"
            loading="lazy"
            className="absolute inset-0 z-10 w-full h-full object-fill transition-transform duration-500 ease-card-lift group-hover:scale-[1.015]"
          />
        </article>

        <span className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-surface-container/75 border border-outline/80 text-on-surface-variant font-label text-label-md uppercase tracking-wide select-none">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>CARTA VIRADA // EM BREVE</span>
        </span>
      </div>
    )
  }

  if (isLight) {
    const suit = PLAYING_CARD_SUITS[project.cardSuit]
    const cleanCategory = project.typeLine.replace(/^\[|\]$/g, '')

    return (
      <div className="flex flex-col items-center gap-gutter-md h-full">
        <article
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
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
          className="group relative overflow-hidden w-full flex-1 rounded-2xl bg-white border border-neutral-300 hover:border-neutral-900 shadow-[0_6px_20px_rgba(18,19,22,0.07)] hover:shadow-[0_18px_34px_rgba(18,19,22,0.15)] p-3.5 sm:p-4 flex flex-col justify-between gap-2.5 will-change-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink"
        >
          {/* Reflexo Especular Acetato / Papel de Baralho */}
          <div
            ref={glareRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-300 mix-blend-soft-light"
          />

          {/* Topo da Carta de Baralho: Índice Superior Esquerdo (Valor + Naipe) + Título */}
          <header className="relative z-10 flex items-center justify-between gap-3 px-0.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                aria-hidden="true"
                className={`flex flex-col items-center leading-none shrink-0 select-none ${suit.inkClass}`}
              >
                <span className="font-display text-xl font-bold tracking-tight">
                  {project.cardRank}
                </span>
                <span className="text-sm -mt-0.5">{suit.symbol}</span>
              </div>

              <div className="h-6 w-px bg-neutral-200 shrink-0" aria-hidden="true" />

              <h3 className="font-headline text-title-md uppercase text-[#121316] tracking-wide truncate">
                {project.title}
              </h3>
            </div>

            <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 border border-neutral-300 font-label text-label-sm uppercase text-neutral-700 shrink-0">
              {project.badgeLabel}
            </span>
          </header>

          {/* Moldura Interna Clássica de Carta de Baralho */}
          <div
            className={`relative z-10 flex-1 rounded-xl border ${suit.subtleBorderClass} bg-neutral-50/60 p-3 flex flex-col justify-between gap-3`}
          >
            <div className="h-44 xl:h-52 2xl:h-60 w-full rounded-lg bg-white border border-neutral-200/90 overflow-hidden relative flex items-center justify-center">
              <span
                aria-hidden="true"
                className={`absolute right-2.5 top-2 text-2xl opacity-15 select-none pointer-events-none ${suit.inkClass}`}
              >
                {suit.symbol}
              </span>

              {!isStickerArtwork && project.artworkFit === 'contain' && (
                <img
                  src={resolvedArtwork}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45"
                />
              )}

              <img
                src={resolvedArtwork}
                alt={`Ilustração do projeto ${project.title}`}
                loading="lazy"
                className={`relative z-10 w-full h-full transition-transform duration-300 ease-card-lift group-hover:scale-105 ${
                  isStickerArtwork
                    ? 'object-contain p-5 drop-shadow-[0_4px_10px_rgba(18,19,22,0.16)]'
                    : project.artworkFit === 'contain'
                      ? 'object-contain'
                      : 'object-cover object-center'
                }`}
              />
            </div>

            <div className="flex-1 flex flex-col justify-between gap-2.5">
              <p className="font-body text-body-sm text-neutral-600 leading-relaxed">
                {project.description}
              </p>

              <div className="pt-2 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-2">
                <span className="font-label text-label-sm text-neutral-500 uppercase">
                  {project.techStack.join(' · ')}
                </span>
                <span className="font-label text-label-sm text-[#121316] font-semibold tabular-nums">
                  {project.metrics.map((metric) => `${metric.label} ${metric.value}`).join('  ')}
                </span>
              </div>
            </div>
          </div>

          {/* Base da Carta de Baralho: Categoria discreta + Índice Inferior Direito Invertido 180° */}
          <footer className="relative z-10 flex items-center justify-between gap-3 px-0.5">
            <span className="font-label text-[10px] uppercase tracking-wider text-neutral-400 truncate">
              {cleanCategory}
            </span>

            <div
              aria-hidden="true"
              className={`flex flex-col items-center leading-none shrink-0 select-none rotate-180 ${suit.inkClass}`}
            >
              <span className="font-display text-xl font-bold tracking-tight">
                {project.cardRank}
              </span>
              <span className="text-sm -mt-0.5">{suit.symbol}</span>
            </div>
          </footer>
        </article>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="group w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-white border border-outline text-on-surface font-label text-label-md uppercase tracking-wide hover:border-on-surface hover:bg-primary hover:text-on-primary transition-all duration-150 ease-state-change hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink shadow-2xs"
        >
          <span>VER PROJETO</span>
          <ArrowUpRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    )
  }

  // Modo Escuro: Carta Colecionável estilo Yu-Gi-Oh! com Tilt 3D + Brilho Holográfico Foil
  const style = YUGIOH_ACCENT_STYLES[project.accent]

  return (
    <div className="flex flex-col items-center gap-gutter-md h-full">
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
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
        className={`group relative overflow-hidden w-full flex-1 rounded-md ${style.cardSurface} border-2 ${style.outerBorder} ring-1 ring-inset ring-white/10 p-gutter-md flex flex-col gap-gutter-sm will-change-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink`}
      >
        {/* Camada Holográfica Foil seguindo o cursor */}
        <div
          ref={glareRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 z-20 rounded-md transition-opacity duration-300"
        />

        {/* Barra de Título da Carta + Atributo Kanji */}
        <header
          className={`relative z-10 flex items-center justify-between gap-gutter-sm rounded-sm border ${style.headerBorder} px-3 py-1.5 shadow-inner`}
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

        {/* Linha de Estrelas de Nível (Yu-Gi-Oh!) */}
        <div
          className="relative z-10 flex items-center justify-end gap-1 px-1"
          aria-label={`Nível de complexidade ${project.level} de 10`}
        >
          {Array.from({ length: project.level }).map((_, index) => (
            <span
              key={index}
              aria-hidden="true"
              className="w-4 h-4 rounded-full bg-amber-500/18 border border-amber-400/60 flex items-center justify-center"
            >
              <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
            </span>
          ))}
        </div>

        {/* Moldura da Arte do Projeto */}
        <div
          className={`relative z-10 h-44 xl:h-52 2xl:h-60 w-full rounded-sm bg-surface-container-low border-2 ${style.artworkBorder} overflow-hidden flex items-center justify-center`}
        >
          {!isStickerArtwork && project.artworkFit === 'contain' && (
            <img
              src={resolvedArtwork}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45"
            />
          )}
          <img
            src={resolvedArtwork}
            alt={`Ilustração do projeto ${project.title}`}
            loading="lazy"
            className={`relative z-10 w-full h-full transition-transform duration-300 ease-card-lift group-hover:scale-105 ${
              isStickerArtwork
                ? 'object-contain p-5 drop-shadow-lg'
                : project.artworkFit === 'contain'
                  ? 'object-contain'
                  : 'object-cover object-center'
            }`}
          />
        </div>

        {/* Caixa de Lore / Especificações Técnicas */}
        <div
          className={`relative z-10 flex-1 rounded-sm bg-surface-container-low/95 border ${style.loreBorder} p-3 flex flex-col justify-between gap-3`}
        >
          <div className="flex flex-col gap-1.5">
            <p className="font-label text-label-md text-on-surface uppercase tracking-wide">
              {project.typeLine}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="pt-2 border-t border-outline flex flex-wrap items-center justify-between gap-2">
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
        className="group w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-surface-container border border-outline text-on-surface font-label text-label-md uppercase tracking-wide hover:border-accent-ink hover:text-accent-ink transition-all duration-150 ease-state-change hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
      >
        <span>VER PROJETO</span>
        <ArrowUpRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>
    </div>
  )
}
