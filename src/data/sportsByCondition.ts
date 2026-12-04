import { ChildProfile, ProfileConditionId } from '../types/app';
import { getActiveThemeMeta } from './themes';

export type SportModalityId =
  | 'natacao'
  | 'karate'
  | 'yoga'
  | 'danca'
  | 'ciclismo'
  | 'futebol'
  | 'basquete'
  | 'artes_marciais'
  | 'taekwondo'
  | 'volei'
  | 'caminhada'
  | 'basquete_adaptado'
  | 'atletismo_adaptado'
  | 'tenis'
  | 'atletismo'
  | 'taekwondo_adaptado';

export interface SportActivityCardData {
  id: SportModalityId;
  name: string;
  illustrationKey:
    | 'natacao'
    | 'karate'
    | 'taekwondo'
    | 'artes_marciais'
    | 'yoga'
    | 'danca'
    | 'ciclismo'
    | 'futebol'
    | 'basquete'
    | 'volei'
    | 'caminhada'
    | 'atletismo'
    | 'tenis';
  cardBg: string;
  accentColor: string;
  shortDescription: string;
  benefits: string[];
  baseAdaptations: string[];
}

export const CONDITION_LABELS_FOR_SPORTS: Record<ProfileConditionId, string> = {
  tea: 'TEA – Transtorno do Espectro Autista',
  tdah: 'TDAH – Transtorno do Déficit de Atenção e Hiperatividade',
  tod: 'TOD – Transtorno Opositivo Desafiador',
  tps: 'Alterações no processamento sensorial',
  sindrome_down: 'Síndrome de Down',
  toc: 'TOC – Transtorno Obsessivo-Compulsivo',
  tourette: 'Síndrome de Tourette',
  dislexia: 'Dislexia',
  dispraxia: 'Dispraxia / Transtorno do Desenvolvimento da Coordenação',
  borderline_desregulacao: 'Dificuldades de regulação emocional',
  investigacao: 'Em observação / Sem diagnóstico definido',
};

export const SPORTS_BY_CONDITION: Record<ProfileConditionId, SportModalityId[]> = {
  tea: ['natacao', 'karate', 'yoga', 'danca', 'ciclismo'],
  tdah: ['futebol', 'basquete', 'natacao', 'ciclismo', 'artes_marciais', 'danca'],
  tod: ['natacao', 'taekwondo', 'volei', 'ciclismo', 'danca'],
  tps: ['natacao', 'ciclismo', 'yoga', 'caminhada', 'danca'],
  sindrome_down: [
    'natacao',
    'ciclismo',
    'basquete_adaptado',
    'caminhada',
    'danca',
    'atletismo_adaptado',
  ],
  toc: ['yoga', 'natacao', 'danca', 'caminhada', 'ciclismo'],
  tourette: ['futebol', 'tenis', 'natacao', 'ciclismo', 'danca', 'basquete'],
  dislexia: ['natacao', 'futebol', 'danca', 'volei', 'ciclismo', 'atletismo'],
  dispraxia: ['natacao', 'ciclismo', 'taekwondo_adaptado', 'yoga', 'caminhada', 'danca'],
  borderline_desregulacao: ['natacao', 'volei', 'yoga', 'caminhada', 'danca', 'ciclismo'],
  investigacao: ['natacao', 'caminhada', 'yoga', 'danca', 'ciclismo'],
};

