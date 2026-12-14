import { Zap } from 'lucide-react'

interface FilterChipProps {
  readonly label: string
  readonly isActive: boolean
  readonly onClick: () => void
}

export function FilterChip({ label, isActive, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-full border font-label text-label-sm sm:text-label-md uppercase tracking-wide transition-colors duration-120 ease-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
        isActive
          ? 'bg-surface-container-high border-primary text-on-surface'
          : 'bg-surface-container border-outline text-on-surface-variant hover:border-on-surface-variant hover:text-on-surface'
      }`}
    >
      <Zap
        className={`w-3.5 h-3.5 text-primary shrink-0 ${isActive ? 'fill-primary' : ''}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </button>
  )
}
