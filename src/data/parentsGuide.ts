import { ChildProfile, ParentGoalId, ProfileConditionId, SensorySensitivityId } from '../types/app';

export interface SportRecommendation {
  id: string;
  title: string;
  examples: string;
  whyItWorks: string;
  bestForConditions: ProfileConditionId[];
  bestForGoals: ParentGoalId[];
  sensoryNotes: string;
  howToStart: string;
  cardBg: string;
  accentColor: string;
}

export const SPORT_RECOMMENDATIONS: SportRecommendation[] = [
  {
    id: 'natacao',
    title: 'Natação e Atividades Aquáticas',
    examples: 'Natação lúdica, adaptação ao meio líquido, hidroginástica infantil',
    whyItWorks:
      'A água oferece pressão uniforme sobre o corpo (estímulo proprioceptivo calmante), reduz o impacto nas articulações, melhora a respiração e fortalece o tônus muscular de forma global e segura.',
    bestForConditions: ['tea', 'tps', 'sindrome_down', 'dispraxia', 'tdah', 'tourette'],
    bestForGoals: ['autorregulacao', 'motor', 'esportes'],
    sensoryNotes:
      'Ótima para regulação sensorial; se houver sensibilidade ao eco da piscina ou água no rosto, comece em horários silenciosos e com óculos confortáveis.',
    howToStart:
      'Visite a piscina antes da primeira aula para a criança conhecer o cheiro, o som e o professor sem obrigação de entrar na água no primeiro dia.',
    cardBg: '#DFEEFF',
    accentColor: '#2F6E9C',
  },
  {
    id: 'artes_marciais',
    title: 'Artes Marciais Acolhedoras',
    examples: 'Judô, Karatê, Jiu-Jitsu infantil',
    whyItWorks:
      'Oferecem rotina previsível (saudação, aquecimento, técnica, encerramento), regras claras, respeito ao espaço do outro, consciência corporal e canalização positiva de energia, oposição e impulsividade.',
    bestForConditions: ['tdah', 'tod', 'tea', 'toc', 'dispraxia', 'investigacao'],
    bestForGoals: ['foco', 'autorregulacao', 'motor', 'esportes'],
    sensoryNotes:
      'O contato com o tatame ajuda na noção espacial. Verifique se o tecido do quimono é macio caso a criança tenha sensibilidade tátil.',
    howToStart:
      'Converse com o mestre sobre o perfil da criança e combine pausas curtas ou um cantinho tranquilo caso ela precise se reorganizar.',
    cardBg: '#FDE5DC',
    accentColor: '#C96D3B',
  },
  {
    id: 'equilibrio_corpo',
    title: 'Equilíbrio, Expressão e Corpo',
    examples: 'Pilates infantil, Ioga lúdica, Dança, Ginástica',
    whyItWorks:
      'Trabalham a psicomotricidade, o planejamento motor, o alongamento e a conexão entre respiração e movimento, ajudando a diminuir a ansiedade, tiques de tensão e melhorar a postura e o tônus muscular.',
    bestForConditions: ['sindrome_down', 'dispraxia', 'tps', 'tea', 'toc', 'tourette', 'borderline_desregulacao'],
    bestForGoals: ['autorregulacao', 'motor', 'foco'],
    sensoryNotes:
      'Ambientes com música baixa ou sem luzes fortes funcionam muito bem. Pés descalços no colchonete dão segurança sensorial.',
    howToStart:
      'Em casa, comece com 5 minutinhos imitando posturas de bichos ou plantas (postura da árvore, do gato) sem exigir perfeição.',
    cardBg: '#EAE2FC',
    accentColor: '#6A4FA3',
  },
  {
    id: 'equoterapia',
    title: 'Equoterapia',
    examples: 'Atividades terapêuticas e esportivas com cavalos',
    whyItWorks:
      'O movimento tridimensional do passo do cavalo estimula o equilíbrio, a postura e a integração sensorial de maneira natural, além de criar vínculo afetivo calmo que favorece a atenção sustentada e a comunicação.',
    bestForConditions: ['tea', 'sindrome_down', 'dispraxia', 'tps', 'borderline_desregulacao'],
    bestForGoals: ['motor', 'comunicacao', 'autorregulacao'],
    sensoryNotes:
      'Realizada ao ar livre e com equipe multidisciplinar. O contato com o animal costuma acalmar crianças que se sobrecarregam em ginásios fechados.',
    howToStart:
      'Procure centros credenciados próximos e comece permitindo que a criança apenas observe e acaricie o cavalo antes de montar.',
    cardBg: '#E0F3E5',
    accentColor: '#37784C',
  },
  {
    id: 'individuais_foco',
    title: 'Esportes Individuais de Foco e Ritmo',
    examples: 'Atletismo, Ciclismo, Xadrez, Surfe, Skate',
    whyItWorks:
      'Permitem que a criança avance no próprio ritmo, sem a imprevisibilidade ou o barulho de muitos colegas ao mesmo tempo. Excelente para gastar energia intensa, treinar foco, leitura espacial ou raciocínio estratégico.',
    bestForConditions: ['tdah', 'tea', 'dislexia', 'toc', 'tourette', 'tod', 'investigacao'],
    bestForGoals: ['foco', 'esportes', 'autorregulacao'],
    sensoryNotes:
      'Ideais para quem se estressa com jogos caóticos ou competição direta. No ciclismo ou skate, use equipamentos de proteção confortáveis.',
    howToStart:
      'Escolha uma prática ligada ao interesse da criança (ex.: correr ao ar livre na natureza ou aprender peças do xadrez como personagens).',
    cardBg: '#FFF3CE',
    accentColor: '#946F18',
  },
  {
    id: 'coletivos_estruturados',
    title: 'Esportes Coletivos Estruturados',
    examples: 'Basquete, Futebol, Vôlei em turmas pequenas e mediadas',
    whyItWorks:
      'Quando bem mediados e com regras visuais simples, fortalecem a troca de turnos, o olhar para os colegas, a comunicação funcional e o sentimento de pertencer a um grupo.',
    bestForConditions: ['tdah', 'sindrome_down', 'dislexia', 'tod', 'investigacao', 'tea'],
    bestForGoals: ['comunicacao', 'esportes', 'motor'],
    sensoryNotes:
      'Prefira turmas pequenas, quadras com menor reverberação sonora e professores que valorizem cooperação acima de placar.',
    howToStart:
      'Comece com brincadeiras de passar a bola em dupla no quintal ou parque antes de entrar em escolinhas com muitos alunos.',
    cardBg: '#FCE4EC',
    accentColor: '#B14D6C',
  },
];

