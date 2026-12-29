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
    id: 'drunk-app',
    title: 'Drunk App',
    badgeLabel: 'APP',
    attributeKanji: '酒',
    level: 8,
    accent: 'secondary',
    cardRank: 'A',
    cardSuit: 'spades',
    typeLine: '[MOBILE // SIMULADOR DE PERCURSO]',
    description:
      'App criado a partir de um desafio entre amigos: correr 10km pela cidade parando em um bar a cada quilômetro. Simula percursos e acompanha todo o trajeto em tempo real.',
    experienceStory: [
      'O Drunk App nasceu de uma brincadeira entre amigos que virou desafio de rua: percorrer 10km correndo pela cidade com uma parada estratégica em um bar a cada quilômetro para tomar uma cerveja.',
      'Para tirar a ideia do grupo e organizar a resenha, o aplicativo permite simular os percursos com antecedência e acompanhar cada trecho e parada em tempo real durante a corrida — unindo mapa, ritmo e diversão em um só lugar.',
    ],
    gallery: [
      {
        src: '/images/projects/drunk-app.jpg',
        alt: 'Ilustração oficial do Drunk App',
        caption: '01 // DRUNK APP — DESAFIO 10KM & BARES',
        fit: 'contain',
      },
    ],
    highlights: [
      'Simulação de percursos urbanos de 10km com paradas em bares a cada quilômetro',
      'Acompanhamento do trajeto e do avanço da corrida em tempo real',
      'Experiência pensada para desafios em grupo entre amigos',
    ],
    categories: ['mobile'],
    techStack: ['MOBILE', 'MAPAS', 'REAL-TIME'],
    metrics: [
      { label: 'DIST', value: '10KM' },
      { label: 'PARADA', value: '1/KM' },
    ],
    artwork: '/images/projects/drunk-app.jpg',
    artworkFit: 'contain',
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'chess-challenge',
    title: 'Chess Challenge',
    badgeLabel: 'IA',
    attributeKanji: '王',
    level: 9,
    accent: 'tertiary',
    cardRank: 'K',
    cardSuit: 'diamonds',
    typeLine: '[BACKEND // INTELIGÊNCIA ARTIFICIAL]',
    description:
      'Competição de programação em que desenvolvi uma inteligência artificial para jogar xadrez de forma autônoma e enfrentar diretamente as IAs dos adversários.',
    experienceStory: [
      'O Chess Challenge foi uma competição voltada à criação de agentes autônomos de xadrez, colocando em confronto direto a estratégia e a tomada de decisão de cada algoritmo no tabuleiro.',
      'Durante o desafio, desenvolvi minha própria IA para analisar cenários e escolher cada jogada, medindo força e consistência em partidas competitivas contra as inteligências artificiais criadas pelos outros participantes.',
    ],
    gallery: [
      {
        src: '/images/projects/chess-challenge.jpg',
        alt: 'Ilustração oficial do Chess Challenge',
        caption: '01 // CHESS CHALLENGE — DUELO ENTRE IAs',
        fit: 'contain',
      },
    ],
    highlights: [
      'Desenvolvimento de uma IA autônoma capaz de disputar partidas completas de xadrez',
      'Avaliação estratégica de jogadas em busca das melhores respostas no tabuleiro',
      'Confrontos competitivos diretos contra as IAs criadas pelos adversários',
    ],
    categories: ['backend'],
    techStack: ['IA', 'XADREZ', 'ALGORITMOS'],
    metrics: [
      { label: 'MODO', value: 'IAxIA' },
      { label: 'ARENA', value: 'XADREZ' },
    ],
    artwork: '/images/projects/chess-challenge.jpg',
    artworkFit: 'contain',
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'movie-playlist',
    title: 'Movie Playlist',
    badgeLabel: 'WEB',
    attributeKanji: '映',
    level: 8,
    accent: 'copper',
    cardRank: 'Q',
    cardSuit: 'clubs',
    typeLine: '[FULL-STACK // STREAMING & APIs]',
    description:
      'Plataforma que integra APIs para reunir filmes disponíveis em todos os streamings em um só lugar, permitindo criar playlists personalizadas e compartilhá-las com outras pessoas.',
    experienceStory: [
      'O Movie Playlist resolve um dilema clássico de quem gosta de cinema: descobrir em qual serviço um filme está disponível sem precisar pular de plataforma em plataforma.',
      'Através da integração com APIs, o projeto centraliza o catálogo de filmes de diversos streamings em uma única experiência, permitindo que cada usuário monte suas próprias playlists personalizadas e compartilhe suas seleções com amigos e outras pessoas.',
    ],
    gallery: [
      {
        src: '/images/projects/movie-playlist.jpg',
        alt: 'Ilustração oficial do Movie Playlist',
        caption: '01 // MOVIE PLAYLIST — CATÁLOGO UNIFICADO & COMPARTILHAMENTO',
        fit: 'contain',
      },
    ],
    highlights: [
      'Integração com APIs para reunir filmes de múltiplos serviços de streaming em um só lugar',
      'Montagem e curadoria de playlists personalizadas pelo próprio usuário',
      'Compartilhamento prático de playlists com amigos e outras pessoas',
    ],
    categories: ['full-stack'],
    techStack: ['API REST', 'STREAMINGS', 'PLAYLISTS'],
    metrics: [
      { label: 'FONTES', value: 'MULTI' },
      { label: 'LISTAS', value: 'SHARE' },
    ],
    artwork: '/images/projects/movie-playlist.jpg',
    artworkFit: 'contain',
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'experiencias-estagio',
    title: 'Experiências de Estágio',
    badgeLabel: 'XP',
    attributeKanji: '職',
    level: 8,
    accent: 'tertiary',
    cardRank: 'J',
    cardSuit: 'hearts',
    typeLine: '[CARREIRA // SEBRAE PI & ARMAZÉM PARAÍBA]',
    description:
      'Trajetória prática em ambientes de grande impacto no Piauí: estágio no Sebrae Piauí (2025) e atuação na área de E-commerce do Armazém Paraíba / Grupo Claudino (2026).',
    experienceStory: [
      'Em 2025, estagiei no Sebrae Piauí — instituição referência no fomento ao empreendedorismo, à transformação digital e à inovação para micro e pequenas empresas no estado, com iniciativas voltadas à produtividade, tecnologia e aceleração de negócios.',
      'Em 2026, passei a estagiar na área de E-commerce do Armazém Paraíba (Grupo Claudino), uma das maiores redes de varejo do Norte e Nordeste, sediada em Teresina-PI e com mais de 500 lojas físicas integradas à operação digital e omnichannel de móveis, eletrodomésticos e eletrônicos.',
    ],
    gallery: [
      {
        src: '/images/projects/experiencias-estagio.jpg',
        alt: 'Ilustração oficial das experiências de estágio no Sebrae Piauí e Armazém Paraíba',
        caption: '01 // 2025 SEBRAE PI · 2026 ARMAZÉM PARAÍBA',
        fit: 'contain',
      },
    ],
    highlights: [
      '2025 — Sebrae Piauí: vivência em instituição foco de inovação e apoio aos pequenos negócios',
      '2026 — Armazém Paraíba (Grupo Claudino): experiência na operação de E-commerce de uma rede com 500+ lojas',
      'Base sólida unindo visão de negócio, cultura digital e prática em varejo omnichannel',
    ],
    categories: ['full-stack'],
    techStack: ['SEBRAE PI', 'ARMAZÉM PARAÍBA', 'E-COMMERCE', 'INOVAÇÃO'],
    metrics: [
      { label: 'SEBRAE PI', value: '2025' },
      { label: 'PARAÍBA', value: '2026' },
    ],
    artwork: '/images/projects/experiencias-estagio.jpg',
    artworkFit: 'contain',
    liveUrl: 'https://www.armazemparaiba.com.br',
    repoUrl: 'https://pi.sebrae.com.br',
  },
  {
    id: 'professor-ceja-gayoso',
    title: 'Professor no CEJA',
    badgeLabel: 'EDU',
    attributeKanji: '師',
    level: 9,
    accent: 'secondary',
    cardRank: '10',
    cardSuit: 'spades',
    typeLine: '[DOCÊNCIA // INFORMÁTICA & PROGRAMAÇÃO]',
    description:
      'Atuação como professor de Informática e Programação na rede pública estadual (SEDUC-PI), lecionando para estudantes da EJA no CEJA Gayoso e Almendra, em Teresina.',
    experienceStory: [
      'No Centro de Educação de Jovens e Adultos (CEJA) Gayoso e Almendra — escola pública estadual situada no bairro Poti Velho, em Teresina-PI — atuei como professor de Informática e Programação para estudantes da modalidade EJA.',
      'A experiência uniu ensino técnico e impacto social real: traduzir fundamentos de tecnologia, informática e lógica de programação de forma clara e acessível para jovens e adultos em retomada de estudos, fortalecendo a inclusão digital e o desenvolvimento profissional dos alunos.',
    ],
    gallery: [
      {
        src: '/images/projects/professor-ceja.jpg',
        alt: 'Ilustração oficial da experiência como professor no CEJA Gayoso e Almendra',
        caption: '01 // CEJA GAYOSO E ALMENDRA — INFORMÁTICA & PROGRAMAÇÃO (EJA)',
        fit: 'contain',
      },
    ],
    highlights: [
      'Aulas de Informática e Programação voltadas ao público da Educação de Jovens e Adultos (EJA)',
      'Atuação na rede pública estadual do Piauí (SEDUC-PI) no CEJA Gayoso e Almendra, em Teresina',
      'Comunicação didática focada em inclusão digital e base prática em tecnologia',
    ],
    categories: ['full-stack'],
    techStack: ['INFORMÁTICA', 'PROGRAMAÇÃO', 'EJA', 'SEDUC-PI'],
    metrics: [
      { label: 'REDE', value: 'PÚBLICA' },
      { label: 'ENSINO', value: 'EJA' },
    ],
    artwork: '/images/projects/professor-ceja.jpg',
    artworkFit: 'contain',
    liveUrl: 'https://www.seduc.pi.gov.br',
    repoUrl: 'https://www.seduc.pi.gov.br',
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
