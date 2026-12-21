import { Sparkles } from 'lucide-react'
import { ScrambleText } from './ScrambleText'

interface EyebrowChipProps {
  readonly label: string
}

export function EyebrowChip({ label }: EyebrowChipProps) {
  return (
    <span className="group inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-surface-container-low dark:bg-surface-container border border-outline hover:border-accent-ink text-on-surface-variant font-label text-label-sm sm:text-label-md uppercase tracking-wider transition-colors duration-200">
      <Sparkles
        className="w-3.5 h-3.5 text-accent-ink shrink-0 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110"
        aria-hidden="true"
      />
      <ScrambleText text={label} />
    </span>
  )
}
