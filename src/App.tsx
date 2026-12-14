import { SECTION_IDS } from './data/navigation'
import { useActiveSection } from './hooks/useActiveSection'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { StacksSection } from './sections/StacksSection'

export function App() {
  const activeSection = useActiveSection(SECTION_IDS)

  return (
    <div className="min-h-screen bg-surface bg-tech-grid relative flex flex-col">
      <Header activeSection={activeSection} />

      <main className="flex-1">
        <HeroSection />
        <StacksSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
