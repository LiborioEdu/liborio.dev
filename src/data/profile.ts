import type { HeroSkillTag, SocialLink } from '../types/portfolio'

export const HERO_PROFILE = {
  brandName: 'Liborio//Dev',
  eyebrow: 'FULL-STACK SOFTWARE DEVELOPER // PORTFOLIO',
  headline: 'I BUILD RAW DIGITAL PRODUCTS.',
  bio: 'Full-stack software engineer crafting high-performance web applications, interactive interfaces, and robust systems. Writing clean, untamed code with a rebel edge.',
  primaryCtaLabel: 'EXPLORE PROJECTS',
  secondaryCtaLabel: 'VIEW GITHUB',
  githubUrl: 'https://github.com',
  artworkSrc: '/images/skull_mage_hero.png',
  artworkAlt:
    'Ilustração estilo sticker die-cut de um mago caveira programando entre monitores retrô com as frases Code Magician, Git Push e Terminal Chaos',
  alternateArtworkSrc: '/images/skull_warrior_hero.png',
  alternateArtworkAlt:
    'Ilustração estilo sticker die-cut de um guerreiro caveira de armadura programando entre monitores retrô com as frases Code Warrior, Git Push e Terminal Chaos',
  lightArtworkSrc: '/images/normal_dev_hero.png',
  lightArtworkAlt:
    'Ilustração estilo sticker die-cut de um desenvolvedor sorridente de óculos, barba e gravata programando entre livros de JavaScript, Python e Algorithms com as frases Nerd Mode e Git Commit Push',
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
  artworkSrc: '/images/contact-dark.png',
  artworkAlt:
    'Ilustração estilo sticker die-cut de uma mesa de desenvolvedor caótica com computador CRT soltando fumaça, pizza, energéticos e o letreiro Dev Overload',
  lightArtworkSrc: '/images/contact-light.png',
  lightArtworkAlt:
    'Ilustração estilo sticker die-cut de uma mesa de desenvolvedor organizada com monitor CRT exibindo Hello World, xícara de café, fatia de pizza no prato e os selos Clean Code e Setup',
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