export const SPORT_CATALOG: Record<SportModalityId, SportActivityCardData> = {
  natacao: {
    id: 'natacao',
    name: 'Natação',
    illustrationKey: 'natacao',
    cardBg: '#DFEEFF',
    accentColor: '#2B5B8C',
    shortDescription:
      'Atividade aquática lúdica com movimentos rítmicos e sensação acolhedora da água ao redor do corpo.',
    benefits: [
      'A pressão suave e uniforme da água ajuda na organização sensorial e no relaxamento.',
      'Fortalece músculos, respiração e postura sem impacto nas articulações.',
      'Pode ser praticada no próprio ritmo, reduzindo sobrecarga de competição.',
    ],
    baseAdaptations: [
      'Visitar a piscina antes da primeira aula para conhecer o espaço, o cheiro e o professor.',
      'Usar óculos confortáveis e touca macia caso haja incômodo com água no rosto ou nos ouvidos.',
      'Preferir horários mais tranquilos, com menos eco e turmas pequenas.',
    ],
  },
  karate: {
    id: 'karate',
    name: 'Karatê',
    illustrationKey: 'karate',
    cardBg: '#FDE5DC',
    accentColor: '#B85741',
    shortDescription:
      'Prática estruturada de movimentos sequenciais, equilíbrio e respeito, com rotina clara do início ao fim.',
    benefits: [
      'Rotina previsível (cumprimento, aquecimento, movimentos, encerramento) traz segurança.',
      'Estimula foco, disciplina gentil, noção espacial e controle do próprio corpo.',
      'Ajuda a canalizar energia e fortalecer a autoconfiança passo a passo.',
    ],
    baseAdaptations: [
      'Apresentar as regras com cartões visuais ou demonstração prática em vez de longas falas.',
      'Verificar se o tecido do quimono é macio e confortável caso exista sensibilidade tátil.',
      'Combinar um cantinho calmo caso a criança precise fazer uma pausa rápida.',
    ],
  },
  taekwondo: {
    id: 'taekwondo',
    name: 'Taekwondo',
    illustrationKey: 'taekwondo',
    cardBg: '#FDE5DC',
    accentColor: '#B85741',
    shortDescription:
      'Arte marcial focada em equilíbrio, postura, combinados claros e respeito mútuo.',
    benefits: [
      'Trabalha limites claros e previsíveis sem disputas de poder.',
      'Desenvolve coordenação das pernas, equilíbrio e descarga saudável de energia.',
      'Fortalece o autocontrole emocional por meio de metas pessoais alcançáveis.',
    ],
    baseAdaptations: [
      'Evitar gritos ou comandos bruscos; combinar instruções curtas e respeitosas com o professor.',
      'Focar em sequências individuais e alvos de espuma antes de qualquer treino em dupla.',
    ],
  },
  taekwondo_adaptado: {
    id: 'taekwondo_adaptado',
    name: 'Taekwondo adaptado',
    illustrationKey: 'taekwondo',
    cardBg: '#FDE5DC',
    accentColor: '#B85741',
    shortDescription:
      'Versão lúdica e progressiva do taekwondo, respeitando o ritmo de coordenação motora de cada criança.',
    benefits: [
      'Melhora o planejamento motor, o equilíbrio bilateral e a firmeza corporal.',
      'Permite aprender movimentos novos divididos em etapas pequenas e visíveis.',
    ],
    baseAdaptations: [
      'Dividir cada chute ou postura em passos curtos, sem exigir velocidade ou perfeição imediata.',
      'Usar marcas coloridas no tatame para orientar onde colocar os pés com segurança.',
    ],
  },
  artes_marciais: {
    id: 'artes_marciais',
    name: 'Artes marciais',
    illustrationKey: 'artes_marciais',
    cardBg: '#FDE5DC',
    accentColor: '#B85741',
    shortDescription:
      'Modalidades como judô ou karatê infantil em ambiente acolhedor, com foco em autocontrole e concentração.',
    benefits: [
      'Canaliza impulsividade e agitação motora em movimentos organizados e seguros.',
      'Desenvolve atenção sustentada, espera de vez e consciência corporal.',
    ],
    baseAdaptations: [
      'Começar com treinos lúdicos curtos (20–30 min) e pausas combinadas para hidratação.',
      'Alinhar com o professor reforços positivos concretos pelo esforço e atenção.',
    ],
  },
  yoga: {
    id: 'yoga',
    name: 'Yoga',
    illustrationKey: 'yoga',
    cardBg: '#EAE2FC',
    accentColor: '#6A4FA3',
    shortDescription:
      'Posturas suaves inspiradas em bichos e natureza, combinadas com respiração calma e alongamento.',
    benefits: [
      'Acalma o sistema nervoso, reduz ansiedade e auxilia na autorregulação emocional.',
      'Melhora flexibilidade, postura, tônus muscular e equilíbrio corporal.',
      'Sem competição: cada corpo faz a postura até onde estiver confortável.',
    ],
    baseAdaptations: [
      'Associar posturas ao tema favorito da criança (como dinossauro, árvore, estrela ou gato).',
      'Praticar em colchonete macio, com iluminação suave e sem música estridente.',
    ],
  },
  danca: {
    id: 'danca',
    name: 'Dança',
    illustrationKey: 'danca',
    cardBg: '#FCE4EC',
    accentColor: '#B14D6C',
    shortDescription:
      'Expressão livre ou guiada com movimentos ritmados que conectam música, corpo e emoções.',
    benefits: [
      'Ajuda a expressar sentimentos pelo corpo sem depender apenas de palavras.',
      'Estimula ritmo, coordenação, memória sequencial e sociabilidade gentil.',
      'Libera energia acumulada de forma alegre e prazerosa.',
    ],
    baseAdaptations: [
      'Controlar o volume da música e evitar luzes piscantes no ambiente.',
      'Permitir que a criança dance livremente no início antes de propor coreografias curtas.',
    ],
  },
  ciclismo: {
    id: 'ciclismo',
    name: 'Ciclismo',
    illustrationKey: 'ciclismo',
    cardBg: '#FFF3CE',
    accentColor: '#946F18',
    shortDescription:
      'Pedalar ao ar livre em parque ou ciclovia calma, treinando equilíbrio, foco e autonomia.',
    benefits: [
      'Movimento repetitivo e rítmico que costuma acalmar a mente e reduzir inquietação.',
      'Fortalece pernas, coordenação bilateral e percepção espacial.',
      'Pode ser feito individualmente ou em família, sem barulho de ginásio.',
    ],
    baseAdaptations: [
      'Começar em pista plana e silenciosa, usando rodinhas ou bicicleta de equilíbrio quando necessário.',
      'Escolher capacete leve e confortável (verificando ajuste sem apertar ouvidos ou queixo).',
    ],
  },
  futebol: {
    id: 'futebol',
    name: 'Futebol',
    illustrationKey: 'futebol',
    cardBg: '#E0F3E5',
    accentColor: '#27633B',
    shortDescription:
      'Brincadeira com bola em campo ou quintal, explorando corrida, passes e trabalho em equipe.',
    benefits: [
      'Excelente para gastar energia intensa, treinar agilidade e leitura espacial.',
      'Quando mediado com calma, favorece troca de passes e vínculo com colegas.',
    ],
    baseAdaptations: [
      'Começar com turmas pequenas ou passes em dupla antes de jogos com muita gente.',
      'Evitar apitos estridentes e combinados confusos; priorizar diversão em vez de placar.',
    ],
  },
  basquete: {
    id: 'basquete',
    name: 'Basquete',
    illustrationKey: 'basquete',
    cardBg: '#FBE6D4',
    accentColor: '#C96D3B',
    shortDescription:
      'Atividade dinâmica com quique, arremessos ao alvo e coordenação entre mãos, olhos e movimento.',
    benefits: [
      'Estimula atenção visual, mira, tempo de reação e trabalho cooperativo.',
      'Ajuda a organizar energia e praticar espera de vez em rodízios curtos.',
    ],
    baseAdaptations: [
      'Usar bola mais leve ou macia e tabela mais baixa para gerar conquistas rápidas.',
      'Preferir quadras com menos eco sonoro caso haja sensibilidade ao barulho de bolas quicando.',
    ],
  },
  basquete_adaptado: {
    id: 'basquete_adaptado',
    name: 'Basquete adaptado',
    illustrationKey: 'basquete',
    cardBg: '#FBE6D4',
    accentColor: '#C96D3B',
    shortDescription:
      'Brincadeiras de arremesso e passes com cestas ajustadas e regras simples para inclusão plena.',
    benefits: [
      'Fortalece membros superiores, coordenação olho-mão e senso de equipe.',
      'Constrói confiança ao ajustar altura da cesta e peso da bola à criança.',
    ],
    baseAdaptations: [
      'Usar bolas leves e cestas na altura da criança, com foco em acertar alvos sem cobrança de tempo.',
      'Fazer pausas frequentes para água e descanso muscular.',
    ],
  },
  volei: {
    id: 'volei',
    name: 'Vôlei',
    illustrationKey: 'volei',
    cardBg: '#DFEEFF',
    accentColor: '#2B5B8C',
    shortDescription:
      'Passes leves por cima da rede ou com balão, desenvolvendo cooperação sem contato físico brusco.',
    benefits: [
      'Cada equipe fica em seu lado da quadra, oferecendo previsibilidade espacial sem esbarrões.',
      'Trabalha coordenação visual, cooperação em grupo e controle emocional.',
    ],
    baseAdaptations: [
      'Iniciar com balões de festa ou bolas de espuma bem leves para diminuir o impacto nos braços.',
      'Reduzir a altura da rede e permitir um quique no chão nas primeiras idades.',
    ],
  },
  caminhada: {
    id: 'caminhada',
    name: 'Caminhada',
    illustrationKey: 'caminhada',
    cardBg: '#E0F3E5',
    accentColor: '#27633B',
    shortDescription:
      'Passeios tranquilos em parques, praças ou trilhas leves em contato sereno com a natureza.',
    benefits: [
      'Acessível, sem regras complexas ou pressão social, ideal para desacelerar.',
      'Estimula resistência física, percepção da natureza e regulação emocional.',
    ],
    baseAdaptations: [
      'Transformar o passeio em "missão temática" ligada ao hiperfoco (procurar folhas, números ou bichos).',
      'Levar água, boné e escolher horários com sombra e menos movimento.',
    ],
  },
  atletismo: {
    id: 'atletismo',
    name: 'Atletismo',
    illustrationKey: 'atletismo',
    cardBg: '#FFF3CE',
    accentColor: '#946F18',
    shortDescription:
      'Corridas curtas, saltos em distância e arremessos leves onde o foco é superar o próprio passo.',
    benefits: [
      'Desenvolve coordenação global, ritmo respiratório e percepção corporal.',
      'Sem necessidade de leitura rápida de regras em equipe durante a prova.',
    ],
    baseAdaptations: [
      'Usar marcadores visuais coloridos para início, curvas e chegada.',
      'Valorizar o progresso pessoal ("hoje você foi ainda mais longe!") em vez de pódios.',
    ],
  },
  atletismo_adaptado: {
    id: 'atletismo_adaptado',
    name: 'Atletismo adaptado',
    illustrationKey: 'atletismo',
    cardBg: '#FFF3CE',
    accentColor: '#946F18',
    shortDescription:
      'Circuitos lúdicos de corrida leve, saltos baixos e lançamentos seguros pensados para o ritmo individual.',
    benefits: [
      'Ajuda no fortalecimento muscular, equilíbrio e confiança nos movimentos.',
      'Atividades curtas e variadas mantêm a motivação alta sem fadiga excessiva.',
    ],
    baseAdaptations: [
      'Usar obstáculos bem baixos e macios, respeitando pausas e ritmo respiratório.',
      'Avaliar previamente condições ortopédicas/cervicais com profissional de saúde quando indicado.',
    ],
  },
  tenis: {
    id: 'tenis',
    name: 'Tênis',
    illustrationKey: 'tenis',
    cardBg: '#E0F3E5',
    accentColor: '#27633B',
    shortDescription:
      'Jogo individual ou em dupla com raquete e bola leve, treinando foco visual e ritmo corporal.',
    benefits: [
      'Ambiente com poucas pessoas ao mesmo tempo, evitando excesso de barulho ou contato físico.',
      'Fortalece coordenação olho-mão, atenção sustentada e descarga saudável de tensão.',
    ],
    baseAdaptations: [
      'Usar raquetes infantis leves e bolas de espuma macias que quicam mais devagar.',
      'Permitir pausas rápidas entre sequências sem cobrança por acertos seguidos.',
    ],
  },
};

