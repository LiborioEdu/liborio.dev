import { useState } from 'react'
import { Swords } from 'lucide-react'
import { PROJECTS, PROJECT_FILTERS } from '../data/projects'
import type { Project, ProjectCategory } from '../types/portfolio'
import { EyebrowChip } from '../components/ui/EyebrowChip'
import { FilterChip } from '../components/ui/FilterChip'
import { ProjectModal } from '../components/ui/ProjectModal'
import { ProjectTradingCard } from '../components/ui/ProjectTradingCard'
import { SectionWrapper } from '../components/ui/SectionWrapper'

const INITIAL_VISIBLE_COUNT = 3

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<ProjectCategory>('all')
  const [isExpanded, setIsExpanded] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects =
    selectedFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(selectedFilter))

  const visibleProjects =
    selectedFilter === 'all' && !isExpanded
      ? filteredProjects.slice(0, INITIAL_VISIBLE_COUNT)
      : filteredProjects

  const canToggleMore = selectedFilter === 'all' && filteredProjects.length > INITIAL_VISIBLE_COUNT

  return (
    <SectionWrapper
      id="projects"
      className="py-section md:py-section-lg overflow-hidden"
      decorativeContent={
        <div aria-hidden="true" className="hidden 2xl:block pointer-events-none select-none">
          <img
            src="/images/decor/millennium-dev.png"
            alt=""
            className="w-24 h-auto absolute left-6 top-16 -rotate-12 opacity-90"
          />
          <img
            src="/images/decor/time-to-code.png"
            alt=""
            className="w-28 h-auto absolute right-6 bottom-12 -rotate-6 opacity-90"
          />
        </div>
      }
    >
      <div className="flex flex-col items-start gap-gutter-md mb-gutter-xl">
        <EyebrowChip label="PORTFÓLIO // MEU ARSENAL" />

        <div className="flex flex-wrap items-baseline gap-gutter-md">
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
            PROJETOS
          </h2>
          <span className="font-label text-label-sm sm:text-label-md uppercase text-on-surface-variant">
            • RECENT BUILDS // SELECTED WORK •
          </span>
        </div>

        {/* Chips Interativos de Filtro */}
        <div
          className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm pt-gutter-xs"
          role="group"
          aria-label="Filtrar projetos por categoria"
        >
          {PROJECT_FILTERS.map((filter) => (
            <FilterChip
              key={filter.id}
              label={filter.label}
              isActive={selectedFilter === filter.id}
              onClick={() => setSelectedFilter(filter.id)}
            />
          ))}
        </div>
      </div>

      {/* Grid de Trading Cards de Projetos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl lg:gap-gutter-lg items-stretch">
        {visibleProjects.map((project) => (
          <ProjectTradingCard
            key={project.id}
            project={project}
            onSelect={(picked) => setSelectedProject(picked)}
          />
        ))}
      </div>

      {/* Botão Carregar Mais / Mostrar Menos */}
      {canToggleMore && (
        <div className="mt-gutter-xl flex justify-center">
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-surface-container border border-outline text-on-surface-variant font-label text-label-md uppercase tracking-wider hover:border-primary hover:text-primary transition-colors duration-120 ease-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>
              {isExpanded
                ? 'MOSTRAR MENOS PROJETOS'
                : `CARREGAR MAIS PROJETOS (+${filteredProjects.length - INITIAL_VISIBLE_COUNT})`}
            </span>
            <Swords className="w-4 h-4 text-primary" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Modal de Detalhes do Projeto */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </SectionWrapper>
  )
}
