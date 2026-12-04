import { GameId, HyperfocusThemeId, SidebarSection } from '../types/app';

export interface QuickShortcutCard {
  id: string;
  title: string;
  subtitle: string;
  bg: string;
  iconBg: string;
  iconColor: string;
  action: { type: 'game'; gameId: GameId } | { type: 'section'; section: SidebarSection } | { type: 'challenge' };
}

export interface ChallengeQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface ThemeVisualSpec {
  id: HyperfocusThemeId;
  emoji: string;
  subtitleLabel: string;
  heroTitle: string;
  heroGradient: string;
  heroTextColor: string;
  heroSubColor: string;
  ctaBg: string;
  ctaHoverBg: string;
  sidebarBg: string;
  headerBg: string;
  canvasBg: string;
  dottedMathPaper?: boolean;
  soundButtonLabel: string;
  confettiTokens: string[];
  challengeTitle: string;
  challengeIntro: string;
  quickCards: [QuickShortcutCard, QuickShortcutCard, QuickShortcutCard];
  challengesByAge: {
    '3_5': ChallengeQuestion[];
    '6_8': ChallengeQuestion[];
    '9_12': ChallengeQuestion[];
  };
}

export const THEME_VISUAL_SPECS: Record<HyperfocusThemeId, ThemeVisualSpec> = {
  dinossauros: {
    id: 'dinossauros',
    emoji: '🦕',
    subtitleLabel: 'Dinossauros 🦕',
    heroTitle: 'Sua jornada jurássica começa agora!',
    heroGradient: 'linear-gradient(135deg, #E2F3E7 0%, #EDF6D8 55%, #FBF1CF 100%)',
    heroTextColor: '#1F4B32',
    heroSubColor: '#3A614A',
    ctaBg: '#498A5F',
    ctaHoverBg: '#3A734E',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F7F9FC',
    soundButtonLabel: 'Som Jurássico',
    confettiTokens: ['🦕', '🌿', '⭐', '🍃'],
    challengeTitle: 'Desafio Jurássico DesenvolveMente',
    challengeIntro: 'Vamos explorar pegadas, folhas e curiosidades sobre os dinossauros gentis!',
    quickCards: [
      {
        id: 'dino_mem',
        title: 'Pegadas da Memória',
        subtitle: 'Encontre pares de dinossauros',
        bg: '#E0F3E5',
        iconBg: '#C4E7CE',
        iconColor: '#27633B',
        action: { type: 'game', gameId: 'memoria' },
      },
      {
        id: 'dino_puz',
        title: 'Quebra-Cabeça Jurássico',
        subtitle: 'Monte figuras da pré-história',
        bg: '#FFF3CE',
        iconBg: '#FAE6A7',
        iconColor: '#7D5B11',
        action: { type: 'game', gameId: 'quebra-cabeca' },
      },
      {
        id: 'dino_quiz',
        title: 'Trilha dos Dinossauros',
        subtitle: 'Perguntas calmas da era dino',
        bg: '#DFEEFF',
        iconBg: '#C4DFFB',
        iconColor: '#2B5B8C',
        action: { type: 'challenge' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'O Braquiossauro tinha o pescoço bem comprido para alcançar o quê?',
          options: ['Folhas no alto das árvores', 'Peixes no fundo do mar', 'Nuvens de chuva'],
          correctIndex: 0,
          feedback: 'Isso mesmo! Ele alcançava folhas fresquinhas bem no alto.',
        },
        {
          prompt: 'De onde nasciam os filhotes de dinossauro?',
          options: ['De ovos protegidos no ninho', 'De flores amarelas', 'De pedras coloridas'],
          correctIndex: 0,
          feedback: 'Muito bem! Os ovos ficavam guardadinhos em ninhos.',
        },
        {
          prompt: 'Quantos chifres grandes o Tricerátops tem no rosto?',
          options: ['Três chifres', 'Nenhum chifre', 'Dez chifres'],
          correctIndex: 0,
          feedback: 'Perfeito! "Tri" quer dizer três!',
        },
      ],
      '6_8': [
        {
          prompt: 'Para que serviam as placas nas costas do Estegossauro?',
          options: ['Ajudar a refrescar e aquecer o corpo', 'Voar sobre os vulcões', 'Nadar mais rápido'],
          correctIndex: 0,
          feedback: 'Excelente! As placas ajudavam a regular a temperatura do corpo.',
        },
        {
          prompt: 'O que viraram as antigas pegadas de dinossauros deixadas na lama?',
          options: ['Fósseis na pedra', 'Gotas de orvalho', 'Conchas do mar'],
          correctIndex: 0,
          feedback: 'Isso! Ao longo do tempo, as pegadas viraram fósseis estudados hoje.',
        },
        {
          prompt: 'Qual dinossauro tinha asas de pele e planava pelos céus?',
          options: ['Pterodáctilo', 'Anquilossauro', 'T-Rex'],
          correctIndex: 0,
          feedback: 'Mandou bem! O Pterodáctilo planava suavemente pelo céu antigo.',
        },
      ],
      '9_12': [
        {
          prompt: 'O que significa dizer que um dinossauro era herbívoro?',
          options: ['Alimentava-se apenas de plantas', 'Vivia apenas dentro da água', 'Dormia durante o verão'],
          correctIndex: 0,
          feedback: 'Correto! Herbívoros comiam samambaias, folhas e pinhas.',
        },
        {
          prompt: 'Como o Diplodoco usava sua cauda comprida?',
          options: ['Para equilibrar o pescoço longo ao caminhar', 'Para cavar túneis fundos', 'Para fazer ninhos no ar'],
          correctIndex: 0,
          feedback: 'Exato! A cauda servia como contrapeso para manter o equilíbrio.',
        },
        {
          prompt: 'Qual ciência estuda os fósseis e pistas dos dinossauros?',
          options: ['Paleontologia', 'Astronomia', 'Botânica'],
          correctIndex: 0,
          feedback: 'Incrível! Paleontologia é o estudo da vida antiga pelos fósseis.',
        },
      ],
    },
  },

  numeros: {
    id: 'numeros',
    emoji: '🔢',
    subtitleLabel: 'Números 🔢',
    heroTitle: 'Brinque e conte no seu próprio ritmo!',
    heroGradient: 'linear-gradient(135deg, #DFEEFF 0%, #FFF3CE 55%, #E0F3E5 100%)',
    heroTextColor: '#1E466E',
    heroSubColor: '#3E5B78',
    ctaBg: '#2F6E9C',
    ctaHoverBg: '#24587E',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F6FAFF',
    dottedMathPaper: true,
    soundButtonLabel: 'Notas Numéricas',
    confettiTokens: ['1', '2', '3', '+', '⭐'],
    challengeTitle: 'Mini Desafio dos Números',
    challengeIntro: 'Conte e some com calma ao lado dos mascotes 1, 2 e 3!',
    quickCards: [
      {
        id: 'num_count',
        title: 'Contagem Mágica',
        subtitle: 'Padrões e sequências numéricas',
        bg: '#DFEEFF',
        iconBg: '#C4DFFB',
        iconColor: '#2B5B8C',
        action: { type: 'game', gameId: 'sequencia' },
      },
      {
        id: 'num_puz',
        title: 'Quebra-Cabeça dos Números',
        subtitle: 'Encaixe peças e formas',
        bg: '#FFF3CE',
        iconBg: '#FAE6A7',
        iconColor: '#7D5B11',
        action: { type: 'game', gameId: 'quebra-cabeca' },
      },
      {
        id: 'num_sum',
        title: 'Desafio das Somas',
        subtitle: 'Contagem e somas divertidas',
        bg: '#E0F3E5',
        iconBg: '#C4E7CE',
        iconColor: '#27633B',
        action: { type: 'challenge' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'Quantos mascotes aparecem juntinhos no banner? (1, 2 e 3)',
          options: ['3 mascotes', '1 mascote', '6 mascotes'],
          correctIndex: 0,
          feedback: 'Muito bem! Temos o 1, o 2 e o 3 sorrindo juntos.',
        },
        {
          prompt: 'Se você tem 2 estrelinhas e ganha mais 1, com quantas fica?',
          options: ['3 estrelinhas', '1 estrelinha', '5 estrelinhas'],
          correctIndex: 0,
          feedback: 'Isso mesmo! 2 + 1 = 3.',
        },
        {
          prompt: 'Qual número vem logo depois do 3?',
          options: ['4', '1', '0'],
          correctIndex: 0,
          feedback: 'Perfeito! 1, 2, 3, 4!',
        },
      ],
      '6_8': [
        {
          prompt: 'Quanto é 4 + 3?',
          options: ['7', '6', '9'],
          correctIndex: 0,
          feedback: 'Boa! 4 mais 3 é igual a 7.',
        },
        {
          prompt: 'Qual forma geométrica tem exatamente 3 lados?',
          options: ['Triângulo', 'Quadrado', 'Círculo'],
          correctIndex: 0,
          feedback: 'Isso! O triângulo tem sempre três lados.',
        },
        {
          prompt: 'Se temos 10 blocos e guardamos 2, quantos ficam na mesa?',
          options: ['8 blocos', '5 blocos', '12 blocos'],
          correctIndex: 0,
          feedback: 'Excelente! 10 menos 2 é igual a 8.',
        },
      ],
      '9_12': [
        {
          prompt: 'Quantas unidades formam uma dúzia completa?',
          options: ['12 unidades', '10 unidades', '20 unidades'],
          correctIndex: 0,
          feedback: 'Correto! Uma dúzia equivale a 12 itens.',
        },
        {
          prompt: 'Qual é o resultado de 3 × 4?',
          options: ['12', '7', '15'],
          correctIndex: 0,
          feedback: 'Ótimo raciocínio! Três grupos de quatro dão 12.',
        },
        {
          prompt: 'Em uma sequência de 5 em 5 (5, 10, 15...), qual é o próximo número?',
          options: ['20', '18', '25'],
          correctIndex: 0,
          feedback: 'Perfeito! 15 + 5 = 20.',
        },
      ],
    },
  },

  animais: {
    id: 'animais',
    emoji: '🐾',
    subtitleLabel: 'Animais 🐾',
    heroTitle: 'Descubra o mundo amigo dos bichinhos!',
    heroGradient: 'linear-gradient(135deg, #DFEEFF 0%, #E0F3E5 58%, #FFF3CE 100%)',
    heroTextColor: '#1E4635',
    heroSubColor: '#3E5E4F',
    ctaBg: '#4A895F',
    ctaHoverBg: '#39704C',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F7F9FC',
    soundButtonLabel: 'Som da Savana',
    confettiTokens: ['🐾', '🍃', '🦁', '⭐'],
    challengeTitle: 'Quiz dos Bichos DesenvolveMente',
    challengeIntro: 'O Leãozinho e o Macaquinho prepararam perguntas leves sobre os animais!',
    quickCards: [
      {
        id: 'ani_sons',
        title: 'Sons da Floresta',
        subtitle: 'Explore melodias e sons calmos',
        bg: '#E0F3E5',
        iconBg: '#C4E7CE',
        iconColor: '#27633B',
        action: { type: 'section', section: 'musica' },
      },
      {
        id: 'ani_hab',
        title: 'Habitat dos Bichos',
        subtitle: 'Histórias visuais com animais',
        bg: '#FBE6D4',
        iconBg: '#F5D0B2',
        iconColor: '#9C4D21',
        action: { type: 'game', gameId: 'historia' },
      },
      {
        id: 'ani_puz',
        title: 'Quebra-Cabeça Animal',
        subtitle: 'Monte figuras de bichinhos',
        bg: '#DFEEFF',
        iconBg: '#C4DFFB',
        iconColor: '#2B5B8C',
        action: { type: 'game', gameId: 'quebra-cabeca' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'Qual bichinho gosta de pular entre galhos e comer bananas?',
          options: ['Macaquinho', 'Peixinho', 'Tartaruga'],
          correctIndex: 0,
          feedback: 'Acertou! O macaquinho é muito ágil nos galhos.',
        },
        {
          prompt: 'Qual animal carrega a própria casinha (casco) nas costas?',
          options: ['Tartaruga', 'Coelho', 'Leão'],
          correctIndex: 0,
          feedback: 'Isso! A tartaruga se protege dentro do casco.',
        },
        {
          prompt: 'Como o gatinho mostra que está calmo e feliz?',
          options: ['Ronronando baixinho', 'Voando alto', 'Mudando de cor'],
          correctIndex: 0,
          feedback: 'Que fofo! O ronronar traz muita calma.',
        },
      ],
      '6_8': [
        {
          prompt: 'Para que serve a cauda bem peluda da raposa no frio?',
          options: ['Funciona como um cobertor quentinho', 'Serve para nadar rápido', 'Ajuda a cavar o mar'],
          correctIndex: 0,
          feedback: 'Incrível! Ela se enrola com a cauda para ficar aquecida.',
        },
        {
          prompt: 'Como as abelhas avisam as amigas onde há flores cheias de néctar?',
          options: ['Fazendo uma dança em círculos', 'Cantando bem alto', 'Batendo os pés na terra'],
          correctIndex: 0,
          feedback: 'Verdade! A dança das abelhas mostra a direção das flores.',
        },
        {
          prompt: 'Como as baleias se comunicam de longe no oceano?',
          options: ['Cantando melodias suaves na água', 'Piscando lanternas', 'Pulando na areia'],
          correctIndex: 0,
          feedback: 'Sim! O canto das baleias viaja quilômetros pelo mar.',
        },
      ],
      '9_12': [
        {
          prompt: 'Como os golfinhos conseguem descansar sem deixar de respirar na superfície?',
          options: ['Dormem com metade do cérebro por vez', 'Ficam presos nas pedras', 'Dormem apenas no verão'],
          correctIndex: 0,
          feedback: 'Correto! Metade descansa enquanto a outra cuida da respiração.',
        },
        {
          prompt: 'Por que a coruja consegue observar ao redor sem mexer o corpo?',
          options: ['Gira o pescoço quase inteiro', 'Tem olhos na ponta das asas', 'Usa antenas sensíveis'],
          correctIndex: 0,
          feedback: 'Muito bem! A anatomia do pescoço da coruja é impressionante.',
        },
        {
          prompt: 'Por que os pinguins escorregam de barriga na neve?',
          options: ['Para economizar energia no deslocamento', 'Porque não têm patas', 'Para fugir do sol'],
          correctIndex: 0,
          feedback: 'Exato! Deslizar no gelo gasta bem menos energia.',
        },
      ],
    },
  },

  trem: {
    id: 'trem',
    emoji: '🚂',
    subtitleLabel: 'Trem 🚂',
    heroTitle: 'Todos a bordo do Expresso da Descoberta!',
    heroGradient: 'linear-gradient(135deg, #D9EEFF 0%, #E7ECFF 58%, #E6F6EC 100%)',
    heroTextColor: '#253D6E',
    heroSubColor: '#465D8C',
    ctaBg: '#4361AA',
    ctaHoverBg: '#344E8F',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F7F9FC',
    soundButtonLabel: 'Apito "Piuí"',
    confettiTokens: ['🚂', '🎟️', '⭐', '☁️'],
    challengeTitle: 'Desafio do Expresso DesenvolveMente',
    challengeIntro: 'A Maria-Fumaça convida você para uma viagem tranquila pelos trilhos!',
    quickCards: [
      {
        id: 'trem_pal',
        title: 'Estação das Palavras',
        subtitle: 'Histórias e figuras na viagem',
        bg: '#FDE5DC',
        iconBg: '#F7CFC0',
        iconColor: '#9E4632',
        action: { type: 'game', gameId: 'historia' },
      },
      {
        id: 'trem_log',
        title: 'Trilhos da Lógica',
        subtitle: 'Ordene vagões e sequências',
        bg: '#DFEEFF',
        iconBg: '#C4DFFB',
        iconColor: '#2B5B8C',
        action: { type: 'game', gameId: 'sequencia' },
      },
      {
        id: 'trem_mus',
        title: 'Expresso Musical',
        subtitle: 'Ritmos suaves de trem',
        bg: '#EAE2FC',
        iconBg: '#D8CAFA',
        iconColor: '#4E378A',
        action: { type: 'section', section: 'musica' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'Onde o trem corre com segurança para não sair do caminho?',
          options: ['Nos trilhos', 'Nas nuvens', 'Dentro da piscina'],
          correctIndex: 0,
          feedback: 'Isso! Os trilhos guiam cada vagão com segurança.',
        },
        {
          prompt: 'O que sai branquinho pela chaminé da Maria-Fumaça?',
          options: ['Nuvem de vapor', 'Areia da praia', 'Folhas secas'],
          correctIndex: 0,
          feedback: 'Muito bem! É vapor quentinho em forma de nuvem.',
        },
        {
          prompt: 'Qual som divertido avisa que o trem está chegando na estação?',
          options: ['Piuí!', 'Miau!', 'Au-au!'],
          correctIndex: 0,
          feedback: 'Piuí! Todos prontos na plataforma.',
        },
      ],
      '6_8': [
        {
          prompt: 'Qual o nome da pessoa que conduz o trem observando os sinais?',
          options: ['Maquinista', 'Astronauta', 'Jardineiro'],
          correctIndex: 0,
          feedback: 'Correto! O maquinista cuida de toda a viagem na cabine.',
        },
        {
          prompt: 'Se o trem tem a locomotiva e mais 3 vagões atrás, quantas partes formam o trem?',
          options: ['4 partes', '2 partes', '6 partes'],
          correctIndex: 0,
          feedback: 'Excelente conta! 1 locomotiva + 3 vagões = 4 partes.',
        },
        {
          prompt: 'Para que serve o farol aceso na frente do trem?',
          options: ['Iluminar o caminho nos túneis e à noite', 'Esquentar os trilhos', 'Fazer bolhas'],
          correctIndex: 0,
          feedback: 'Boa! O farol ilumina os trilhos lá na frente.',
        },
      ],
      '9_12': [
        {
          prompt: 'Por que os trilhos oferecem previsibilidade para o trajeto de um trem?',
          options: ['Seguem um traçado fixo e sinalizado', 'Mudam de direção sozinhos no ar', 'Não têm paradas'],
          correctIndex: 0,
          feedback: 'Perfeito! Os trilhos e semáforos garantem trajetos ordenados.',
        },
        {
          prompt: 'Se um expresso passa por 3 estações em 15 minutos no mesmo ritmo, quanto leva entre cada estação?',
          options: ['5 minutos', '10 minutos', '15 minutos'],
          correctIndex: 0,
          feedback: 'Ótimo cálculo! 15 dividido por 3 dá 5 minutos.',
        },
        {
          prompt: 'Como funcionavam as antigas locomotivas Maria-Fumaça?',
          options: ['Aqueciam água para gerar vapor que movia as rodas', 'Usavam velas de barco', 'Eram empurradas pelo vento'],
          correctIndex: 0,
          feedback: 'Acertou! A força do vapor movia os pistões e as rodas.',
        },
      ],
    },
  },

  espaco: {
    id: 'espaco',
    emoji: '🚀',
    subtitleLabel: 'Espaço 🚀',
    heroTitle: 'Decole para novas descobertas espaciais!',
    heroGradient: 'linear-gradient(135deg, #E6EEFF 0%, #D8E6FF 55%, #EDE6FF 100%)',
    heroTextColor: '#253166',
    heroSubColor: '#48568C',
    ctaBg: '#536DFE',
    ctaHoverBg: '#3F58E2',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F7F9FC',
    soundButtonLabel: 'Som Espacial',
    confettiTokens: ['🚀', '⭐', '🪐', '✨'],
    challengeTitle: 'Missão Espacial DesenvolveMente',
    challengeIntro: 'Explore constelações, foguetes e planetas ao lado da nossa astronauta!',
    quickCards: [
      {
        id: 'esp_let',
        title: 'Galáxia das Letras',
        subtitle: 'Histórias e palavras no cosmos',
        bg: '#EAE2FC',
        iconBg: '#D8CAFA',
        iconColor: '#4E378A',
        action: { type: 'game', gameId: 'historia' },
      },
      {
        id: 'esp_num',
        title: 'Órbita dos Números',
        subtitle: 'Sequências estelares calmas',
        bg: '#DFEEFF',
        iconBg: '#C4DFFB',
        iconColor: '#2B5B8C',
        action: { type: 'game', gameId: 'sequencia' },
      },
      {
        id: 'esp_sons',
        title: 'Sons das Estrelas',
        subtitle: 'Melodias espaciais suaves',
        bg: '#FDE5DC',
        iconBg: '#F7CFC0',
        iconColor: '#9E4632',
        action: { type: 'section', section: 'musica' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'O que o astronauta usa na cabeça para respirar tranquilo no espaço?',
          options: ['Capacete espacial', 'Chapéu de palha', 'Guarda-chuva'],
          correctIndex: 0,
          feedback: 'Isso! O capacete protege o astronauta durante o passeio.',
        },
        {
          prompt: 'Qual veículo viaja lá para cima em direção às estrelas?',
          options: ['Foguete', 'Bicicleta', 'Barquinho'],
          correctIndex: 0,
          feedback: 'Decolou! O foguete leva os exploradores pelo espaço.',
        },
        {
          prompt: 'O que ilumina o céu durante a noite junto com as estrelas?',
          options: ['A Lua', 'Um girassol', 'Um semáforo'],
          correctIndex: 0,
          feedback: 'Muito bem! A Lua brilha suave no céu noturno.',
        },
      ],
      '6_8': [
        {
          prompt: 'Qual instrumento com lentes ajuda a observar estrelas e crateras da Lua?',
          options: ['Telescópio', 'Regador', 'Violão'],
          correctIndex: 0,
          feedback: 'Acertou! O telescópio aproxima objetos bem distantes.',
        },
        {
          prompt: 'Como chamamos um grupo de estrelas que forma um desenho no céu?',
          options: ['Constelação', 'Floresta', 'Estação'],
          correctIndex: 0,
          feedback: 'Perfeito! Constelações ligam pontinhos luminosos no céu.',
        },
        {
          prompt: 'O que acontece com o corpo do astronauta dentro da nave em órbita?',
          options: ['Flutua levemente sem peso', 'Fica colado no chão', 'Fica gigante'],
          correctIndex: 0,
          feedback: 'Sim! Em microgravidade tudo flutua bem devagar.',
        },
      ],
      '9_12': [
        {
          prompt: 'Qual é a nossa estrela central que aquece a Terra e os outros planetas?',
          options: ['O Sol', 'A Lua', 'Marte'],
          correctIndex: 0,
          feedback: 'Correto! O Sol é uma estrela no centro do Sistema Solar.',
        },
        {
          prompt: 'O que são os cometas que às vezes passam com cauda luminosa?',
          options: ['Bolas de gelo, rocha e poeira espacial', 'Pedaços de nuvem da Terra', 'Satélites de metal'],
          correctIndex: 0,
          feedback: 'Muito bem! Quando chegam perto do Sol, formam sua cauda brilhante.',
        },
        {
          prompt: 'Como se chama a grande família de bilhões de estrelas onde vivemos?',
          options: ['Via Láctea (Galáxia)', 'Órbita Lunar', 'Nebulosa Sul'],
          correctIndex: 0,
          feedback: 'Incrível! Nossa galáxia se chama Via Láctea.',
        },
      ],
    },
  },

  floresta: {
    id: 'floresta',
    emoji: '🌲',
    subtitleLabel: 'Floresta 🌲',
    heroTitle: 'Caminhe pela trilha serena da floresta!',
    heroGradient: 'linear-gradient(135deg, #E4F5EC 0%, #DCEEFF 100%)',
    heroTextColor: '#1E4C36',
    heroSubColor: '#3C6953',
    ctaBg: '#37784C',
    ctaHoverBg: '#2A5E3B',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F7F9FC',
    soundButtonLabel: 'Harpa e Pássaros',
    confettiTokens: ['🌲', '🦊', '🍃', '✨'],
    challengeTitle: 'Desafio da Floresta DesenvolveMente',
    challengeIntro: 'A Raposinha e a Corujinha guardaram segredos gentis sobre a mata!',
    quickCards: [
      {
        id: 'flo_pal',
        title: 'Trilha das Palavras',
        subtitle: 'Histórias visuais na cabana',
        bg: '#E0F3E5',
        iconBg: '#C4E7CE',
        iconColor: '#27633B',
        action: { type: 'game', gameId: 'historia' },
      },
      {
        id: 'flo_fol',
        title: 'Enigma das Folhas',
        subtitle: 'Atenção aos detalhes da mata',
        bg: '#FFF3CE',
        iconBg: '#FAE6A7',
        iconColor: '#7D5B11',
        action: { type: 'game', gameId: 'percepcao' },
      },
      {
        id: 'flo_som',
        title: 'Sons da Mata',
        subtitle: 'Pássaros, riacho e calma',
        bg: '#DFEEFF',
        iconBg: '#C4DFFB',
        iconColor: '#2B5B8C',
        action: { type: 'section', section: 'musica' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'Quem acende uma luzinha suave na floresta quando chega a noite?',
          options: ['Vagalume', 'Tartaruga', 'Pinha'],
          correctIndex: 0,
          feedback: 'Brilhou! O vagalume ilumina suavemente o entardecer.',
        },
        {
          prompt: 'Qual bichinho adora guardar sementes nos cantinhos das árvores?',
          options: ['Esquilo', 'Baleia', 'Peixe'],
          correctIndex: 0,
          feedback: 'Isso mesmo! O esquilo é super organizado com as sementes.',
        },
        {
          prompt: 'De que cor costumam ser as folhas saudáveis da floresta?',
          options: ['Verdes', 'Roxas escuras', 'Prateadas'],
          correctIndex: 0,
          feedback: 'Muito bem! Folhinhas verdes trazem frescor para a mata.',
        },
      ],
      '6_8': [
        {
          prompt: 'Como as folhas das árvores ajudam a planta a crescer forte?',
          options: ['Transformando a luz do sol em energia', 'Fazendo vento forte', 'Escondendo a chuva'],
          correctIndex: 0,
          feedback: 'Boa! É assim que as plantas produzem seu alimento.',
        },
        {
          prompt: 'Por que os troncos caídos são úteis na natureza?',
          options: ['Viram pontes e abrigo para insetos e musgos', 'Impedem a chuva de cair', 'Assustam os pássaros'],
          correctIndex: 0,
          feedback: 'Exato! Nada se desperdiça na floresta.',
        },
        {
          prompt: 'Qual pequeno besouro vermelho tem pintinhas pretas nas asas?',
          options: ['Joaninha', 'Abelha', 'Formiga'],
          correctIndex: 0,
          feedback: 'Acertou! A joaninha ajuda a cuidar das plantas do jardim.',
        },
      ],
      '9_12': [
        {
          prompt: 'Qual é o papel dos cogumelos e fungos no solo úmido da mata?',
          options: ['Ajudam a reciclar folhas secas em nutrientes', 'Queimam as raízes', 'Bloqueiam o oxigênio'],
          correctIndex: 0,
          feedback: 'Correto! Eles renovam a terra para que novas árvores nasçam.',
        },
        {
          prompt: 'Como as pinhas protegem os pinheiros?',
          options: ['Guardam as sementes até o momento ideal de brotar', 'Afastam a luz solar', 'Acumulam poeira'],
          correctIndex: 0,
          feedback: 'Muito bem! A pinha é um abrigo natural para as sementes.',
        },
        {
          prompt: 'Como as copas das árvores ajudam o clima da floresta?',
          options: ['Mantêm sombra fresca e umidade para todo o ecossistema', 'Secam os riachos', 'Param o vento'],
          correctIndex: 0,
          feedback: 'Perfeito! A floresta funciona em equilíbrio como uma grande comunidade.',
        },
      ],
    },
  },

  planetas: {
    id: 'planetas',
    emoji: '🪐',
    subtitleLabel: 'Planetas 🪐',
    heroTitle: 'Viaje pelo Sistema Solar com tranquilidade!',
    heroGradient: 'linear-gradient(135deg, #E5EDFF 0%, #D8E6FF 50%, #EFE6FF 100%)',
    heroTextColor: '#2E2363',
    heroSubColor: '#4F4485',
    ctaBg: '#536DFE',
    ctaHoverBg: '#3F58E2',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F7F9FC',
    soundButtonLabel: 'Som Orbital',
    confettiTokens: ['🪐', '🌍', '🌙', '⭐'],
    challengeTitle: 'Desafio dos Planetas DesenvolveMente',
    challengeIntro: 'Saturno, Terra e a Lua prepararam 3 perguntas suaves sobre o Sistema Solar!',
    quickCards: [
      {
        id: 'pla_let',
        title: 'Sistema Solar das Letras',
        subtitle: 'Explore histórias planetárias',
        bg: '#EAE2FC',
        iconBg: '#D8CAFA',
        iconColor: '#4E378A',
        action: { type: 'game', gameId: 'historia' },
      },
      {
        id: 'pla_orb',
        title: 'Órbita dos Números',
        subtitle: 'Ordem e sequências em órbita',
        bg: '#DFEEFF',
        iconBg: '#C4DFFB',
        iconColor: '#2B5B8C',
        action: { type: 'game', gameId: 'sequencia' },
      },
      {
        id: 'pla_sons',
        title: 'Sons dos Planetas',
        subtitle: 'Acordes orbitais relaxantes',
        bg: '#FFF3CE',
        iconBg: '#FAE6A7',
        iconColor: '#7D5B11',
        action: { type: 'section', section: 'musica' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'Qual planeta tem grandes anéis brilhantes girando ao redor?',
          options: ['Saturno', 'Terra', 'Lua'],
          correctIndex: 0,
          feedback: 'Isso mesmo! Os anéis de Saturno são famosos e lindos.',
        },
        {
          prompt: 'Qual é o planeta azul cheio de mares onde nós vivemos?',
          options: ['Terra', 'Marte', 'Netuno'],
          correctIndex: 0,
          feedback: 'Acertou! A Terra é o nosso lar acolhedor.',
        },
        {
          prompt: 'O que vemos no céu à noite com buraquinhos chamados crateras?',
          options: ['A Lua', 'O arco-íris', 'A nuvem'],
          correctIndex: 0,
          feedback: 'Sim! A Lua cheia de crateras acompanha a Terra.',
        },
      ],
      '6_8': [
        {
          prompt: 'Qual planeta é conhecido como "planeta vermelho" por causa da areia e rochas?',
          options: ['Marte', 'Vênus', 'Urano'],
          correctIndex: 0,
          feedback: 'Boa! Marte tem tons avermelhados bem fáceis de reconhecer.',
        },
        {
          prompt: 'Qual é o maior planeta de todo o nosso Sistema Solar?',
          options: ['Júpiter', 'Mercúrio', 'Plutão'],
          correctIndex: 0,
          feedback: 'Perfeito! Júpiter é um gigante gasoso enorme.',
        },
        {
          prompt: 'Qual planeta fica mais pertinho do Sol?',
          options: ['Mercúrio', 'Netuno', 'Saturno'],
          correctIndex: 0,
          feedback: 'Isso! Mercúrio dá a volta ao redor do Sol bem rapidinho.',
        },
      ],
      '9_12': [
        {
          prompt: 'De que são feitos principalmente os grandes anéis de Saturno?',
          options: ['Pedaços de gelo, poeira e rochas', 'Fumaça colorida', 'Luz líquida'],
          correctIndex: 0,
          feedback: 'Excelente! São bilhões de partículas de gelo e rocha em órbita.',
        },
        {
          prompt: 'O que mantém todos os planetas girando em órbitas previsíveis ao redor do Sol?',
          options: ['A força da gravidade solar', 'O vento da Terra', 'A luz da Lua'],
          correctIndex: 0,
          feedback: 'Correto! A gravidade guia cada planeta em sua órbita.',
        },
        {
          prompt: 'Qual planeta azul distante gira bastante inclinado de lado?',
          options: ['Urano', 'Mercúrio', 'Vênus'],
          correctIndex: 0,
          feedback: 'Incrível! Urano gira quase deitado em sua órbita.',
        },
      ],
    },
  },

  carros: {
    id: 'carros',
    emoji: '🚗',
    subtitleLabel: 'Carros 🚗',
    heroTitle: 'Acelere com calma e atenção na pista!',
    heroGradient: 'linear-gradient(135deg, #FDE5DC 0%, #FFF3CE 55%, #DFEEFF 100%)',
    heroTextColor: '#692F1E',
    heroSubColor: '#7D4B3B',
    ctaBg: '#C96D3B',
    ctaHoverBg: '#A8572C',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F7F9FC',
    soundButtonLabel: 'Som da Pista',
    confettiTokens: ['🚗', '🏁', '⭐', '🏆'],
    challengeTitle: 'Desafio de Pista DesenvolveMente',
    challengeIntro: 'Complete as voltas da pista sem pressa e conquiste a bandeirinha da amizade!',
    quickCards: [
      {
        id: 'car_let',
        title: 'Pista das Letras',
        subtitle: 'Histórias e placas do caminho',
        bg: '#FDE5DC',
        iconBg: '#F7CFC0',
        iconColor: '#9E4632',
        action: { type: 'game', gameId: 'historia' },
      },
      {
        id: 'car_num',
        title: 'Contagem nas Corridas',
        subtitle: 'Conte voltas e carrinhos',
        bg: '#FFF3CE',
        iconBg: '#FAE6A7',
        iconColor: '#7D5B11',
        action: { type: 'game', gameId: 'sequencia' },
      },
      {
        id: 'car_puz',
        title: 'Oficina dos Carrinhos',
        subtitle: 'Monte e pinte com calma',
        bg: '#DFEEFF',
        iconBg: '#C4DFFB',
        iconColor: '#2B5B8C',
        action: { type: 'game', gameId: 'quebra-cabeca' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'Qual luz do semáforo indica que o carrinho pode seguir em frente?',
          options: ['Verde', 'Vermelha', 'Azul'],
          correctIndex: 0,
          feedback: 'Acertou! Verde significa caminho livre e seguro.',
        },
        {
          prompt: 'Quantas rodas um carro comum usa para andar na pista?',
          options: ['4 rodas', '2 rodas', '8 rodas'],
          correctIndex: 0,
          feedback: 'Muito bem! Quatro rodas dão equilíbrio ao carrinho.',
        },
        {
          prompt: 'O que devemos colocar sempre antes do carro partir?',
          options: ['O cinto de segurança', 'Um guarda-sol', 'Uma mochila na cabeça'],
          correctIndex: 0,
          feedback: 'Perfeito! Cinto afivelado deixa todos seguros.',
        },
      ],
      '6_8': [
        {
          prompt: 'Para que serve a bandeirinha quadriculada no final da pista?',
          options: ['Mostrar a linha de chegada', 'Avisar que vai chover', 'Trocar a cor do carro'],
          correctIndex: 0,
          feedback: 'Isso! Ela celebra quem concluiu todas as voltas.',
        },
        {
          prompt: 'Se um carrinho deu 3 voltas de manhã e 2 à tarde, quantas voltas completou?',
          options: ['5 voltas', '4 voltas', '7 voltas'],
          correctIndex: 0,
          feedback: 'Ótima conta! 3 + 2 = 5 voltas.',
        },
        {
          prompt: 'O que significa fazer uma parada no Pit Stop durante a corrida?',
          options: ['Cuidar do carro, descansar e beber água', 'Ir embora sem avisar', 'Dirigir de olhos fechados'],
          correctIndex: 0,
          feedback: 'Exato! Fazer pausas ajuda o piloto e o carro a continuarem bem.',
        },
      ],
      '9_12': [
        {
          prompt: 'Por que o piloto diminui a velocidade antes de entrar em uma curva?',
          options: ['Para manter o controle e a estabilidade dos pneus', 'Para desligar o volante', 'Para gastar mais combustível'],
          correctIndex: 0,
          feedback: 'Correto! Controlar o ritmo antes das curvas traz segurança.',
        },
        {
          prompt: 'Se cada volta na pista tem 2 quilômetros, quantos quilômetros têm 6 voltas?',
          options: ['12 quilômetros', '8 quilômetros', '10 quilômetros'],
          correctIndex: 0,
          feedback: 'Mandou bem! 6 × 2 = 12 quilômetros.',
        },
        {
          prompt: 'Qual é o objetivo principal de aprender regras em uma pista amigável?',
          options: ['Garantir respeito, segurança e diversão para todos', 'Correr sem olhar os sinais', 'Chegar com pressa'],
          correctIndex: 0,
          feedback: 'Perfeito! Regras claras protegem todo mundo.',
        },
      ],
    },
  },

  musicas: {
    id: 'musicas',
    emoji: '🎵',
    subtitleLabel: 'Música 🎵',
    heroTitle: 'Sinta cada melodia com suavidade e alegria!',
    heroGradient: 'linear-gradient(135deg, #E7E6FF 0%, #FBE7F3 52%, #E6F3FF 100%)',
    heroTextColor: '#432B7A',
    heroSubColor: '#664F8E',
    ctaBg: '#6C4AB6',
    ctaHoverBg: '#5A3BA0',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F7F9FC',
    soundButtonLabel: 'Acorde Musical',
    confettiTokens: ['🎵', '🎶', '🎹', '⭐'],
    challengeTitle: 'Desafio Musical DesenvolveMente',
    challengeIntro: 'O Violão e o Teclado prepararam um desafio cheio de ritmo gentil!',
    quickCards: [
      {
        id: 'mus_let',
        title: 'Ritmo das Letras',
        subtitle: 'Palavras e histórias cantadas',
        bg: '#FCE4EC',
        iconBg: '#F7C9D9',
        iconColor: '#9E3E5D',
        action: { type: 'game', gameId: 'historia' },
      },
      {
        id: 'mus_num',
        title: 'Contagem das Notas',
        subtitle: 'Conte tempos e batidas',
        bg: '#EAE2FC',
        iconBg: '#D8CAFA',
        iconColor: '#4E378A',
        action: { type: 'game', gameId: 'sequencia' },
      },
      {
        id: 'mus_ins',
        title: 'Sons dos Instrumentos',
        subtitle: 'Toque acordes e kalimba suave',
        bg: '#DFEEFF',
        iconBg: '#C4DFFB',
        iconColor: '#2B5B8C',
        action: { type: 'section', section: 'musica' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'Qual instrumento tocamos apertando teclas brancas e pretas?',
          options: ['Piano / Teclado', 'Tambor', 'Chocalho'],
          correctIndex: 0,
          feedback: 'Isso mesmo! Cada tecla tem um som diferente e doce.',
        },
        {
          prompt: 'Qual som costuma nos ajudar a descansar e relaxar?',
          options: ['Música calma e baixinha', 'Buzina bem alta', 'Panela batendo'],
          correctIndex: 0,
          feedback: 'Muito bem! Sons suaves acalmam o corpo.',
        },
        {
          prompt: 'O violão produz som quando fazemos vibrar o quê?',
          options: ['Suas cordas', 'Suas rodas', 'Seus botões'],
          correctIndex: 0,
          feedback: 'Acertou! As cordas vibram suavemente no violão.',
        },
      ],
      '6_8': [
        {
          prompt: 'Quantas cordas costuma ter um violão tradicional?',
          options: ['6 cordas', '2 cordas', '20 cordas'],
          correctIndex: 0,
          feedback: 'Correto! O violão clássico possui 6 cordas.',
        },
        {
          prompt: 'Para que serve o fone de conforto quando um lugar está barulhento?',
          options: ['Proteger os ouvidos diminuindo excesso de ruído', 'Aumentar o volume', 'Fazer eco'],
          correctIndex: 0,
          feedback: 'Perfeito! Cuidar do conforto auditivo é essencial.',
        },
        {
          prompt: 'Qual símbolo musical abre a partitura da maioria das melodias?',
          options: ['Clave de Sol', 'Estrela do Norte', 'Bandeira'],
          correctIndex: 0,
          feedback: 'Muito bem! A Clave de Sol organiza as notas na pauta.',
        },
      ],
      '9_12': [
        {
          prompt: 'O que marca o pulso constante de uma música, como um relógio calmo?',
          options: ['O ritmo / andamento', 'A cor do instrumento', 'O tamanho do palco'],
          correctIndex: 0,
          feedback: 'Excelente! O ritmo mantém toda a melodia organizada.',
        },
        {
          prompt: 'Quais são as sete notas musicais clássicas em ordem?',
          options: ['Dó, Ré, Mi, Fá, Sol, Lá, Si', 'Um, Dois, Três, Quatro', 'Sol, Lua, Terra, Marte'],
          correctIndex: 0,
          feedback: 'Acertou em cheio! Dó-Ré-Mi-Fá-Sol-Lá-Si.',
        },
        {
          prompt: 'Como a harpa e a kalimba produzem sons relaxantes?',
          options: ['Pela vibração suave de cordas ou lâminas afinadas', 'Pelo atrito de ferro', 'Por apitos de pressão'],
          correctIndex: 0,
          feedback: 'Perfeito! São instrumentos acústicos muito usados na musicoterapia.',
        },
      ],
    },
  },

  plantas: {
    id: 'plantas',
    emoji: '🌱',
    subtitleLabel: 'Plantas 🌱',
    heroTitle: 'Cultive descobertas no seu próprio jardim!',
    heroGradient: 'linear-gradient(135deg, #E3F5EB 0%, #DDF0EC 100%)',
    heroTextColor: '#1E4C36',
    heroSubColor: '#3C6953',
    ctaBg: '#37784C',
    ctaHoverBg: '#2A5E3B',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F7F9FC',
    soundButtonLabel: 'Som da Natureza',
    confettiTokens: ['🌱', '🌻', '🍃', '⭐'],
    challengeTitle: 'Desafio do Jardim DesenvolveMente',
    challengeIntro: 'O Vasinho Feliz e o Girassol Amigo convidam você para cuidar das plantinhas!',
    quickCards: [
      {
        id: 'pla_let_j',
        title: 'Jardim das Letras',
        subtitle: 'Histórias visuais da estufa',
        bg: '#E0F3E5',
        iconBg: '#C4E7CE',
        iconColor: '#27633B',
        action: { type: 'game', gameId: 'historia' },
      },
      {
        id: 'pla_num_f',
        title: 'Contagem das Flores',
        subtitle: 'Conte pétalas e vasinhos',
        bg: '#FFF3CE',
        iconBg: '#FAE6A7',
        iconColor: '#7D5B11',
        action: { type: 'game', gameId: 'sequencia' },
      },
      {
        id: 'pla_ciclo',
        title: 'Ciclo das Plantas',
        subtitle: 'Monte e explore a natureza',
        bg: '#DFEEFF',
        iconBg: '#C4DFFB',
        iconColor: '#2B5B8C',
        action: { type: 'challenge' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'O que usamos para levar água na medida certa até a terra do vasinho?',
          options: ['Regador', 'Martelo', 'Sapato'],
          correctIndex: 0,
          feedback: 'Isso mesmo! O regador molha a terra devagarinho.',
        },
        {
          prompt: 'Qual parte nasce primeiro bem pequenininha quando a semente cresce?',
          options: ['O broto verde', 'Uma pedra', 'Uma nuvem'],
          correctIndex: 0,
          feedback: 'Lindo! O brotinho verde vai em busca da luz.',
        },
        {
          prompt: 'Que flor amarela gosta de acompanhar a luz do sol?',
          options: ['Girassol', 'Cogumelo', 'Cacto seco'],
          correctIndex: 0,
          feedback: 'Sim! O girassol sorri acompanhando a luz do dia.',
        },
      ],
      '6_8': [
        {
          prompt: 'Qual parte da planta fica dentro da terra segurando-a e bebendo nutrientes?',
          options: ['A raiz', 'A pétala', 'O caule'],
          correctIndex: 0,
          feedback: 'Muito bem! Raízes firmes sustentam toda a plantinha.',
        },
        {
          prompt: 'De que três coisas essenciais uma planta precisa para viver?',
          options: ['Água, luz do sol e terra fofa', 'Música alta e neve', 'Cola e papel'],
          correctIndex: 0,
          feedback: 'Correto! Água, luz e nutrientes formam o cuidado completo.',
        },
        {
          prompt: 'Como o cacto consegue viver bem em lugares com pouca chuva?',
          options: ['Guarda água dentro do próprio corpo', 'Voa até o rio', 'Não usa água nunca'],
          correctIndex: 0,
          feedback: 'Acertou! O cacto armazena água com muita inteligência.',
        },
      ],
      '9_12': [
        {
          prompt: 'Qual é o nome do processo em que a folha transforma luz solar em energia?',
          options: ['Fotossíntese', 'Germinação', 'Polinização'],
          correctIndex: 0,
          feedback: 'Excelente! Na fotossíntese a planta produz energia e libera oxigênio.',
        },
        {
          prompt: 'Por que afofar a terra do vaso com cuidado ajuda as raízes?',
          options: ['Permite que o ar e a água circulem melhor no solo', 'Impede a semente de nascer', 'Deixa a folha azul'],
          correctIndex: 0,
          feedback: 'Correto! Solo aerado ajuda a raiz a respirar e absorver água.',
        },
        {
          prompt: 'Qual a sequência correta do ciclo de vida de uma planta com flor?',
          options: ['Semente → Broto → Planta adulta → Flor e novas sementes', 'Flor → Semente → Pedra', 'Folha → Raiz → Nuvem'],
          correctIndex: 0,
          feedback: 'Perfeito! Cada etapa acontece no seu tempo natural.',
        },
      ],
    },
  },

  flores: {
    id: 'flores',
    emoji: '🌸',
    subtitleLabel: 'Flores 🌸',
    heroTitle: 'Desabroche em um jardim cheio de cores suaves!',
    heroGradient: 'linear-gradient(135deg, #FDECF3 0%, #F4ECFF 52%, #E7F7EE 100%)',
    heroTextColor: '#692842',
    heroSubColor: '#7D475E',
    ctaBg: '#B14D6C',
    ctaHoverBg: '#943B57',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F7F9FC',
    soundButtonLabel: 'Som da Primavera',
    confettiTokens: ['🌸', '🌷', '🌼', '🦋'],
    challengeTitle: 'Desafio das Flores DesenvolveMente',
    challengeIntro: 'Pétalas macias e uma borboletinha amiga trazem descobertas sobre as flores!',
    quickCards: [
      {
        id: 'flr_let',
        title: 'Pétalas das Letras',
        subtitle: 'Histórias floridas e suaves',
        bg: '#FCE4EC',
        iconBg: '#F7C9D9',
        iconColor: '#9E3E5D',
        action: { type: 'game', gameId: 'historia' },
      },
      {
        id: 'flr_num',
        title: 'Contagem no Canteiro',
        subtitle: 'Conte flores e padrões',
        bg: '#FFF3CE',
        iconBg: '#FAE6A7',
        iconColor: '#7D5B11',
        action: { type: 'game', gameId: 'sequencia' },
      },
      {
        id: 'flr_pin',
        title: 'Pintura do Jardim',
        subtitle: 'Pinte flores em tons pastéis',
        bg: '#E0F3E5',
        iconBg: '#C4E7CE',
        iconColor: '#27633B',
        action: { type: 'game', gameId: 'colorir' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'Qual inseto colorido visita as flores suavemente durante o dia?',
          options: ['Borboleta', 'Peixe', 'Caranguejo'],
          correctIndex: 0,
          feedback: 'Lindo! A borboleta adora pousar nas pétalas.',
        },
        {
          prompt: 'Qual parte colorida deixa a flor bem bonita para os visitantes?',
          options: ['As pétalas', 'As pedras', 'Os galhos secos'],
          correctIndex: 0,
          feedback: 'Isso mesmo! As pétalas têm cores e cheiros suaves.',
        },
        {
          prompt: 'Que flor tem pétalas branquinhas e miolo amarelo?',
          options: ['Margarida', 'Cacto sem flor', 'Pinheiro'],
          correctIndex: 0,
          feedback: 'Acertou! A margarida é super alegre.',
        },
      ],
      '6_8': [
        {
          prompt: 'Por que as flores têm cores e aromas tão agradáveis?',
          options: ['Para atrair abelhas e borboletas que ajudam a formar sementes', 'Para assustar a chuva', 'Para virar pedra'],
          correctIndex: 0,
          feedback: 'Muito bem! Insetos polinizadores são grandes amigos do jardim.',
        },
        {
          prompt: 'Qual flor lilás tem cheirinho calmante muito usado antes de dormir?',
          options: ['Lavanda', 'Samambaia', 'Pimenta'],
          correctIndex: 0,
          feedback: 'Sim! O aroma da lavanda traz sensação de aconchego.',
        },
        {
          prompt: 'Onde a flor de lótus costuma abrir suas pétalas?',
          options: ['Flutuando sobre a água calma de lagos', 'No alto da neve', 'Dentro de túneis'],
          correctIndex: 0,
          feedback: 'Verdade! A lótus cresce limpa sobre a água serena.',
        },
      ],
      '9_12': [
        {
          prompt: 'Como as abelhas e borboletas ajudam o jardim ao visitar várias flores?',
          options: ['Fazendo a polinização ao levar pólen de uma flor à outra', 'Arrancando as folhas', 'Secando a terra'],
          correctIndex: 0,
          feedback: 'Correto! A polinização permite o nascimento de frutos e sementes.',
        },
        {
          prompt: 'Como se chama a flor em forma de taça suave que nasce de um bulbo na primavera?',
          options: ['Tulipa', 'Pinheiro', 'Musgo'],
          correctIndex: 0,
          feedback: 'Muito bem! As tulipas florescem lindas na primavera.',
        },
        {
          prompt: 'Se um canteiro tem 4 margaridas, 4 tulipas e 4 rosas, quantas flores há ao todo?',
          options: ['12 flores', '8 flores', '16 flores'],
          correctIndex: 0,
          feedback: 'Ótima conta! 4 × 3 = 12 flores coloridas.',
        },
      ],
    },
  },

  personalizado: {
    id: 'personalizado',
    emoji: '⭐',
    subtitleLabel: 'Tema Especial ⭐',
    heroTitle: 'Sua jornada de descobertas começa agora!',
    heroGradient: 'linear-gradient(135deg, #EAE2FC 0%, #DFEEFF 55%, #FFF3CE 100%)',
    heroTextColor: '#2D1F54',
    heroSubColor: '#4E4270',
    ctaBg: '#6C4AB6',
    ctaHoverBg: '#5A3BA0',
    sidebarBg: '#DCE4F7',
    headerBg: '#FFFFFF',
    canvasBg: '#F7F9FC',
    soundButtonLabel: 'Melodia Suave',
    confettiTokens: ['⭐', '✨', '🌈', '💛'],
    challengeTitle: 'Desafio Especial DesenvolveMente',
    challengeIntro: 'Perguntas leves e acolhedoras preparadas especialmente para o seu ritmo!',
    quickCards: [
      {
        id: 'per_mem',
        title: 'Memória Visual',
        subtitle: 'Pares tranquilos para observar',
        bg: '#DFEEFF',
        iconBg: '#C4DFFB',
        iconColor: '#2B5B8C',
        action: { type: 'game', gameId: 'memoria' },
      },
      {
        id: 'per_emo',
        title: 'Jogo das Emoções',
        subtitle: 'Reconheça sentimentos com calma',
        bg: '#FCE4EC',
        iconBg: '#F7C9D9',
        iconColor: '#9E3E5D',
        action: { type: 'game', gameId: 'emocoes' },
      },
      {
        id: 'per_mus',
        title: 'Mundo Musical',
        subtitle: 'Sons suaves e relaxantes',
        bg: '#EAE2FC',
        iconBg: '#D8CAFA',
        iconColor: '#4E378A',
        action: { type: 'section', section: 'musica' },
      },
    ],
    challengesByAge: {
      '3_5': [
        {
          prompt: 'Quando algo parece difícil no jogo, o que ajuda a gente a continuar?',
          options: ['Respirar fundo com calma e tentar devagar', 'Jogar tudo longe', 'Ter pressa'],
          correctIndex: 0,
          feedback: 'Isso mesmo! Respirar devagar traz segurança e clareza.',
        },
        {
          prompt: 'Cada criança aprende de um jeito único e no seu próprio...',
          options: ['Ritmo', 'Barulho', 'Susto'],
          correctIndex: 0,
          feedback: 'Perfeito! No seu próprio ritmo tudo fica mais gostoso.',
        },
        {
          prompt: 'Qual símbolo mostra nossa conquista ao terminar uma etapa?',
          options: ['Uma estrelinha dourada', 'Um trovão', 'Uma placa de pare'],
          correctIndex: 0,
          feedback: 'Brilhou! Cada pequeno passo merece uma estrelinha.',
        },
      ],
      '6_8': [
        {
          prompt: 'Por que não usamos cronômetros apressados nos jogos do DesenvolveMente?',
          options: ['Para aprender com calma e sem estresse', 'Porque os relógios quebraram', 'Para dormir'],
          correctIndex: 0,
          feedback: 'Exato! Aprender tranquilo ajuda a memória e o bem-estar.',
        },
        {
          prompt: 'O que podemos fazer se um som estiver alto demais?',
          options: ['Abaixar o volume ou silenciar quando quiser', 'Tapar os olhos', 'Ficar desconfortável'],
          correctIndex: 0,
          feedback: 'Muito bem! Você escolhe sempre o conforto sensorial ideal.',
        },
        {
          prompt: 'Quando unimos diversão, respeito e acolhimento, conseguimos...',
          options: ['Descobrir todo o nosso potencial', 'Ficar cansados', 'Desistir rápido'],
          correctIndex: 0,
          feedback: 'Maravilha! Estamos juntos nessa jornada.',
        },
      ],
      '9_12': [
        {
          prompt: 'Por que ter um assunto de hiperfoco ajuda tanto no aprendizado?',
          options: ['Porque conecta atenção, curiosidade e motivação natural', 'Porque distrai de tudo', 'Porque não precisa pensar'],
          correctIndex: 0,
          feedback: 'Correto! Seus interesses são pontes incríveis para aprender.',
        },
        {
          prompt: 'O que fortalece a autonomia no dia a dia?',
          options: ['Dividir grandes desafios em pequenos passos possíveis', 'Fazer tudo correndo de uma vez', 'Nunca pedir apoio'],
          correctIndex: 0,
          feedback: 'Ótimo pensamento! Um passo de cada vez constrói confiança.',
        },
        {
          prompt: 'Celebrar o esforço e cada tentativa é importante porque...',
          options: ['Constrói autoestima saudável sem comparações', 'Só vale acertar de primeira', 'Substitui o descanso'],
          correctIndex: 0,
          feedback: 'Incrível! Sua evolução é única e muito valiosa.',
        },
      ],
    },
  },
};

export function getThemeVisualSpec(
  themes: HyperfocusThemeId[],
  customThemeName: string
): ThemeVisualSpec {
  const id = themes[0] || 'dinossauros';
  const base = THEME_VISUAL_SPECS[id] || THEME_VISUAL_SPECS.dinossauros;
  if (id === 'personalizado' && customThemeName.trim()) {
    return {
      ...base,
      subtitleLabel: `${customThemeName.trim()} ⭐`,
      heroTitle: `Sua jornada com ${customThemeName.trim()} começa agora!`,
    };
  }
  return base;
}

export const FOREST_BADGES = [
  { id: 'arvore', label: '🌳 Pinheiro' },
  { id: 'raposa', label: '🦊 Raposinha' },
  { id: 'coruja', label: '🦉 Corujinha' },
  { id: 'cogumelo', label: '🍄 Cogumelo' },
];
