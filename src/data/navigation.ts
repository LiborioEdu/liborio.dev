import type { NavItem, SectionId } from '../types/portfolio'

export const SECTION_IDS: readonly SectionId[] = [
  'hero',
  'stack',
  'projects',
  'contact',
] as const

export const NAV_ITEMS: readonly NavItem[] = [
  {
    id: 'hero',
    label: 'INÍCIO',
    mobileLabel: '01 // INICIAL',
    href: '#hero',
  },
  {
    id: 'stack',
    label: 'TECH STACK',
    mobileLabel: '02 // TECH STACK',
    href: '#stack',
  },
  {
    id: 'projects',
    label: 'PROJETOS',
    mobileLabel: '03 // PROJETOS',
    href: '#projects',
  },
  {
    id: 'contact',
    label: 'CONTATO',
    mobileLabel: '04 // CONTATO',
    href: '#contact',
  },
] as const
