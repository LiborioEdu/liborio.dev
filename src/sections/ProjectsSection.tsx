import { useState } from 'react'
import { PROJECTS, PROJECT_FILTERS } from '../data/projects'
import type { Project, ProjectCategory, ThemeMode } from '../types/portfolio'
import { EyebrowChip } from '../components/ui/EyebrowChip'
import { FilterChip } from '../components/ui/FilterChip'
import { KineticHeadline } from '../components/ui/KineticHeadline'
import { ProjectModal } from '../components/ui/ProjectModal'
import { ProjectTradingCard } from '../components/ui/ProjectTradingCard'
import { Reveal } from '../components/ui/Reveal'
import { SectionWrapper } from '../components/ui/SectionWrapper'

interface ProjectsSectionProps {
  readonly theme: ThemeMode
}

export function ProjectsSection({ theme }: ProjectsSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<ProjectCategory>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filteredProjects =
    selectedFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(selectedFilter))

  const revealedBuildsCount = filteredProjects.filter((project) => !project.isFaceDown).length

  const handleSelectFilter = (category: ProjectCategory) => {
    setSelectedFilter(category)
    document.getElementById('projects')?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <SectionWrapper id="projects">
      <div className="flex flex-col items-start gap-gutter-sm mb-gutter-lg">
        <Reveal variant="fade-down" delayMs={40}>
          <EyebrowChip label="PORTFÓLIO // MEU ARSENAL" />
        </Reveal>

        <div className="flex flex-wrap items-baseline justify-between w-full gap-gutter-md">
          <div className="flex flex-wrap items-baseline gap-gutter-md">
            <KineticHeadline
              text="PROJETOS"
              baseDelayMs={90}
              staggerMs={80}
              className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface"
            />
            <Reveal variant="fade-up" delayMs={210}>
              <span className="font-label text-label-sm sm:text-label-md uppercase text-on-surface-variant">
                • {revealedBuildsCount} BUILDS // SELECTED WORK •
              </span>
            </Reveal>
          </div>

          {/* Chips Interativos de Filtro */}
          <Reveal variant="fade-up" delayMs={260}>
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
          </Reveal>
        </div>
      </div>

      {/* Grid Completo de Cartas com entrada coreografada ("Card Deal") */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch pb-2">
        {filteredProjects.map((project, index) => (
          <Reveal
            key={`${selectedFilter}-${project.id}`}
            variant="fade-up"
            delayMs={150 + index * 85}
            durationMs={640}
            className="h-full"
          >
            <ProjectTradingCard
              project={project}
              theme={theme}
              onSelect={(picked) => {
                if (!picked.isFaceDown) {
                  setSelectedProject(picked)
                }
              }}
            />
          </Reveal>
        ))}
      </div>

      {/* Modal de Detalhes do Projeto */}
      <ProjectModal
        project={selectedProject}
        theme={theme}
        onClose={() => setSelectedProject(null)}
      />
    </SectionWrapper>
  )
}
