import { useEffect, useRef } from 'react'
import { ArrowUpRight, CheckCircle2, Code2, Star, X } from 'lucide-react'
import { PLAYING_CARD_SUITS } from '../../data/projects'
import type { Project, ThemeMode } from '../../types/portfolio'

interface ProjectModalProps {
  readonly project: Project | null
  readonly theme: ThemeMode
  readonly onClose: () => void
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
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-lg bg-surface-container-low dark:bg-surface-container border border-outline text-on-surface p-0 shadow-2xl open:flex open:flex-col open:animate-card-deal"
    >
      {project && (
        <div className="p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
          <header className="flex items-start justify-between gap-gutter-md border-b border-outline-variant dark:border-outline pb-gutter-md">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm uppercase text-accent-ink tracking-wider">
                {theme === 'light'
                  ? project.typeLine.replace(/^\[|\]$/g, '')
                  : project.typeLine}
              </span>
              <div className="flex items-center gap-2.5">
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
                  className="font-display text-headline-lg uppercase text-on-surface"
                >
                  {project.title}
                </h3>
              </div>
              {theme === 'dark' && (
                <div className="flex items-center gap-1 pt-0.5">
                  {Array.from({ length: project.level }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-3.5 h-3.5 text-amber-400 fill-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 font-label text-label-sm text-on-surface-variant uppercase">
                    LVL {project.level}/10
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do projeto"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container dark:bg-surface-container-high border border-outline text-on-surface-variant hover:border-accent-ink hover:text-accent-ink transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-center">
            <div className="sm:col-span-5 aspect-square rounded-md bg-surface-container dark:bg-surface-container-low border border-outline overflow-hidden flex items-center justify-center">
              <img
                src={
                  theme === 'light' && project.lightArtwork ? project.lightArtwork : project.artwork
                }
                alt={`Ilustração de ${project.title}`}
                className={`w-full h-full ${
                  project.artwork.includes('/stickers') ? 'object-contain p-6' : 'object-cover'
                }`}
              />
            </div>

            <div className="sm:col-span-7 flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                {project.description}
              </p>

              <div className="grid grid-cols-2 gap-gutter-sm">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded bg-surface-container dark:bg-surface-container-low border border-outline px-3 py-2"
                  >
                    <span className="block font-label text-label-sm text-on-surface-variant uppercase">
                      {metric.label}
                    </span>
                    <span className="font-headline text-title-md text-accent-ink tabular-nums">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase text-on-surface">
              DESTAQUES DE ARQUITETURA
            </span>
            <ul className="flex flex-col gap-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 font-body text-body-sm text-on-surface-variant"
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

          <div className="flex flex-wrap items-center gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full bg-surface-container dark:bg-surface-container-high border border-outline font-label text-label-sm text-on-surface uppercase"
              >
                {tech}
              </span>
            ))}
          </div>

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
              className="inline-flex items-center justify-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary border border-on-surface dark:border-transparent font-label text-label-md uppercase hover:opacity-90 transition-opacity"
            >
              <span>ACESSAR DEMO</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </footer>
        </div>
      )}
    </dialog>
  )
}