export function buildPersonalizedAdaptations(
  sport: SportActivityCardData,
  profile: ChildProfile
): string[] {
  const list = [...sport.baseAdaptations];
  const activeTheme = getActiveThemeMeta(profile.hyperfocusThemes, profile.customThemeName);

  // Age customization
  if (profile.age <= 5) {
    list.push(
      `Para ${profile.age} anos: sessões curtas e lúdicas (15–25 min), usando histórias de ${activeTheme.name.toLowerCase()}.`
    );
  } else if (profile.age <= 8) {
    list.push(
      `Para ${profile.age} anos: combinados visuais simples ("primeiro aquecemos, depois brincamos") sem pressa.`
    );
  } else {
    list.push(
      `Para ${profile.age} anos: incentive a criança a escolher metas pessoais tranquilas e acompanhar o próprio progresso.`
    );
  }

  // Sensory & motor customizations
  if (profile.sensitivities.includes('som')) {
    list.push(
      'Sensibilidade a sons: priorize professores de voz calma, locais sem eco ou apitos e considere protetor auricular confortável.'
    );
  }
  if (profile.sensitivities.includes('luz')) {
    list.push(
      'Sensibilidade à luz: prefira iluminação natural indireta ou ambientes sem holofotes intensos.'
    );
  }
  if (profile.sensitivities.includes('toque') || profile.sensitivities.includes('texturas')) {
    list.push(
      'Sensibilidade tátil/toque: escolha roupas sem etiquetas que incomodem e peça ao professor para avisar antes de qualquer ajuste físico.'
    );
  }
  if (profile.sensitivities.includes('rotina')) {
    list.push(
      'Sensibilidade a mudanças: antecipe o início e o término com aviso calmo de 5 minutos antes.'
    );
  }
  if (profile.sensitivities.includes('motor') || profile.sensitivities.includes('movimento')) {
    list.push(
      'Apoio motor: comece com movimentos mais lentos, pausas regulares e acompanhamento próximo até ganhar segurança.'
    );
  }

  return list;
}
