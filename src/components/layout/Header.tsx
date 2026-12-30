import { useEffect, useState } from 'react'
import { Code2, Menu, Moon, Sparkles, Sun, X } from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation'
import { HERO_PROFILE } from '../../data/profile'
import type { SectionId, ThemeMode } from '../../types/portfolio'

interface HeaderProps {
  readonly activeSection: SectionId
  readonly activeIndex: number
  readonly totalSections: number
  readonly theme: ThemeMode
  readonly onToggleTheme: () => void
}

export function Header({
  activeSection,
  activeIndex,
  totalSections,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const isDark = theme === 'dark'
  const progressRatio = totalSections > 0 ? (activeIndex + 1) / totalSections : 0.25

  useEffect(() => {
    if (!isMobileMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMobileMenuOpen])

  return (
    <header className="animate-header-enter fixed top-0 inset-x-0 z-50 bg-surface/94 backdrop-blur-md border-b border-outline-variant transition-colors duration-200">
      {/* Skip Link de Acessibilidade para navegação por teclado */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-on-primary focus:font-label focus:text-label-md"
      >
        Pular para o conteúdo
      </a>

      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        {/* Marca Liborio//Dev */}
        <a
          href="#hero"
          onClick={() => setIsMobileMenuOpen(false)}
          className="group inline-flex items-center gap-gutter-sm text-on-surface hover:opacity-85 dark:hover:text-primary transition-all duration-120 ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink rounded"
        >
          {isDark ? (
            <Code2
              className="w-5 h-5 text-primary shrink-0 transition-transform duration-300 group-hover:-rotate-12"
              aria-hidden="true"
            />
          ) : (
            <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-primary text-on-primary border border-on-surface/20 shrink-0 transition-transform duration-300 group-hover:-rotate-6">
              <Code2 className="w-4 h-4" aria-hidden="true" />
            </span>
          )}
          <span className="font-headline text-title-md sm:text-headline-md tracking-wide">
            {HERO_PROFILE.brandName}
          </span>
          <Sparkles
            className="w-4 h-4 text-on-surface hidden sm:inline-block transition-transform duration-300 group-hover:rotate-45"
            aria-hidden="true"
          />
        </a>

        {/* Navegação Desktop com Scroll Spy ativo */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 font-label text-label-md uppercase tracking-wider transition-colors duration-120 ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink rounded ${
                  isActive
                    ? 'text-accent-ink font-semibold after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-0.5 after:bg-on-surface dark:after:bg-primary after:rounded-full'
                    : 'text-on-surface-variant hover:text-accent-ink'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Botão de Alternar Modo Claro/Escuro + CTA + Menu Mobile */}
        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            aria-pressed={!isDark}
            title={isDark ? 'Mudar para Modo Claro' : 'Mudar para Modo Escuro'}
            className="group inline-flex items-center justify-center gap-1.5 h-9 sm:h-auto px-2.5 sm:px-3.5 sm:py-gutter-sm rounded-full bg-surface-container-low dark:bg-surface-container text-on-surface border border-outline hover:border-accent-ink hover:text-accent-ink font-label text-label-sm sm:text-label-md uppercase tracking-wider transition-colors duration-120 ease-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          >
            {isDark ? (
              <>
                <Sun
                  className="w-4 h-4 text-primary shrink-0 transition-transform duration-300 group-hover:rotate-45"
                  aria-hidden="true"
                />
                <span className="hidden lg:inline">CLARO</span>
              </>
            ) : (
              <>
                <Moon
                  className="w-4 h-4 text-on-surface shrink-0 transition-transform duration-300 group-hover:-rotate-12"
                  aria-hidden="true"
                />
                <span className="hidden lg:inline">ESCURO</span>
              </>
            )}
          </button>

          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="btn-shine inline-flex items-center justify-center px-gutter-md py-1.5 sm:py-gutter-sm rounded-full bg-primary text-on-primary border border-on-surface dark:bg-surface-container dark:text-on-surface dark:border-primary font-label text-label-sm sm:text-label-md uppercase tracking-wider transition-all duration-120 ease-state-change hover:opacity-90 dark:hover:bg-primary dark:hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          >
            FALE COMIGO
          </a>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-container-low dark:bg-surface-container text-on-surface border border-outline transition-colors duration-120 ease-state-change hover:border-accent-ink hover:text-accent-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Barra Laser de Progresso entre as 4 Seções */}
      <div aria-hidden="true" className="w-full h-[2px] bg-transparent overflow-hidden">
        <div
          style={{ transform: `scaleX(${progressRatio})` }}
          className="h-full w-full origin-left bg-on-surface dark:bg-primary dark:shadow-[0_0_10px_#16B254] transition-transform duration-500 ease-card-lift"
        />
      </div>

      {/* Menu Mobile Expansível */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegação mobile"
          className="md:hidden border-t border-outline-variant bg-surface-container-low px-gutter-md py-gutter-md flex flex-col gap-gutter-xs shadow-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-gutter-md py-gutter-sm rounded-md font-label text-label-md uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'bg-primary text-on-primary border border-on-surface dark:bg-surface-container-high dark:text-primary dark:border-primary/40'
                    : 'text-on-surface-variant hover:text-accent-ink hover:bg-surface-container'
                }`}
              >
                {item.mobileLabel}
              </a>
            )
          })}
        </nav>
      )}
    </header>
  )
}
