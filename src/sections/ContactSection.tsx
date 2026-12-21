import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  Send,
  Terminal,
} from 'lucide-react'
import { CONTACT_PROFILE, HERO_PROFILE } from '../data/profile'
import type { SocialIconName, ThemeMode } from '../types/portfolio'
import { Footer } from '../components/layout/Footer'
import { EyebrowChip } from '../components/ui/EyebrowChip'
import { KineticHeadline } from '../components/ui/KineticHeadline'
import { Reveal } from '../components/ui/Reveal'
import { SectionWrapper } from '../components/ui/SectionWrapper'

type FormStatus = 'idle' | 'error' | 'sent'

interface ContactSectionProps {
  readonly theme: ThemeMode
}

function renderChannelIcon(icon: SocialIconName) {
  switch (icon) {
    case 'github':
      return <Terminal className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
    case 'linkedin':
      return <Briefcase className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
    case 'message':
      return <MessageSquare className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
    case 'send':
      return <Send className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
    default:
      return <Mail className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
  }
}

export function ContactSection({ theme }: ContactSectionProps) {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const isLight = theme === 'light'
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [formStatus, setFormStatus] = useState<FormStatus>('idle')
  const [errorText, setErrorText] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2500)
    } catch {
      window.location.href = `mailto:${CONTACT_PROFILE.email}`
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!name.trim() || !email.includes('@') || message.trim().length < 10) {
      setFormStatus('error')
      setErrorText('Preencha nome, um e-mail válido e uma mensagem com pelo menos 10 caracteres.')
      return
    }

    const subject = encodeURIComponent(`[${HERO_PROFILE.brandName}] Novo contato de ${name.trim()}`)
    const body = encodeURIComponent(
      `Nome: ${name.trim()}\nE-mail: ${email.trim()}\n\nMensagem:\n${message.trim()}`,
    )

    setFormStatus('sent')
    setErrorText('')
    window.location.href = `mailto:${CONTACT_PROFILE.email}?subject=${subject}&body=${body}`
  }

  return (
    <SectionWrapper
      id="contact"
      withBottomBorder={false}
      footerSlot={<Footer />}
    >
      <div className="flex flex-col items-start gap-gutter-sm mb-gutter-lg">
        <Reveal variant="fade-down" delayMs={40}>
          <EyebrowChip label={CONTACT_PROFILE.eyebrow} />
        </Reveal>

        <KineticHeadline
          text={CONTACT_PROFILE.headline}
          baseDelayMs={95}
          staggerMs={70}
          className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Coluna Esquerda — Mesa Retro com Slide-Left + Levitação Suave */}
        <Reveal
          variant="slide-left"
          delayMs={180}
          durationMs={800}
          className="lg:col-span-5 grid place-items-center relative"
        >
          <div
            aria-hidden="true"
            className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-primary/20 dark:bg-primary/8 blur-3xl pointer-events-none"
          />

          <div className="animate-float-gentle grid place-items-center w-full">
            <img
              src={CONTACT_PROFILE.artworkSrc}
              alt={CONTACT_PROFILE.artworkAlt}
              loading="lazy"
              className={`[grid-area:1/1] relative z-10 w-full max-w-sm sm:max-w-md lg:max-w-lg h-auto object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.68)] transition-all duration-300 ease-card-lift hover:scale-[1.03] ${
                !isLight
                  ? 'animate-hero-morph opacity-100'
                  : 'opacity-0 scale-95 pointer-events-none'
              }`}
            />

            <img
              src={CONTACT_PROFILE.lightArtworkSrc}
              alt={CONTACT_PROFILE.lightArtworkAlt}
              loading="lazy"
              className={`[grid-area:1/1] relative z-10 w-full max-w-sm sm:max-w-md lg:max-w-lg h-auto object-contain drop-shadow-[0_4px_10px_rgba(18,19,22,0.16)] drop-shadow-[0_16px_30px_rgba(18,19,22,0.18)] transition-all duration-300 ease-card-lift hover:scale-[1.03] ${
                isLight
                  ? 'animate-hero-morph opacity-100'
                  : 'opacity-0 scale-95 pointer-events-none'
              }`}
            />
          </div>
        </Reveal>

        {/* Coluna Direita — Card Elevado de Contato com Slide-Right */}
        <Reveal
          variant="slide-right"
          delayMs={260}
          durationMs={800}
          className="lg:col-span-7"
        >
          <article className="rounded-lg bg-surface-container-low dark:bg-surface-container border border-outline p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg shadow-xs dark:shadow-none">
            <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-md sm:text-headline-md uppercase text-on-surface">
                {CONTACT_PROFILE.cardTitle}
              </h3>

              <span className="inline-flex items-center gap-1.5 font-label text-label-sm sm:text-label-md uppercase text-success font-semibold">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
                </span>
                <span>{CONTACT_PROFILE.statusLabel}</span>
              </span>
            </header>

            <p className="font-body text-body-md text-on-surface-variant max-w-prose leading-relaxed">
              {CONTACT_PROFILE.description}
            </p>

            {/* Botões Principais e Redes Profissionais */}
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                aria-expanded={isFormOpen}
                onClick={() => {
                  setIsFormOpen((prev) => !prev)
                  setFormStatus('idle')
                }}
                className="group btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-primary text-on-primary border border-on-surface dark:border-transparent font-label text-label-lg uppercase tracking-wider transition-all duration-150 ease-state-change hover:opacity-95 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink"
              >
                <span>{isFormOpen ? 'FECHAR FORMULÁRIO' : 'ENVIAR MENSAGEM'}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              {CONTACT_PROFILE.socialActions.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-gutter-md py-gutter-sm rounded-full bg-surface-container dark:bg-surface-container-high border border-outline text-on-surface font-label text-label-md uppercase tracking-wide hover:border-accent-ink hover:text-accent-ink hover:-translate-y-0.5 transition-all duration-150 ease-state-change"
                >
                  {renderChannelIcon(social.icon)}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>

            {/* Formulário Controlado Expansível */}
            {isFormOpen && (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="animate-card-deal rounded-md bg-surface dark:bg-surface-container-low border border-outline p-gutter-md flex flex-col gap-gutter-md"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="font-label text-label-sm uppercase text-on-surface-variant"
                    >
                      SEU NOME *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Ex.: Ada Lovelace"
                      className="rounded bg-surface-container-low dark:bg-surface-container border border-outline px-3 py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-accent-ink"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="font-label text-label-sm uppercase text-on-surface-variant"
                    >
                      SEU E-MAIL *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="voce@empresa.com"
                      className="rounded bg-surface-container-low dark:bg-surface-container border border-outline px-3 py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-accent-ink"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="font-label text-label-sm uppercase text-on-surface-variant"
                  >
                    BRIEFING / MENSAGEM *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Conte sobre o projeto, stack ou oportunidade..."
                    className="rounded bg-surface-container-low dark:bg-surface-container border border-outline px-3 py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-accent-ink resize-y"
                  />
                </div>

                {formStatus === 'error' && (
                  <p role="alert" className="font-label text-label-sm text-error">
                    {errorText}
                  </p>
                )}

                {formStatus === 'sent' && (
                  <p role="status" className="font-label text-label-sm text-success">
                    Rascunho preparado no seu cliente de e-mail! Se preferir, copie o endereço abaixo.
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="btn-shine inline-flex items-center justify-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary border border-on-surface dark:border-transparent font-label text-label-md uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <span>DISPARAR E-MAIL</span>
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}

            {/* Chips de Canais Diretos + Copiar E-mail */}
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-full bg-surface-container dark:bg-surface-container-high border font-label text-label-sm sm:text-label-md transition-all duration-150 ease-state-change hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink ${
                  copiedEmail
                    ? 'border-success text-success font-semibold'
                    : 'border-outline text-on-surface hover:border-accent-ink hover:text-accent-ink'
                }`}
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
                ) : (
                  <Mail className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
                )}
                <span>
                  {copiedEmail ? 'E-MAIL COPIADO!' : `E-MAIL: ${CONTACT_PROFILE.email}`}
                </span>
                {!copiedEmail && (
                  <Copy className="w-3.5 h-3.5 text-on-surface-variant ml-0.5" aria-hidden="true" />
                )}
              </button>

              {CONTACT_PROFILE.directChannels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-sm rounded-full bg-surface-container dark:bg-surface-container-high border border-outline text-on-surface font-label text-label-sm sm:text-label-md uppercase hover:border-accent-ink hover:text-accent-ink hover:-translate-y-0.5 transition-all duration-150 ease-state-change"
                >
                  {renderChannelIcon(channel.icon)}
                  <span>{channel.label}</span>
                </a>
              ))}
            </div>

            {/* Rodapé de Disponibilidade */}
            <footer className="pt-gutter-md border-t border-outline-variant dark:border-outline flex items-center gap-gutter-sm">
              <CheckCircle2
                className="w-4 h-4 text-success shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-label-sm sm:text-label-md uppercase text-on-surface">
                {CONTACT_PROFILE.availabilityNotice}
              </span>
            </footer>
          </article>
        </Reveal>
      </div>
    </SectionWrapper>
  )
}
