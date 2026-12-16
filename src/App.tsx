import { SECTION_IDS } from './data/navigation'
import { useFullPageScroll } from './hooks/useFullPageScroll'
import { useTheme } from './hooks/useTheme'
import { Header } from './components/layout/Header'
import { SectionScrollRail } from './components/layout/SectionScrollRail'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { StacksSection } from './sections/StacksSection'

export function App() {
  const { theme, toggleTheme } = useTheme()
  const {
    containerRef,
    activeSection,
    activeIndex,
    totalSections,
    goToSection,
    goNext,
    goPrev,
  } = useFullPageScroll(SECTION_IDS)

  return (
    <div className="h-dvh w-full bg-surface bg-tech-grid relative overflow-hidden transition-colors duration-200">
      <Header
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <SectionScrollRail
        activeSection={activeSection}
        activeIndex={activeIndex}
        totalSections={totalSections}
        onSelectSection={goToSection}
        onPrev={goPrev}
        onNext={goNext}
      />

      <main
        ref={containerRef}
        className="h-dvh w-full overflow-y-auto snap-y snap-mandatory no-scrollbar"
      >
        <HeroSection theme={theme} />
        <StacksSection theme={theme} />
        <ProjectsSection theme={theme} />
        <ContactSection theme={theme} />
      </main>
    </div>
  )
}

export default App
