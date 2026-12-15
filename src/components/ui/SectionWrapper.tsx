import type { ReactNode } from 'react'
import type { SectionId } from '../../types/portfolio'

interface SectionWrapperProps {
  readonly id: SectionId
  readonly children: ReactNode
  readonly withBottomBorder?: boolean
  readonly className?: string
  readonly decorativeContent?: ReactNode
  readonly footerSlot?: ReactNode
}

/**
 * Slide Full-Viewport (100dvh):
 * Cada seção preenche 100% da tela com snap-start + snap-always, impedindo que outra
 * seção invada o quadro. Caso o conteúdo interno seja expandido além da altura da janela,
 * o my-auto evita corte no topo e habilita rolagem interna controlada antes de avançar.
 */
export function SectionWrapper({
  id,
  children,
  withBottomBorder = true,
  className = '',
  decorativeContent,
  footerSlot,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`relative w-full h-dvh snap-start snap-always pt-16 flex flex-col overflow-y-auto overflow-x-hidden thin-scrollbar ${
        withBottomBorder ? 'border-b border-outline-variant' : ''
      } ${className}`}
    >
      {decorativeContent}
      <div className="max-w-7xl w-full mx-auto my-auto px-gutter-md sm:pl-gutter-lg sm:pr-14 md:pl-page-margin md:pr-16 py-4 sm:py-6 relative z-10">
        {children}
      </div>
      {footerSlot}
    </section>
  )
}
