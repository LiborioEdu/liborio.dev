import type {
  PlayingCardSuit,
  Project,
  ProjectFilterOption,
} from '../types/portfolio'

export const PLAYING_CARD_SUITS: Record<
  PlayingCardSuit,
  {
    readonly symbol: string
    readonly inkClass: string
    readonly subtleBorderClass: string
  }
> = {
  spades: {
    symbol: '♠',
    inkClass: 'text-[#121316]',
    subtleBorderClass: 'border-neutral-200',
  },
  clubs: {
    symbol: '♣',
    inkClass: 'text-[#121316]',
    subtleBorderClass: 'border-neutral-200',
  },
  diamonds: {
    symbol: '♦',
    inkClass: 'text-[#C81E1E]',
    subtleBorderClass: 'border-red-200/80',
  },
  hearts: {
    symbol: '♥',
    inkClass: 'text-[#C81E1E]',
    subtleBorderClass: 'border-red-200/80',
  },
}

export const PROJECT_FILTERS: readonly ProjectFilterOption[] = [
  { id: 'all', label: 'VER TODOS' },
  { id: 'full-stack', label: 'FULL-STACK' },
  { id: 'backend', label: 'BACKEND' },
  { id: 'mobile', label: 'MOBILE' },
  { id: 'devops', label: 'DEV OPS' },
] as const

