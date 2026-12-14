import { ArrowDown, ArrowUpRight, Star } from 'lucide-react'
import { HERO_PROFILE } from '../data/profile'
import { EyebrowChip } from '../components/ui/EyebrowChip'
import { SectionWrapper } from '../components/ui/SectionWrapper'

export function HeroSection() {
  return (
    <SectionWrapper
      id="hero"
      className="pt-gutter-xl md:pt-section pb-section md:pb-section-lg overflow-hidden"
      decorativeContent={
        <div aria-hidden="true" className="hidden 2xl:block pointer-events-none select-none">
          <img
            src="/images/decor/floppy-skull.png"
            alt=""
            className="w-24 h-auto absolute left-6 top-10 -rotate-12 opacity-90"
          />
          <img
            src="/images/decor/coffee-monster.png"
            alt=""
            className="w-24 h-auto absolute right-6 top-12 rotate-6 opacity-90"
          />
        </div>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Coluna Esquerda — Manifesto & CTAs */}
        <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
          <EyebrowChip label={HERO_PROFILE.eyebrow} />

          <h1 className="font-display text-display-xl-mobile sm:text-display-lg md:text-display-xl uppercase text-on-surface text-balance">
            {HERO_PROFILE.headline}
          </h1>

          <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {HERO_PROFILE.bio}
          </p>

          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider transition-opacity duration-120 ease-state-change hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{HERO_PROFILE.primaryCtaLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={HERO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-surface-container text-on-surface border border-outline font-label text-label-lg uppercase tracking-wider transition-colors duration-120 ease-state-change hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{HERO_PROFILE.secondaryCtaLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Strip de Tags Técnicas */}
          <div className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm pt-gutter-xs">
            {HERO_PROFILE.skillTags.map((tag) => (
              <span
                key={tag.label}
                className={`inline-flex items-center gap-1.5 px-3 sm:px-gutter-md py-1 rounded-full bg-surface-container border border-outline font-label text-label-sm sm:text-label-md uppercase ${
                  tag.featured ? 'text-on-surface' : 'text-on-surface-variant'
                }`}
              >
                {tag.featured && (
                  <Star className="w-3 h-3 text-primary fill-primary shrink-0" aria-hidden="true" />
                )}
                <span>{tag.label}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Coluna Direita — Arte Die-Cut Principal */}
        <div className="lg:col-span-6 flex items-center justify-center relative">
          <div
            aria-hidden="true"
            className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-primary/8 blur-3xl pointer-events-none"
          />
          <img
            src={HERO_PROFILE.artworkSrc}
            alt={HERO_PROFILE.artworkAlt}
            fetchPriority="high"
            className="relative z-10 w-full max-w-sm sm:max-w-md lg:max-w-lg h-auto object-contain drop-shadow-[0_18px_38px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-card-lift hover:scale-[1.02]"
          />
        </div>
      </div>

      {/* Indicador Scroll to Explore */}
      <div className="mt-12 md:mt-section flex justify-center">
        <a
          href="#stack"
          className="inline-flex flex-col items-center gap-1 px-gutter-lg py-gutter-sm rounded-lg bg-surface-container-low border border-outline hover:border-primary transition-colors duration-120 ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="font-label text-label-md uppercase text-on-surface flex items-center gap-1.5">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="w-3.5 h-3.5 text-primary animate-bounce" aria-hidden="true" />
          </span>
          <span className="font-label text-label-sm uppercase text-on-surface-variant tracking-widest">
            GH / LI / TW / BE
          </span>
        </a>
      </div>
    </SectionWrapper>
  )
}
