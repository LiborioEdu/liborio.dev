import type { HeroSkillTag, SocialLink } from '../types/portfolio'

export const HERO_PROFILE = {
  brandName: 'Liborio//Dev',
  eyebrow: 'DESENVOLVEDOR FULL-STACK // ENGENHARIA',
  headline: 'EU CONSTRUO PRODUTOS DIGITAIS.',
  bio: 'Engenheiro de software full-stack criando aplicações web de alta performance, interfaces interativas e sistemas robustos. Código limpo, direto e com personalidade.',
  primaryCtaLabel: 'EXPLORAR PROJETOS',
  secondaryCtaLabel: 'VER GITHUB',
  githubUrl: 'https://github.com/LiborioEdu',
  artworkSrc: '/images/skull_mage_hero.png',
  artworkAlt:
    'Ilustração estilo sticker die-cut de um mago caveira de chapéu e manto verde programando em um monitor CRT entre velas e símbolos arcanos',
  alternateArtworkSrc: '/images/skull_warrior_hero.png',
  alternateArtworkAlt:
    'Ilustração estilo sticker die-cut de um guerreiro caveira de elmo com chifres, armadura e alabarda programando em um monitor CRT entre velas e fumaça verde',
  archerArtworkSrc: '/images/skull_archer_hero.png',
  archerArtworkAlt:
    'Ilustração estilo sticker die-cut de um arqueiro caveira encapuzado com arco e aljava de flechas programando em um monitor CRT entre velas e fumaça verde',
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
  email: 'edupedro.eng@gmail.com',
  availabilityNotice: 'DISPONÍVEL PARA NOVOS PROJETOS // AVAILABLE FOR WORK',
  artworkSrc: '/images/contact-dark.png',
  artworkAlt:
    'Ilustração estilo sticker die-cut de uma mesa de desenvolvedor caótica com computador CRT soltando fumaça, pizza, energéticos e o letreiro Dev Overload',
  lightArtworkSrc: '/images/contact-light.png',
  lightArtworkAlt:
    'Ilustração estilo sticker die-cut de uma mesa de desenvolvedor organizada com monitor CRT exibindo Hello World, xícara de café, fatia de pizza no prato e os selos Clean Code e Setup',
  socialActions: [
    {
      id: 'linkedin',
      label: 'LINKEDIN',
      href: 'https://www.linkedin.com/in/eduardo-lib%C3%B3rio-670929306/',
      icon: 'linkedin',
    },
    {
      id: 'github',
      label: 'GITHUB',
      href: 'https://github.com/LiborioEdu',
      icon: 'github',
    },
  ] satisfies readonly SocialLink[],
  directChannels: [] satisfies readonly SocialLink[],
  footerSocials: [
    { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/eduardo-lib%C3%B3rio-670929306/' },
    { label: 'GITHUB', href: 'https://github.com/LiborioEdu' },
    { label: 'E-MAIL', href: 'mailto:edupedro.eng@gmail.com' },
  ] as const,
} as const