export const PROJECTS: readonly Project[] = [
  {
    id: 'nexus-ecommerce',
    title: 'Nexus E-Commerce',
    badgeLabel: 'WEB',
    attributeKanji: '光',
    level: 8,
    accent: 'secondary',
    cardRank: 'A',
    cardSuit: 'spades',
    typeLine: '[FULL-STACK // WEB APPLICATION]',
    description:
      'Uma plataforma de e-commerce ultra-rápida com visualização 3D de produtos, carrinho sincronizado em tempo real, painel administrativo e checkout integrado com Stripe.',
    highlights: [
      'Renderização híbrida com cache de borda atingindo Lighthouse Performance 99/100',
      'Carrinho persistente e reserva de estoque otimista com sincronização via WebSockets',
      'Pipeline completo de pagamentos e webhooks idempotentes integrados ao Stripe',
    ],
    categories: ['full-stack'],
    techStack: ['NEXT.JS', 'STRIPE', 'NODE.JS', 'POSTGRES'],
    metrics: [
      { label: 'PERF', value: '99%' },
      { label: 'CONV', value: '94%' },
    ],
    artwork: '/images/projects/nexus.png',
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'kraken-api-gateway',
    title: 'Kraken API Gateway',
    badgeLabel: 'CODE',
    attributeKanji: '闇',
    level: 9,
    accent: 'tertiary',
    cardRank: 'K',
    cardSuit: 'diamonds',
    typeLine: '[BACKEND // DISTRIBUTED SYSTEM]',
    description:
      'Orquestrador de microsserviços e gateway de API de alta performance que processa mais de 50M de requisições diárias com rate limiting dinâmico e cache distribuído.',
    highlights: [
      'Algoritmo Token Bucket distribuído em Redis Lua scripts com sobrecarga < 0.8ms',
      'Circuit breaker automático, health-checks ativos e roteamento zero-downtime',
      'Telemetria nativa em Prometheus/OpenTelemetry rodando sobre clusters Kubernetes',
    ],
    categories: ['backend', 'devops'],
    techStack: ['RUST', 'GO', 'REDIS', 'KUBERNETES', 'DOCKER'],
    metrics: [
      { label: 'REQ', value: '50M+' },
      { label: 'LAT', value: '<12ms' },
    ],
    artwork: '/images/projects/kraken.png',
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'terminal-mobile',
    title: 'Terminal Mobile',
    badgeLabel: 'MOBILE',
    attributeKanji: '風',
    level: 7,
    accent: 'copper',
    cardRank: 'Q',
    cardSuit: 'clubs',
    typeLine: '[MOBILE // CROSS-PLATFORM]',
    description:
      'Aplicativo mobile para desenvolvedores com console SSH criptografado integrado, monitoramento de servidores em tempo real e gerenciamento de repositórios Git em movimento.',
    highlights: [
      'Emulador de terminal ANSI acelerado a 60fps com atalhos táteis customizáveis',
      'Cofre local seguro de chaves Ed25519 protegido por biometria nativa do sistema',
      'Alertas push instantâneos para incidentes de CPU, memória e deploys em CI/CD',
    ],
    categories: ['mobile', 'devops'],
    techStack: ['REACT NATIVE', 'EXPO', 'WEBSOCKETS', 'GO'],
    metrics: [
      { label: 'RATING', value: '4.9★' },
      { label: 'DL', value: '10K+' },
    ],
    artwork: '/images/projects/terminal-mobile.png',
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'sentinel-cloud-mesh',
    title: 'Sentinel Cloud Mesh',
    badgeLabel: 'OPS',
    attributeKanji: '炎',
    level: 8,
    accent: 'copper',
    cardRank: 'J',
    cardSuit: 'hearts',
    typeLine: '[DEV OPS // OBSERVABILITY ENGINE]',
    description:
      'Plataforma de observabilidade e detecção proativa de anomalias em clusters multi-cloud, correlacionando logs, métricas e traces distribuídos em tempo real.',
    highlights: [
      'Ingestão contínua de logs estruturados com compressão colunar de alto desempenho',
      'Dashboard dark-mode em React + TypeScript com gráficos interativos em Canvas',
      'Provisionamento declarativo automatizado em AWS com containers Docker imutáveis',
    ],
    categories: ['devops', 'full-stack'],
    techStack: ['TYPESCRIPT', 'REACT', 'AWS', 'DOCKER'],
    metrics: [
      { label: 'UPTIME', value: '99.99%' },
      { label: 'NODES', value: '240+' },
    ],
    artwork: '/images/stickers/kubernetes.png',
    lightArtwork: '/images/stickers-light/kubernetes.png',
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'chronos-query-engine',
    title: 'Chronos Vector DB',
    badgeLabel: 'DATA',
    attributeKanji: '地',
    level: 9,
    accent: 'tertiary',
    cardRank: '10',
    cardSuit: 'spades',
    typeLine: '[BACKEND // STORAGE & INDEXING]',
    description:
      'Motor híbrido de busca semântica e indexação transacional combinando PostgreSQL, cache preditivo em memória e workers concorrentes em Rust.',
    highlights: [
      'Indexação vetorial HNSW integrada a filtros relacionais ACID sem perda de consistência',
      'Pool de conexões assíncrono livre de contenção com latência P99 abaixo de 18ms',
      'Suite automatizada de benchmarks reproduzíveis via containers Linux',
    ],
    categories: ['backend'],
    techStack: ['RUST', 'POSTGRESQL', 'REDIS', 'LINUX'],
    metrics: [
      { label: 'QPS', value: '85K/s' },
      { label: 'P99', value: '17ms' },
    ],
    artwork: '/images/stickers/rust.png',
    lightArtwork: '/images/stickers-light/rust.png',
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'rebel-ui-studio',
    title: 'Rebel Design CLI',
    badgeLabel: 'UI',
    attributeKanji: '光',
    level: 7,
    accent: 'secondary',
    cardRank: '9',
    cardSuit: 'diamonds',
    typeLine: '[FULL-STACK // DEVELOPER TOOLING]',
    description:
      'Gerador de design systems e biblioteca de componentes acessíveis para React e Tailwind CSS v4, sincronizando tokens de cor, tipografia e testes visuais.',
    highlights: [
      'Compilador de tokens JSON para diretivas CSS @theme do Tailwind v4 sem runtime overhead',
      'Componentes acessíveis por padrão com suporte completo a teclado e leitores de tela',
      'CLI interativa distribuída via npm com zero configuração inicial',
    ],
    categories: ['full-stack'],
    techStack: ['REACT', 'TYPESCRIPT', 'TAILWIND V4', 'NODE.JS'],
    metrics: [
      { label: 'BUNDLE', value: '4.2KB' },
      { label: 'A11Y', value: '100%' },
    ],
    artwork: '/images/stickers/react.png',
    lightArtwork: '/images/stickers-light/react.png',
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
  },
] as const