export interface BenefitItem {
  id: string;
  category: string;
  title: string;
  description: string;
  toneBg: string;
}

export const ACTIVITY_BENEFITS: BenefitItem[] = [
  {
    id: 'regulacao',
    category: 'Comportamento e Calma',
    title: 'Redução de estereotipias, agitação e agressividade',
    description:
      'O movimento regular ajuda o sistema nervoso a organizar estímulos, diminuindo episódios de hiperatividade, irritabilidade, tiques de tensão e comportamentos repetitivos ligados ao estresse.',
    toneBg: '#E0F3E5',
  },
  {
    id: 'tonus',
    category: 'Corpo e Saúde Física',
    title: 'Fortalecimento muscular e apoio à hipotonia',
    description:
      'Em crianças com TEA, Síndrome de Down ou Dispraxia que apresentam tônus muscular mais baixo, atividades contínuas dão firmeza às articulações, melhoram a postura e previnem doenças metabólicas ou cardíacas.',
    toneBg: '#DFEEFF',
  },
  {
    id: 'coordenacao',
    category: 'Psicomotricidade',
    title: 'Coordenação motora e consciência corporal',
    description:
      'Saltar, nadar, pedalar ou equilibrar ensina o cérebro onde cada parte do corpo está no espaço, trazendo segurança para ações simples do dia a dia.',
    toneBg: '#FDE5DC',
  },
  {
    id: 'foco',
    category: 'Cognição',
    title: 'Atenção sustentada, memória e planejamento',
    description:
      'Seguir uma sequência de passos no esporte ou num circuito ativa áreas ligadas às funções executivas, refletindo positivamente na escola e nas tarefas diárias.',
    toneBg: '#EAE2FC',
  },
  {
    id: 'social',
    category: 'Vínculos',
    title: 'Habilidades sociais, comunicação e autonomia',
    description:
      'Compartilhar materiais, esperar a vez e cumprir combinados simples fortalecem a linguagem e a independência em ambientes reais.',
    toneBg: '#FCE4EC',
  },
  {
    id: 'autoestima',
    category: 'Bem-estar Emocional',
    title: 'Humor estável e autoestima genuína',
    description:
      'Perceber o próprio progresso — sem comparação com outras crianças — libera endorfinas que melhoram o sono, o humor e a confiança para novos desafios.',
    toneBg: '#FFF3CE',
  },
];

