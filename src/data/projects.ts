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
    experienceStory: [
      'O Nexus E-Commerce nasceu do desafio de eliminar o atrito clássico em lojas virtuais pesadas: páginas de produto que travam ao carregar mídia rica e carrinhos que perdem sincronia durante picos de acesso.',
      'Liderei a arquitetura ponta a ponta combinando renderização híbrida na borda, atualização otimista de estoque via WebSockets e um fluxo de checkout idempotente no Stripe — elevando a taxa de conversão e mantendo resposta instantânea tanto no desktop quanto no mobile.',
    ],
    gallery: [
      {
        src: '/images/projects/nexus.png',
        alt: 'Vitrine principal do Nexus E-Commerce',
        caption: '01 // VITRINE INTERATIVA & CARRINHO EM TEMPO REAL',
      },
      {
        src: '/images/contact-dark.png',
        alt: 'Ambiente de engenharia e monitoração do checkout',
        caption: '02 // ARQUITETURA DE CHECKOUT & WEBHOOKS STRIPE',
      },
      {
        src: '/images/contact-light.png',
        alt: 'Painel limpo e experiência otimizada de conversão',
        caption: '03 // PAINEL ADMINISTRATIVO & PERFORMANCE 99/100',
      },
    ],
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
    experienceStory: [
      'Em arquiteturas com dezenas de microsserviços independentes, controlar tráfego, quotas por cliente e falhas em cascata se torna um gargalo crítico. O Kraken foi projetado para ser a camada de entrada resiliente desse ecossistema.',
      'Implementei o núcleo de roteamento concorrente aliado a scripts Lua atômicos no Redis para rate limiting distribuído com sobrecarga abaixo de 1ms, além de circuit breakers automáticos e observabilidade pronta para clusters Kubernetes.',
    ],
    gallery: [
      {
        src: '/images/projects/kraken.png',
        alt: 'Núcleo distribuído do Kraken API Gateway',
        caption: '01 // ORQUESTRADOR DE TRÁFEGO & RATE LIMITING',
      },
      {
        src: '/images/contact-dark.png',
        alt: 'Telemetria em tempo real sob alta carga',
        caption: '02 // CIRCUIT BREAKER & OBSERVABILIDADE',
      },
      {
        src: '/images/contact-light.png',
        alt: 'Configuração declarativa de rotas e serviços',
        caption: '03 // ROTEAMENTO ZERO-DOWNTIME EM KUBERNETES',
      },
    ],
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
    experienceStory: [
      'A ideia do Terminal Mobile surgiu da necessidade real de responder a incidentes de produção e inspecionar logs sem depender de um notebook por perto, oferecendo uma experiência tátil feita sob medida para quem vive no terminal.',
      'Desenvolvi o emulador ANSI acelerado a 60fps com barra de atalhos programáveis (Ctrl, Esc, Tab, pipes), armazenamento seguro de chaves Ed25519 via biometria nativa e streaming de métricas em tempo real por WebSockets.',
    ],
    gallery: [
      {
        src: '/images/projects/terminal-mobile.png',
        alt: 'Interface do aplicativo Terminal Mobile',
        caption: '01 // CONSOLE SSH TÁTIL & ATALHOS CUSTOMIZÁVEIS',
      },
      {
        src: '/images/contact-dark.png',
        alt: 'Monitoramento de servidores e alertas de produção',
        caption: '02 // ALERTAS DE PRODUÇÃO & STREAMING WEBSOCKET',
      },
      {
        src: '/images/contact-light.png',
        alt: 'Fluxo limpo de gestão de chaves e repositórios',
        caption: '03 // COFRE BIOMÉTRICO ED25519 & GESTÃO GIT',
      },
    ],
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
    experienceStory: [
      'O Sentinel Cloud Mesh centraliza a visibilidade de ambientes distribuídos onde logs dispersos dificultavam o diagnóstico rápido de causa raiz durante deploys contínuos.',
      'Criei o pipeline de ingestão estruturada com visualização de alta densidade em React + TypeScript, reduzindo o tempo médio de detecção de falhas e padronizando o provisionamento imutável na AWS com Docker.',
    ],
    gallery: [
      {
        src: '/images/stickers/kubernetes.png',
        alt: 'Arquitetura multi-cluster do Sentinel Cloud Mesh',
        caption: '01 // TOPOLOGIA MULTI-CLOUD & CORRELAÇÃO DE TRACES',
      },
      {
        src: '/images/contact-dark.png',
        alt: 'Painel de incidentes e detecção de anomalias',
        caption: '02 // DETECÇÃO PROATIVA DE ANOMALIAS EM TEMPO REAL',
      },
      {
        src: '/images/contact-light.png',
        alt: 'Provisionamento declarativo e métricas consolidadas',
        caption: '03 // PROVISIONAMENTO DECLARATIVO AWS & DOCKER',
      },
    ],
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
    experienceStory: [
      'Sistemas modernos de busca frequentemente precisam unir similaridade vetorial com filtros relacionais estritos sem sacrificar latência ou consistência transacional.',
      'No Chronos, combinei indexação HNSW, pools assíncronos livres de contenção em Rust e aquecimento preditivo em Redis, atingindo 85K consultas por segundo com latência P99 estável em benchmarks reproduzíveis.',
    ],
    gallery: [
      {
        src: '/images/stickers/rust.png',
        alt: 'Motor concorrente em Rust do Chronos Vector DB',
        caption: '01 // WORKERS CONCORRENTES EM RUST & INDEXAÇÃO HNSW',
      },
      {
        src: '/images/contact-dark.png',
        alt: 'Benchmarks de throughput e latência P99',
        caption: '02 // 85K QPS COM CONSISTÊNCIA TRANSACIONAL ACID',
      },
      {
        src: '/images/contact-light.png',
        alt: 'Arquitetura limpa de cache preditivo',
        caption: '03 // CACHE PREDITIVO EM REDIS & POSTGRESQL',
      },
    ],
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
    experienceStory: [
      'Construído para acelerar a ponte entre design e código, o Rebel Design CLI transforma tokens visuais diretamente em variáveis `@theme` do Tailwind CSS v4 com tipagem estrita em TypeScript.',
      'A experiência concentrou-se em ergonomia para times de frontend: componentes acessíveis por teclado desde a base, zero overhead de runtime e um fluxo CLI simples para inicializar novos projetos em segundos.',
    ],
    gallery: [
      {
        src: '/images/stickers/react.png',
        alt: 'Biblioteca de componentes React do Rebel Design CLI',
        caption: '01 // TOKENS AUTOMATIZADOS PARA TAILWIND CSS V4',
      },
      {
        src: '/images/contact-dark.png',
        alt: 'Fluxo de trabalho CLI em terminal dark mode',
        caption: '02 // CLI INTERATIVA & TIPAGEM ESTRITA TYPESCRIPT',
      },
      {
        src: '/images/contact-light.png',
        alt: 'Componentes acessíveis em modo claro e escuro',
        caption: '03 // ACESSIBILIDADE 100% & BUNDLE ULTRA-ENXUTO',
      },
    ],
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
