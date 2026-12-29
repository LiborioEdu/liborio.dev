import { useCallback, useState } from 'react'
import { SECTION_IDS } from './data/navigation'
import { useFullPageScroll } from './hooks/useFullPageScroll'
import { useTheme } from './hooks/useTheme'
import { Header } from './components/layout/Header'
import { SectionScrollRail } from './components/layout/SectionScrollRail'
import { WelcomeIntro } from './components/layout/WelcomeIntro'
import { ElectricGridBackground } from './components/ui/ElectricGridBackground'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { StacksSection } from './sections/StacksSection'

export function App() {
  const [showIntro, setShowIntro] = useState(true)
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

  const handleIntroFinish = useCallback(() => {
    setShowIntro(false)
  }, [])

  return (
    <div className="h-dvh w-full bg-surface bg-tech-grid relative overflow-hidden transition-colors duration-200">
      <ElectricGridBackground theme={theme} />

      {showIntro && <WelcomeIntro onFinish={handleIntroFinish} />}

      <Header
        activeSection={activeSection}
        activeIndex={activeIndex}
        totalSections={totalSections}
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
        className="relative z-10 h-dvh w-full overflow-y-auto snap-y snap-mandatory no-scrollbar"
      >
        <HeroSection theme={theme} introOffsetMs={showIntro ? 2150 : 0} />
        <StacksSection theme={theme} />
        <ProjectsSection theme={theme} />
        <ContactSection theme={theme} />
      </main>
    </div>
  )
}

export default App
