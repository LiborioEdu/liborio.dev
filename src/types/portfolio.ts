/**
 * IDs canônicos das 4 seções da página única.
 * Usar um union type impede links quebrados ou erros de digitação no Scroll Spy.
 */
export type SectionId = 'hero' | 'stack' | 'projects' | 'contact'

export type ThemeMode = 'dark' | 'light'

export interface NavItem {
  readonly id: SectionId
  readonly label: string
  readonly mobileLabel: string
  readonly href: `#${SectionId}`
}

export type StackCategory = 'all' | 'frontend' | 'backend' | 'data' | 'devops'

export interface StackCategoryOption {
  readonly id: StackCategory
  readonly label: string
}

export interface TechSticker {
  readonly id: string
  readonly name: string
  readonly code: string
  readonly category: Exclude<StackCategory, 'all'>
  readonly image: string
  readonly lightImage: string
  readonly tagline: string
}

export type ProjectCategory = 'all' | 'full-stack' | 'backend' | 'mobile' | 'devops'

export interface ProjectFilterOption {
  readonly id: ProjectCategory
  readonly label: string
}

/**
 * Variantes cromáticas inspiradas em cartas colecionáveis (Trading Cards):
 * - secondary: Dourado (#C8A96A)
 * - tertiary: Índigo Sombrio (#4A436E)
 * - copper: Cobre/Laranja (#B86B43)
 */
export type CardRarityAccent = 'secondary' | 'tertiary' | 'copper'

export type PlayingCardSuit = 'spades' | 'diamonds' | 'clubs' | 'hearts'

export type PlayingCardRank = 'A' | 'K' | 'Q' | 'J' | '10' | '9'

export interface ProjectMetric {
  readonly label: string
  readonly value: string
}

export interface ProjectGallerySlide {
  readonly src: string
  readonly alt: string
  readonly caption: string
  readonly fit?: 'cover' | 'contain'
}

export interface Project {
  readonly id: string
  readonly title: string
  readonly badgeLabel: string
  readonly attributeKanji: string
  readonly level: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  readonly accent: CardRarityAccent
  readonly cardRank: PlayingCardRank
  readonly cardSuit: PlayingCardSuit
  readonly typeLine: string
  readonly description: string
  readonly experienceStory: readonly string[]
  readonly gallery: readonly ProjectGallerySlide[]
  readonly highlights: readonly string[]
  readonly categories: readonly Exclude<ProjectCategory, 'all'>[]
  readonly techStack: readonly string[]
  readonly metrics: readonly ProjectMetric[]
  readonly artwork: string
  readonly lightArtwork?: string
  readonly artworkFit?: 'cover' | 'contain'
  readonly isFaceDown?: boolean
  readonly liveUrl: string
  readonly repoUrl: string
}

export type SocialIconName =
  | 'github'
  | 'linkedin'
  | 'mail'
  | 'message'
  | 'send'
  | 'twitter'
  | 'globe'

export interface SocialLink {
  readonly id: string
  readonly label: string
  readonly href: string
  readonly icon: SocialIconName
}

export interface HeroSkillTag {
  readonly label: string
  readonly featured?: boolean
}
