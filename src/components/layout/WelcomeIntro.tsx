import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { ElectricGridBackground } from '../ui/ElectricGridBackground'

interface WelcomeIntroProps {
  readonly onFinish: () => void
}

const EXIT_START_MS = 2250
const TOTAL_DURATION_MS = 2900

/**
 * Tela de abertura rápida (< 2s):
 * Fundo preto com a mesma malha técnica quadriculada da landing page,
 * frase central de boas-vindas e saída em cortina vertical revelando o Hero.
 */
export function WelcomeIntro({ onFinish }: WelcomeIntroProps) {
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setIsExiting(true)
    }, EXIT_START_MS)

    const finishTimer = window.setTimeout(() => {
      onFinish()
    }, TOTAL_DURATION_MS)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(finishTimer)
    }
  }, [onFinish])

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Bem-vindo ao Liborio//Dev"
      onClick={() => {
        setIsExiting(true)
        window.setTimeout(onFinish, 350)
      }}
      style={{
        transitionDuration: '650ms',
        transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)',
      }}
      className={`fixed inset-0 z-[100] bg-intro-grid flex flex-col items-center justify-center px-6 select-none transition-[transform,opacity] will-change-transform ${
        isExiting
          ? '-translate-y-full motion-reduce:translate-y-0 motion-reduce:opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Raios elétricos percorrendo as linhas do grid na intro */}
      <ElectricGridBackground theme="dark" />

      {/* Brilho central discreto sob a frase */}
      <div
        aria-hidden="true"
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#D4FF1E]/6 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 flex flex-col items-center text-center gap-4">
        {/* Micro-tag superior */}
        <div className="overflow-hidden">
          <span
            style={{ animationDelay: '80ms' }}
            className="animate-intro-word inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#14161A] border border-[#32363E] font-label text-label-sm uppercase tracking-widest text-[#A0A4AD]"
          >
            <Sparkles className="w-3 h-3 text-[#D4FF1E]" aria-hidden="true" />
            <span>SISTEMA PRONTO // INICIANDO</span>
          </span>
        </div>

        {/* Frase Central de Welcome */}
        <div className="overflow-hidden py-1">
          <p
            style={{ animationDelay: '200ms' }}
            className="animate-intro-word font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F2F0F4]"
          >
            BEM-VINDO AO{' '}
            <span className="text-[#F2F0F4]">LIBORIO</span>
            <span className="text-[#D4FF1E]">//</span>
            <span className="text-[#F2F0F4]">DEV</span>
          </p>
        </div>

        {/* Subtítulo técnico + Barra rápida de progresso */}
        <div className="overflow-hidden">
          <span
            style={{ animationDelay: '340ms' }}
            className="animate-intro-word inline-block font-label text-label-sm sm:text-label-md uppercase tracking-widest text-[#A0A4AD]"
          >
            CONSTRUINDO PRODUTOS DIGITAIS DE VERDADE
            <span
              aria-hidden="true"
              className="inline-block w-1.5 h-3 bg-[#D4FF1E] ml-1.5 align-middle animate-cursor-blink"
            />
          </span>
        </div>

        <div
          aria-hidden="true"
          className="mt-1 w-36 sm:w-44 h-[2px] rounded-full bg-[#22252A] overflow-hidden"
        >
          <div className="h-full w-full origin-left bg-[#D4FF1E] shadow-[0_0_10px_#D4FF1E] animate-intro-progress" />
        </div>
      </div>
    </div>
  )
}
