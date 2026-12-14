import type { HeroSkillTag, SocialLink } from '../types/portfolio'

export const HERO_PROFILE = {
  brandName: 'DEV // STUDIO',
  eyebrow: 'FULL-STACK SOFTWARE DEVELOPER // PORTFOLIO',
  headline: 'I BUILD RAW DIGITAL PRODUCTS.',
  bio: 'Full-stack software engineer crafting high-performance web applications, interactive interfaces, and robust systems. Writing clean, untamed code with a rebel edge.',
  primaryCtaLabel: 'EXPLORE PROJECTS',
  secondaryCtaLabel: 'VIEW GITHUB',
  githubUrl: 'https://github.com',
  artworkSrc: '/images/hero-artwork.png',
  artworkAlt:
    'Ilustração estilo sticker die-cut de um desenvolvedor caveira programando entre monitores retrô com as frases Code or Die, Git Push e Terminal Chaos',
  skillTags: [
    { label: 'FULL-STACK', featured: true },
    { label: 'REACT / NEXT.JS' },
    { label: 'TYPESCRIPT' },
    { label: 'NODE.JS' },
    { label: 'ARCHITECTURE' },
    { label: '010101' },
  ] satisfies readonly HeroSkillTag[],
} as const

export const CONTACT_PROFILE = {
  eyebrow: "CONTATO // LET'S BUILD SOMETHING",
  headline: 'VAMOS CRIAR ALGO SÉRIO?',
  cardTitle: 'ENTRE EM CONTATO // TRABALHE COMIGO',
  statusLabel: 'ONLINE',
  description:
    'Tem um projeto desafiador ou quer acelerar seu time de engenharia? Estou disponível para projetos freelance, consultoria técnica e oportunidades full-time. Vamos tirar sua ideia do papel.',
  email: 'hello@devstudio.com',
  availabilityNotice: 'DISPONÍVEL PARA NOVOS PROJETOS // AVAILABLE FOR WORK',
  artworkSrc: '/images/contact-artwork.png',
  artworkAlt:
    'Ilustração estilo sticker die-cut de um desenvolvedor cyborg digitando em múltiplos terminais com os dizeres Dev or Die e Code Rebel',
  socialActions: [
    {
      id: 'github',
      label: 'GITHUB',
      href: 'https://github.com',
      icon: 'github',
    },
    {
      id: 'linkedin',
      label: 'LINKEDIN',
      href: 'https://linkedin.com',
      icon: 'linkedin',
    },
  ] satisfies readonly SocialLink[],
  directChannels: [
    {
      id: 'whatsapp',
      label: 'WHATSAPP',
      href: 'https://wa.me/',
      icon: 'message',
    },
    {
      id: 'telegram',
      label: 'TELEGRAM',
      href: 'https://t.me/',
      icon: 'send',
    },
  ] satisfies readonly SocialLink[],
  footerSocials: [
    { label: 'GITHUB', href: 'https://github.com' },
    { label: 'LINKEDIN', href: 'https://linkedin.com' },
    { label: 'TWITTER', href: 'https://x.com' },
    { label: 'BEHANCE', href: 'https://behance.net' },
  ] as const,
} as const
