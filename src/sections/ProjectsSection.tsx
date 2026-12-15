import { useState } from 'react'
import { PROJECTS, PROJECT_FILTERS } from '../data/projects'
import type { Project, ProjectCategory } from '../types/portfolio'
import { EyebrowChip } from '../components/ui/EyebrowChip'
import { FilterChip } from '../components/ui/FilterChip'
import { ProjectModal } from '../components/ui/ProjectModal'
import { ProjectTradingCard } from '../components/ui/ProjectTradingCard'
import { SectionWrapper } from '../components/ui/SectionWrapper'

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = useState<ProjectCategory>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects =
    selectedFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(selectedFilter))

  const handleSelectFilter = (category: ProjectCategory) => {
    setSelectedFilter(category)
    document.getElementById('projects')?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <SectionWrapper
      id="projects"
      decorativeContent={
        <div aria-hidden="true" className="hidden 2xl:block pointer-events-none select-none">
          <img
            src="/images/decor/millennium-dev.png"
            alt=""
            className="w-24 h-auto absolute left-6 top-20 -rotate-12 opacity-90 drop-shadow-[0_4px_10px_rgba(18,19,22,0.18)] dark:drop-shadow-none"
          />
          <img
            src="/images/decor/time-to-code.png"
            alt=""
            className="w-28 h-auto absolute right-16 bottom-12 -rotate-6 opacity-90 drop-shadow-[0_4px_10px_rgba(18,19,22,0.18)] dark:drop-shadow-none"
          />
        </div>
      }
    >
      <div className="flex flex-col items-start gap-gutter-sm mb-gutter-lg">
        <EyebrowChip label="PORTFÓLIO // MEU ARSENAL" />

        <div className="flex flex-wrap items-baseline justify-between w-full gap-gutter-md">
          <div className="flex flex-wrap items-baseline gap-gutter-md">
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
              PROJETOS
            </h2>
            <span className="font-label text-label-sm sm:text-label-md uppercase text-on-surface-variant">
              • {filteredProjects.length} BUILDS // SELECTED WORK •
            </span>
          </div>

          {/* Chips Interativos de Filtro */}
          <div
            className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm"
            role="group"
            aria-label="Filtrar projetos por categoria"
          >
            {PROJECT_FILTERS.map((filter) => (
              <FilterChip
                key={filter.id}
                label={filter.label}
                isActive={selectedFilter === filter.id}
                onClick={() => handleSelectFilter(filter.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Grid Completo de Trading Cards de Projetos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch pb-2">
        {filteredProjects.map((project) => (
          <ProjectTradingCard
            key={project.id}
            project={project}
            onSelect={(picked) => setSelectedProject(picked)}
          />
        ))}
      </div>

      {/* Modal de Detalhes do Projeto */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </SectionWrapper>
  )
}
