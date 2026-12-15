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
      className={`inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-full border font-label text-label-sm sm:text-label-md uppercase tracking-wide transition-colors duration-120 ease-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink ${
        isActive
          ? 'bg-primary border-on-surface text-on-primary dark:bg-surface-container-high dark:border-primary dark:text-on-surface'
          : 'bg-surface-container-low dark:bg-surface-container border-outline text-on-surface-variant hover:border-on-surface dark:hover:border-on-surface-variant hover:text-on-surface'
      }`}
    >
      <Zap
        className={`w-3.5 h-3.5 shrink-0 ${
          isActive
            ? 'text-on-primary fill-on-primary dark:text-primary dark:fill-primary'
            : 'text-on-surface dark:text-primary'
        }`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </button>
  )
}
