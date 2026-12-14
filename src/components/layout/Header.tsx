import { useEffect, useState } from 'react'
import { Code2, Menu, Sparkles, X } from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation'
import type { SectionId } from '../../types/portfolio'

interface HeaderProps {
  readonly activeSection: SectionId
}

export function Header({ activeSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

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
    <header className="sticky top-0 z-50 bg-surface/92 backdrop-blur-md border-b border-outline-variant">
      {/* Skip Link de Acessibilidade para navegação por teclado */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-on-primary focus:font-label focus:text-label-md"
      >
        Pular para o conteúdo
      </a>

      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        {/* Marca DEV // STUDIO */}
        <a
          href="#hero"
          onClick={() => setIsMobileMenuOpen(false)}
          className="inline-flex items-center gap-gutter-sm text-on-surface hover:text-primary transition-colors duration-120 ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded"
        >
          <Code2 className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          <span className="font-headline text-title-md sm:text-headline-md uppercase tracking-wide">
            DEV // STUDIO
          </span>
          <Sparkles className="w-4 h-4 text-on-surface hidden sm:inline-block" aria-hidden="true" />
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
                className={`relative py-1 font-label text-label-md uppercase tracking-wider transition-colors duration-120 ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded ${
                  isActive
                    ? 'text-primary after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-0.5 after:bg-primary after:rounded-full'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Ação Direita + Botão Mobile */}
        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md">
          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="inline-flex items-center justify-center px-gutter-md py-1.5 sm:py-gutter-sm rounded-full bg-surface-container text-on-surface border border-primary font-label text-label-sm sm:text-label-md uppercase tracking-wider transition-colors duration-120 ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            GET IN TOUCH
          </a>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container text-on-surface border border-outline transition-colors duration-120 ease-state-change hover:border-primary hover:text-primary cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Mobile Expansível */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegação mobile"
          className="md:hidden border-t border-outline-variant bg-surface-container-low px-gutter-md py-gutter-md flex flex-col gap-gutter-xs"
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
                    ? 'bg-surface-container-high text-primary border border-primary/40'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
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
