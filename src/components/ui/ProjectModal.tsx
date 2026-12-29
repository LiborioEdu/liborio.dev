import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Layers,
  Star,
  X,
} from 'lucide-react'
import { PLAYING_CARD_SUITS } from '../../data/projects'
import type { Project, ThemeMode } from '../../types/portfolio'

interface ProjectModalProps {
  readonly project: Project | null
  readonly theme: ThemeMode
  readonly onClose: () => void
}

const AUTOPLAY_INTERVAL_MS = 4500

interface ProjectModalContentProps {
  readonly project: Project
  readonly theme: ThemeMode
  readonly onClose: () => void
}

function ProjectModalContent({ project, theme, onClose }: ProjectModalContentProps) {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const slides =
    project.gallery.length > 0
      ? project.gallery
      : [
          {
            src:
              theme === 'light' && project.lightArtwork ? project.lightArtwork : project.artwork,
            alt: `Ilustração de ${project.title}`,
            caption: project.title,
          },
        ]

  const totalSlides = slides.length
  const safeSlideIndex = activeSlide % totalSlides

  const goNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides)
  }, [totalSlides])

  const goPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }, [totalSlides])

  // Auto-play suave do banner (pausa ao passar o mouse ou se prefers-reduced-motion estiver ativo)
  useEffect(() => {
    if (
      totalSlides <= 1 ||
      isPaused ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const timer = window.setInterval(goNext, AUTOPLAY_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [goNext, isPaused, totalSlides])

  // Navegação por setas do teclado dentro do modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goNext()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrev()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goPrev])

  const currentSlide = slides[safeSlideIndex] ?? slides[0]

  return (
    <div className="flex flex-col max-h-[92dvh] overflow-y-auto thin-scrollbar">
      {/* Cabeçalho do Modal */}
      <header className="sticky top-0 z-20 bg-surface-container-low/95 dark:bg-surface-container/95 backdrop-blur-md flex items-start justify-between gap-gutter-md border-b border-outline-variant dark:border-outline px-gutter-lg sm:px-gutter-xl py-gutter-md">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm uppercase text-accent-ink tracking-wider">
            {theme === 'light' ? project.typeLine.replace(/^\[|\]$/g, '') : project.typeLine}
          </span>
          <div className="flex flex-wrap items-center gap-2.5">
            {theme === 'light' && (
              <span
                aria-hidden="true"
                className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-white border border-neutral-300 font-display text-lg font-bold leading-none ${
                  PLAYING_CARD_SUITS[project.cardSuit].inkClass
                }`}
              >
                {project.cardRank}
                {PLAYING_CARD_SUITS[project.cardSuit].symbol}
              </span>
            )}
            <h3
              id="project-modal-title"
              className="font-display text-headline-md sm:text-headline-lg uppercase text-on-surface"
            >
              {project.title}
            </h3>
            {theme === 'dark' && (
              <div className="hidden sm:flex items-center gap-1 ml-1">
                {Array.from({ length: project.level }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-3.5 h-3.5 text-amber-400 fill-amber-400"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1.5 font-label text-label-sm text-on-surface-variant uppercase">
                  LVL {project.level}/10
                </span>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes do projeto"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container dark:bg-surface-container-high border border-outline text-on-surface-variant hover:border-accent-ink hover:text-accent-ink transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </header>

      <div className="p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
        {/* 1. BANNER CENTRAL COM CARROSSEL + SETAS */}
        <section
          aria-roledescription="carousel"
          aria-label={`Galeria de imagens de ${project.title}`}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="relative w-full rounded-xl bg-surface-container dark:bg-surface-container-low border border-outline overflow-hidden select-none group"
        >
          {/* Faixa deslizante das imagens */}
          <div className="relative h-64 sm:h-80 md:h-[24rem] lg:h-[26rem] w-full overflow-hidden">
            <div
              style={{ transform: `translate3d(-${safeSlideIndex * 100}%, 0, 0)` }}
              className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            >
              {slides.map((slide, index) => {
                const isSticker =
                  slide.src.includes('/stickers') || slide.src.includes('contact-')
                const isContainedArt = !isSticker && slide.fit === 'contain'
                return (
                  <div
                    key={`${slide.src}-${index}`}
                    aria-hidden={index !== safeSlideIndex}
                    className="w-full h-full shrink-0 flex items-center justify-center bg-surface dark:bg-[#0B0C0F] bg-tech-grid relative overflow-hidden"
                  >
                    {isContainedArt && (
                      <img
                        src={slide.src}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-45"
                      />
                    )}
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className={`relative z-10 w-full h-full ${
                        isSticker
                          ? 'object-contain p-6 sm:p-10 drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]'
                          : isContainedArt
                            ? 'object-contain'
                            : 'object-cover object-center'
                      }`}
                    />
                  </div>
                )
              })}
            </div>

            {/* Gradiente inferior sutil para leitura da legenda */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
            />

            {/* Setas Laterais para o Usuário Passar */}
            {totalSlides > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Imagem anterior do banner"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-container-low/90 dark:bg-surface-container/90 backdrop-blur-md border border-outline text-on-surface flex items-center justify-center shadow-lg transition-all duration-150 hover:scale-105 hover:border-accent-ink hover:text-accent-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Próxima imagem do banner"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-container-low/90 dark:bg-surface-container/90 backdrop-blur-md border border-outline text-on-surface flex items-center justify-center shadow-lg transition-all duration-150 hover:scale-105 hover:border-accent-ink hover:text-accent-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}

            {/* Legenda + Contador + Bolinhas de Paginação */}
            <div className="absolute inset-x-4 bottom-3 z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15">
                <span className="font-label text-label-sm text-[#D4FF1E] font-semibold tabular-nums">
                  0{safeSlideIndex + 1}/0{totalSlides}
                </span>
                <span className="font-label text-label-sm uppercase text-[#F2F0F4] tracking-wide">
                  {currentSlide?.caption}
                </span>
              </div>

              {totalSlides > 1 && (
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15">
                  {slides.map((slide, idx) => {
                    const isCurrent = idx === safeSlideIndex
                    return (
                      <button
                        key={`${slide.caption}-${idx}`}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Ir para slide ${idx + 1} de ${totalSlides}`}
                        aria-current={isCurrent ? 'true' : undefined}
                        className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                          isCurrent
                            ? 'w-6 bg-[#D4FF1E]'
                            : 'w-2 bg-white/40 hover:bg-white/75'
                        }`}
                      />
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 2. TAGS DAS STACKS UTILIZADAS (Logo abaixo do banner) */}
        <section
          aria-label="Tecnologias utilizadas"
          className="flex flex-wrap items-center gap-2 pb-gutter-md border-b border-outline-variant dark:border-outline"
        >
          <span className="inline-flex items-center gap-1.5 mr-1 font-label text-label-sm uppercase text-on-surface-variant tracking-wider">
            <Layers className="w-3.5 h-3.5 text-accent-ink" aria-hidden="true" />
            <span>STACKS:</span>
          </span>

          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3.5 py-1 rounded-full bg-surface-container dark:bg-surface-container-high border border-outline font-label text-label-sm sm:text-label-md text-on-surface uppercase tracking-wide"
            >
              {tech}
            </span>
          ))}
        </section>

        {/* 3. TEXTO DA EXPERIÊNCIA / PROJETO + MÉTRICAS & DESTAQUES */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Coluna Principal: Narrativa sobre a Experiência e o Projeto */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm uppercase text-accent-ink tracking-wider">
                SOBRE O PROJETO &amp; EXPERIÊNCIA
              </span>
              <p className="font-body text-body-lg text-on-surface leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {project.experienceStory.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-body text-body-md text-on-surface-variant leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Coluna Lateral: Métricas + Destaques Técnicos */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-md rounded-lg bg-surface-container/60 dark:bg-surface-container-low border border-outline p-gutter-md">
            <div className="grid grid-cols-2 gap-gutter-sm">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-md bg-surface-container-low dark:bg-surface-container border border-outline px-3 py-2.5"
                >
                  <span className="block font-label text-label-sm text-on-surface-variant uppercase">
                    {metric.label}
                  </span>
                  <span className="font-headline text-headline-md text-accent-ink tabular-nums">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2.5 pt-1">
              <span className="font-label text-label-sm uppercase text-on-surface tracking-wider">
                DESTAQUES DE ARQUITETURA
              </span>
              <ul className="flex flex-col gap-2">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant leading-snug"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-success dark:text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        {/* Rodapé de Ações */}
        <footer className="pt-gutter-md border-t border-outline-variant dark:border-outline flex flex-wrap items-center justify-end gap-gutter-sm">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-surface-container dark:bg-surface-container-high border border-outline text-on-surface font-label text-label-md uppercase hover:border-accent-ink hover:text-accent-ink transition-colors"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span>CÓDIGO FONTE</span>
          </a>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center justify-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary border border-on-surface dark:border-transparent font-label text-label-md uppercase hover:opacity-90 transition-opacity"
          >
            <span>ACESSAR DEMO</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </div>
  )
}

export function ProjectModal({ project, theme, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      dialog.showModal()
    } else if (!project && dialog.open) {
      dialog.close()
    }
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose()
        }
      }}
      aria-labelledby="project-modal-title"
      className="m-auto w-[calc(100%-1.5rem)] sm:w-[calc(100%-3rem)] max-w-5xl max-h-[92dvh] rounded-xl bg-surface-container-low dark:bg-surface-container border border-outline text-on-surface p-0 shadow-2xl overflow-hidden open:flex open:flex-col open:animate-card-deal"
    >
      {project && (
        <ProjectModalContent
          key={project.id}
          project={project}
          theme={theme}
          onClose={onClose}
        />
      )}
    </dialog>
  )
}
