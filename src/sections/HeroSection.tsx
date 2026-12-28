import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Coffee, Crosshair, Sparkles, Star, Swords } from 'lucide-react'
import { HERO_PROFILE } from '../data/profile'
import type { ThemeMode } from '../types/portfolio'
import { EyebrowChip } from '../components/ui/EyebrowChip'
import { KineticHeadline } from '../components/ui/KineticHeadline'
import { Reveal } from '../components/ui/Reveal'
import { SectionWrapper } from '../components/ui/SectionWrapper'

type DarkHeroClass = 'mage' | 'warrior' | 'archer'

const DARK_CLASS_CYCLE: readonly DarkHeroClass[] = ['mage', 'warrior', 'archer']

interface HeroSectionProps {
  readonly theme: ThemeMode
  readonly introOffsetMs?: number
}

export function HeroSection({ theme, introOffsetMs = 0 }: HeroSectionProps) {
  const [darkClass, setDarkClass] = useState<DarkHeroClass>('mage')
  const [morphCount, setMorphCount] = useState(0)

  const isLight = theme === 'light'
  const isMage = !isLight && darkClass === 'mage'
  const isWarrior = !isLight && darkClass === 'warrior'
  const isArcher = !isLight && darkClass === 'archer'

  const handleHeroArtworkClick = () => {
    if (!isLight) {
      setDarkClass((prev) => {
        const nextIndex = (DARK_CLASS_CYCLE.indexOf(prev) + 1) % DARK_CLASS_CYCLE.length
        return DARK_CLASS_CYCLE[nextIndex] ?? 'mage'
      })
    }
    setMorphCount((prev) => prev + 1)
  }

  return (
    <SectionWrapper id="hero">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-center">
        {/* Coluna Esquerda — Manifesto & CTAs com entrada coreografada */}
        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg relative z-20">
          <Reveal variant="fade-down" delayMs={introOffsetMs + 40}>
            <EyebrowChip label={HERO_PROFILE.eyebrow} />
          </Reveal>

          <KineticHeadline
            as="h1"
            text={HERO_PROFILE.headline}
            baseDelayMs={introOffsetMs + 110}
            staggerMs={70}
            className="font-display text-display-xl-mobile sm:text-display-lg md:text-display-xl uppercase text-on-surface text-balance"
          />

          <Reveal variant="fade-up" delayMs={introOffsetMs + 280}>
            <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {HERO_PROFILE.bio}
            </p>
          </Reveal>

          <Reveal variant="fade-up" delayMs={introOffsetMs + 370} className="w-full sm:w-auto">
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md">
              <a
                href="#projects"
                className="group btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-primary text-on-primary border border-on-surface dark:border-transparent font-label text-label-lg uppercase tracking-wider transition-all duration-150 ease-state-change hover:opacity-95 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
              >
                <span>{HERO_PROFILE.primaryCtaLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={HERO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-surface-container-low dark:bg-surface-container text-on-surface border border-outline font-label text-label-lg uppercase tracking-wider transition-all duration-150 ease-state-change hover:border-accent-ink hover:text-accent-ink hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
              >
                <span>{HERO_PROFILE.secondaryCtaLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          {/* Strip de Tags Técnicas com Stagger */}
          <div className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm pt-gutter-xs">
            {HERO_PROFILE.skillTags.map((tag, idx) => (
              <Reveal
                key={tag.label}
                variant="scale-pop"
                delayMs={introOffsetMs + 440 + idx * 45}
                durationMs={520}
              >
                <span
                  className={`inline-flex items-center gap-1.5 px-3 sm:px-gutter-md py-1 rounded-full border font-label text-label-sm sm:text-label-md uppercase transition-transform duration-150 hover:-translate-y-0.5 ${
                    tag.featured
                      ? 'bg-primary border-on-surface text-on-primary dark:bg-surface-container dark:border-outline dark:text-on-surface'
                      : 'bg-surface-container-low dark:bg-surface-container border-outline text-on-surface-variant'
                  }`}
                >
                  {tag.featured && (
                    <Star
                      className="w-3 h-3 text-on-primary fill-on-primary dark:text-primary dark:fill-primary shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span>{tag.label}</span>
                </span>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Coluna Direita — Arte Die-Cut (Light: Human Dev | Dark: Mago -> Guerreiro -> Arqueiro) */}
        <Reveal
          variant="slide-right"
          delayMs={introOffsetMs + 180}
          durationMs={820}
          className="lg:col-span-6 flex flex-col items-center justify-center relative"
        >
          {/* Aura Ambiente Dinâmica */}
          <div
            aria-hidden="true"
            className={`absolute w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full blur-3xl pointer-events-none transition-colors duration-500 ${
              isLight
                ? 'bg-primary/25'
                : isWarrior
                  ? 'bg-copper/20'
                  : isArcher
                    ? 'bg-emerald-500/20'
                    : 'bg-primary/12'
            }`}
          />

          {/* Onda de Choque ao alternar classe */}
          {morphCount > 0 && (
            <div
              key={`shockwave-${morphCount}-${theme}`}
              aria-hidden="true"
              className={`absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border-2 pointer-events-none animate-hero-shockwave ${
                isLight
                  ? 'border-on-surface/50 shadow-[0_0_25px_rgba(212,255,30,0.6)]'
                  : isWarrior
                    ? 'border-copper shadow-[0_0_35px_#B86B43]'
                    : isArcher
                      ? 'border-emerald-400 shadow-[0_0_35px_#34D399]'
                      : 'border-primary shadow-[0_0_35px_#D4FF1E]'
              }`}
            />
          )}

          <button
            type="button"
            onClick={handleHeroArtworkClick}
            aria-label={
              isLight
                ? 'Arte modo claro: Desenvolvedor Modo Diurno'
                : isWarrior
                  ? 'Classe atual: Guerreiro do Código. Clique para mudar para Arqueiro do Código'
                  : isArcher
                    ? 'Classe atual: Arqueiro do Código. Clique para mudar para Mago do Código'
                    : 'Classe atual: Mago do Código. Clique para mudar para Guerreiro do Código'
            }
            className="animate-float-gentle group relative z-10 w-full max-w-[26rem] sm:max-w-[32rem] lg:max-w-[38rem] xl:max-w-[42rem] lg:-my-4 xl:-mr-6 grid place-items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink rounded-2xl select-none"
          >
            {/* 1. Arte Modo Claro: normal_dev_hero.png */}
            <img
              src={HERO_PROFILE.lightArtworkSrc}
              alt={HERO_PROFILE.lightArtworkAlt}
              className={`[grid-area:1/1] w-auto max-w-full max-h-[40vh] sm:max-h-[48vh] lg:max-h-[60vh] object-contain scale-[1.06] sm:scale-[1.1] transition-all duration-300 ease-card-lift group-hover:scale-[1.13] drop-shadow-[0_4px_10px_rgba(18,19,22,0.16)] drop-shadow-[0_18px_32px_rgba(18,19,22,0.16)] ${
                isLight
                  ? 'animate-hero-morph z-10'
                  : 'opacity-0 scale-95 pointer-events-none z-0'
              }`}
            />

            {/* 2. Modo Escuro — Classe 1: Mago (skull_mage_hero.png) */}
            <img
              src={HERO_PROFILE.artworkSrc}
              alt={HERO_PROFILE.artworkAlt}
              fetchPriority="high"
              className={`[grid-area:1/1] w-auto max-w-full max-h-[40vh] sm:max-h-[48vh] lg:max-h-[60vh] object-contain scale-[1.06] sm:scale-[1.1] transition-all duration-300 ease-card-lift group-hover:scale-[1.13] drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] ${
                isMage
                  ? morphCount > 0
                    ? 'animate-hero-morph z-10'
                    : 'opacity-100 z-10'
                  : 'opacity-0 scale-95 pointer-events-none z-0'
              }`}
            />

            {/* 3. Modo Escuro — Classe 2: Guerreiro (skull_warrior_hero.png) */}
            <img
              src={HERO_PROFILE.alternateArtworkSrc}
              alt={HERO_PROFILE.alternateArtworkAlt}
              className={`[grid-area:1/1] w-auto max-w-full max-h-[40vh] sm:max-h-[48vh] lg:max-h-[60vh] object-contain scale-[1.06] sm:scale-[1.1] transition-all duration-300 ease-card-lift group-hover:scale-[1.13] drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] ${
                isWarrior
                  ? 'animate-hero-morph z-10'
                  : 'opacity-0 scale-95 pointer-events-none z-0'
              }`}
            />

            {/* 4. Modo Escuro — Classe 3: Arqueiro (skull_archer_hero.png) */}
            <img
              src={HERO_PROFILE.archerArtworkSrc}
              alt={HERO_PROFILE.archerArtworkAlt}
              className={`[grid-area:1/1] w-auto max-w-full max-h-[40vh] sm:max-h-[48vh] lg:max-h-[60vh] object-contain scale-[1.06] sm:scale-[1.1] transition-all duration-300 ease-card-lift group-hover:scale-[1.13] drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] ${
                isArcher
                  ? 'animate-hero-morph z-10'
                  : 'opacity-0 scale-95 pointer-events-none z-0'
              }`}
            />

            {/* Badge HUD de Classe / Modo */}
            <span
              className={`mt-1 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-surface-container-low/95 dark:bg-surface-container/95 backdrop-blur-sm border font-label text-label-sm uppercase tracking-wider transition-colors duration-200 shadow-sm ${
                isLight
                  ? 'border-outline text-on-surface-variant group-hover:border-on-surface group-hover:text-on-surface'
                  : isWarrior
                    ? 'border-copper text-copper group-hover:border-primary group-hover:text-primary'
                    : isArcher
                      ? 'border-emerald-400 text-emerald-400 group-hover:border-primary group-hover:text-primary'
                      : 'border-outline text-on-surface-variant group-hover:border-primary group-hover:text-primary'
              }`}
            >
              {isLight ? (
                <Coffee className="w-3.5 h-3.5 text-on-surface" aria-hidden="true" />
              ) : isWarrior ? (
                <Swords className="w-3.5 h-3.5 text-copper group-hover:text-primary" aria-hidden="true" />
              ) : isArcher ? (
                <Crosshair className="w-3.5 h-3.5 text-emerald-400 group-hover:text-primary" aria-hidden="true" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              )}
              <span>
                {isLight
                  ? 'MODO DIURNO // CÓDIGO LIMPO'
                  : isWarrior
                    ? 'CLASSE: GUERREIRO // CLIQUE PARA MUDAR'
                    : isArcher
                      ? 'CLASSE: ARQUEIRO // CLIQUE PARA MUDAR'
                      : 'CLASSE: MAGO // CLIQUE PARA MUDAR'}
              </span>
            </span>
          </button>
        </Reveal>
      </div>

      {/* Indicador Role para Explorar */}
      <Reveal variant="fade-up" delayMs={introOffsetMs + 560} className="mt-6 lg:mt-8 flex justify-center">
        <a
          href="#stack"
          className="group inline-flex flex-col items-center gap-1 px-gutter-lg py-gutter-sm rounded-lg bg-surface-container-low border border-outline hover:border-accent-ink transition-all duration-150 ease-state-change hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
        >
          <span className="font-label text-label-md uppercase text-on-surface flex items-center gap-1.5">
            <span>ROLE PARA EXPLORAR</span>
            <ArrowDown className="w-3.5 h-3.5 text-accent-ink animate-bounce" aria-hidden="true" />
          </span>
          <span className="font-label text-label-sm uppercase text-on-surface-variant tracking-widest">
            GH / LI / TW / BE
          </span>
        </a>
      </Reveal>
    </SectionWrapper>
  )
}
