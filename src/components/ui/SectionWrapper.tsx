import type { ReactNode } from 'react'
import type { SectionId } from '../../types/portfolio'

interface SectionWrapperProps {
  readonly id: SectionId
  readonly children: ReactNode
  readonly withBottomBorder?: boolean
  readonly className?: string
  readonly decorativeContent?: ReactNode
}

export function SectionWrapper({
  id,
  children,
  withBottomBorder = true,
  className = '',
  decorativeContent,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-16 ${
        withBottomBorder ? 'border-b border-outline-variant' : ''
      } ${className}`}
    >
      {decorativeContent}
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-page-margin relative z-10">
        {children}
      </div>
    </section>
  )
}
