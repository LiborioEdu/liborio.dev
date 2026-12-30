import { Fragment } from 'react'
import { ArrowUp } from 'lucide-react'
import { CONTACT_PROFILE, HERO_PROFILE } from '../../data/profile'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-outline-variant bg-surface-container-low relative z-10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-gutter-md sm:pl-gutter-lg sm:pr-14 md:pl-page-margin md:pr-16 py-gutter-md sm:py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm sm:gap-gutter-md">
        <span className="font-label text-label-md text-on-surface-variant text-center sm:text-left">
          <span className="font-semibold text-on-surface">{HERO_PROFILE.brandName}</span>{' '}
          <span className="uppercase">✦ © {currentYear} — FEITO COM CÓDIGO E CAOS.</span>
        </span>

        <a
          href="#hero"
          className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-on-surface-variant hover:text-accent-ink transition-colors duration-120 ease-state-change focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink rounded"
        >
          <span>SCROLL TO TOP</span>
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        <div className="flex flex-wrap items-center justify-center gap-gutter-sm sm:gap-gutter-md font-label text-label-md uppercase text-on-surface-variant">
          {CONTACT_PROFILE.footerSocials.map((social, index) => {
            const isMailto = social.href.startsWith('mailto:')
            return (
              <Fragment key={social.label}>
                {index > 0 && <span aria-hidden="true">•</span>}
                <a
                  href={social.href}
                  target={isMailto ? undefined : '_blank'}
                  rel={isMailto ? undefined : 'noopener noreferrer'}
                  className="hover:text-accent-ink transition-colors duration-120 ease-state-change"
                >
                  {social.label}
                </a>
              </Fragment>
            )
          })}
        </div>
      </div>
    </footer>
  )
}