export interface PracticalTip {
  id: string;
  title: string;
  summary: string;
  steps: string[];
  relevantSensitivities: SensorySensitivityId[];
}

export const PRACTICAL_TIPS: PracticalTip[] = [
  {
    id: 'transicoes',
    title: 'Transições sem susto nem briga',
    summary: 'Avisar antes de encerrar uma atividade reduz a ansiedade diante do inesperado.',
    steps: [
      'Dê avisos calmos e previsíveis: "Faltam 2 rodadas e depois vamos lanchar".',
      'Use apoio visual (mostrar no relógio ou contar nos dedos) em vez de apenas falar rápido.',
      'Tenha um pequeno ritual de fechamento, como guardar juntos ou dar um aperto de mão suave.',
    ],
    relevantSensitivities: ['som', 'rotina', 'movimento'],
  },
  {
    id: 'crises',
    title: 'Acolher sobrecargas e crises sensoriais',
    summary: 'Na hora da crise, o cérebro não consegue negociar — primeiro vem a segurança.',
    steps: [
      'Reduza imediatamente barulhos, luzes fortes e excesso de pessoas falando ao mesmo tempo.',
      'Fale pouco, em tom baixo e calmo: "Estou aqui com você, você está seguro".',
      'Ofereça um recurso regulador conhecido (abafador, água fresca, objeto macio ou cantinho quieto) e só converse sobre o ocorrido depois que o corpo acalmar.',
    ],
    relevantSensitivities: ['som', 'luz', 'texturas', 'toque', 'emocional'],
  },
  {
    id: 'frustracao',
    title: 'Lidar com a frustração nos jogos e esportes',
    summary: 'Errar faz parte do aprendizado, mas precisa ser apresentado em doses pequenas.',
    steps: [
      'Comece com desafios que a criança consiga vencer com tranquilidade para construir confiança.',
      'Nomeie o sentimento sem julgar: "Ficou difícil encaixar essa peça e deu vontade de desistir, né?".',
      'Celebre o esforço e a tentativa ("Você tentou de outro jeito!") em vez de elogiar apenas o acerto perfeito.',
    ],
    relevantSensitivities: ['emocional', 'motor', 'leitura'],
  },
  {
    id: 'incentivo_esporte',
    title: 'Como incentivar a prática esportiva sem pressão',
    summary: 'O objetivo não é formar atletas de competição, e sim um corpo feliz e ativo.',
    steps: [
      'Conecte o esporte ao hiperfoco: se gosta de dinossauros, façam uma "caminhada dos dinos" no parque.',
      'Respeite o ritmo de adaptação: assistir à aula do banco por 2 dias já é um passo válido.',
      'Combine com o professor instruções curtas, visuais e elogios concretos.',
    ],
    relevantSensitivities: ['som', 'luz', 'texturas', 'movimento', 'motor'],
  },
];

export function scoreSportForProfile(sport: SportRecommendation, profile: ChildProfile): {
  isHighlighted: boolean;
  reason: string;
} {
  const condMatch = sport.bestForConditions.filter((c) => profile.conditions.includes(c));
  const goalMatch = sport.bestForGoals.filter((g) => profile.goals.includes(g));
  const isHighlighted = condMatch.length > 0 || goalMatch.length > 0;

  if (condMatch.length > 0 && goalMatch.length > 0) {
    return {
      isHighlighted: true,
      reason: `Muito indicado para o perfil e os objetivos de ${profile.name}`,
    };
  }
  if (condMatch.length > 0 || goalMatch.length > 0) {
    return {
      isHighlighted: true,
      reason: `Boa sintonia com o momento de ${profile.name}`,
    };
  }
  return {
    isHighlighted: false,
    reason: 'Opção complementar para experimentar com calma',
  };
}
