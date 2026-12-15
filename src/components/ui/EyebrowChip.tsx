import { Sparkles } from 'lucide-react'

interface EyebrowChipProps {
  readonly label: string
}

export function EyebrowChip({ label }: EyebrowChipProps) {
  return (
    <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-surface-container-low dark:bg-surface-container border border-outline text-on-surface-variant font-label text-label-sm sm:text-label-md uppercase tracking-wider">
      <Sparkles className="w-3.5 h-3.5 text-accent-ink shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  )
}
