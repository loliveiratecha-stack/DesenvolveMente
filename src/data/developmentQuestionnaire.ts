import {
  ObservationAnswerValue,
  ObservationEntry,
  QuestionnaireAgeBracket,
} from '../types/app';

export interface QuestionnaireDomainMeta {
  id:
    | 'comunicacao'
    | 'atencao'
    | 'motor'
    | 'sensorial'
    | 'aprendizagem'
    | 'emocoes';
  title: string;
  subtitle: string;
  cardBg: string;
  accentColor: string;
}

export interface QuestionnaireItem {
  id: string;
  domainId: QuestionnaireDomainMeta['id'];
  question: string;
  ageContext: Record<QuestionnaireAgeBracket, string>;
  attentionProfiles: string[];
}

export const ANSWER_OPTIONS: Array<{ value: ObservationAnswerValue; label: string }> = [
  { value: 'nunca', label: 'Nunca' },
  { value: 'raramente', label: 'Raramente' },
  { value: 'as_vezes', label: 'Às vezes' },
  { value: 'frequentemente', label: 'Frequentemente' },
  { value: 'sempre', label: 'Sempre' },
  { value: 'nao_sei', label: 'Não sei responder' },
];

export const AGE_BRACKET_OPTIONS: Array<{
  id: QuestionnaireAgeBracket;
  label: string;
  defaultAge: number;
}> = [
  { id: '3_5', label: '3 a 5 anos', defaultAge: 4 },
  { id: '6_8', label: '6 a 8 anos', defaultAge: 7 },
  { id: '9_10', label: '9 a 10 anos', defaultAge: 9 },
  { id: '11_12', label: '11 a 12 anos', defaultAge: 11 },
];

export const SPECIALIST_OPTIONS = [
  'Psicólogo(a)',
  'Neuropediatra',
  'Terapeuta Ocupacional',
  'Fonoaudiólogo(a)',
  'Psicopedagogo(a)',
  'Nenhum acompanhamento no momento',
];

export const QUESTIONNAIRE_DOMAINS: QuestionnaireDomainMeta[] = [
  {
    id: 'comunicacao',
    title: 'Comunicação e interação social',
    subtitle: 'Como a criança conversa, troca olhares e brinca com outras pessoas.',
    cardBg: '#DFEEFF',
    accentColor: '#2B5B8C',
  },
  {
    id: 'atencao',
    title: 'Atenção e comportamento',
    subtitle: 'Foco em tarefas, inquietação corporal, espera de vez e impulsos.',
    cardBg: '#FFF3CE',
    accentColor: '#8E6A14',
  },
  {
    id: 'motor',
    title: 'Desenvolvimento motor e coordenação',
    subtitle: 'Corrida, saltos, traçado, encaixes e aprendizagem de novos movimentos.',
    cardBg: '#E0F3E5',
    accentColor: '#27633B',
  },
  {
    id: 'sensorial',
    title: 'Processamento sensorial',
    subtitle: 'Reação a sons, luzes, roupas, ambientes agitados ou busca por estímulos.',
    cardBg: '#EAE2FC',
    accentColor: '#4E378A',
  },
  {
    id: 'aprendizagem',
    title: 'Aprendizagem',
    subtitle: 'Relação com letras, leitura, escrita, compreensão e tarefas escolares.',
    cardBg: '#FBE6D4',
    accentColor: '#B85741',
  },
  {
    id: 'emocoes',
    title: 'Emoções e autorregulação',
    subtitle: 'Como lida com frustrações, mudanças na rotina e momentos de estresse.',
    cardBg: '#FCE4EC',
    accentColor: '#B14D6C',
  },
];

export const QUESTIONNAIRE_ITEMS: QuestionnaireItem[] = [
  // Comunicação e interação social
  {
    id: 'com_1',
    domainId: 'comunicacao',
    question: 'A criança costuma ter dificuldade para iniciar ou manter conversas?',
    ageContext: {
      '3_5': 'Ex.: responder perguntas simples, contar o que quer ou trocar turnos na fala.',
      '6_8': 'Ex.: continuar um diálogo além dos seus temas favoritos na escola ou em casa.',
      '9_10': 'Ex.: conversar com colegas e adultos em situações variadas do dia a dia.',
      '11_12': 'Ex.: participar de conversas em grupo percebendo quando entrar ou mudar de assunto.',
    },
    attentionProfiles: ['Transtorno do Espectro Autista (TEA)'],
  },
  {
    id: 'com_2',
    domainId: 'comunicacao',
    question: 'Apresenta dificuldade para compreender expressões faciais ou interações sociais?',
    ageContext: {
      '3_5': 'Ex.: perceber quando alguém está triste, bravo ou brincando pelo tom de voz ou rosto.',
      '6_8': 'Ex.: entender pistas sociais, ironias simples ou combinados implícitos nas brincadeiras.',
      '9_10': 'Ex.: interpretar expressões sutis, brincadeiras de duplo sentido ou limites dos colegas.',
      '11_12': 'Ex.: perceber sinais sociais em grupos de pré-adolescentes sem explicação direta.',
    },
    attentionProfiles: ['Transtorno do Espectro Autista (TEA)'],
  },
  {
    id: 'com_3',
    domainId: 'comunicacao',
    question: 'Prefere brincar sozinha ou apresenta dificuldade para interagir com outras crianças?',
    ageContext: {
      '3_5': 'Ex.: brincar ao lado dos colegas sem compartilhar brinquedos ou brincadeiras de faz de conta.',
      '6_8': 'Ex.: evitar jogos em grupo ou ter dificuldade em combinar regras com amigos.',
      '9_10': 'Ex.: preferir atividades solitárias no recreio ou sentir cansaço em grupos.',
      '11_12': 'Ex.: ter dificuldade para criar ou manter amizades com colegas da mesma idade.',
    },
    attentionProfiles: ['Transtorno do Espectro Autista (TEA)'],
  },

  // Atenção e comportamento
  {
    id: 'ate_1',
    domainId: 'atencao',
    question: 'Tem dificuldade para manter a atenção em atividades?',
    ageContext: {
      '3_5': 'Ex.: trocar muito rápido de brinquedo ou perder o foco durante histórias curtas.',
      '6_8': 'Ex.: distrair-se com facilidade em tarefas escolares ou orientações sequenciais.',
      '9_10': 'Ex.: esquecer etapas de deveres e precisar de lembretes constantes para concluir.',
      '11_12': 'Ex.: dificuldade para sustentar leitura, organização de estudos ou instruções longas.',
    },
    attentionProfiles: ['Transtorno do Déficit de Atenção e Hiperatividade (TDAH)'],
  },
  {
    id: 'ate_2',
    domainId: 'atencao',
    question: 'Demonstra inquietação frequente?',
    ageContext: {
      '3_5': 'Ex.: correr sem parar, subir em móveis ou ter dificuldade para sentar à mesa brevemente.',
      '6_8': 'Ex.: mexer mãos e pés o tempo todo, levantar da cadeira ou falar sem pausa.',
      '9_10': 'Ex.: sensação constante de agitação interna ou dificuldade em momentos de espera.',
      '11_12': 'Ex.: inquietação física ou mental mesmo em atividades calmas que escolheu fazer.',
    },
    attentionProfiles: [
      'Transtorno do Déficit de Atenção e Hiperatividade (TDAH)',
      'Síndrome de Tourette',
    ],
  },
  {
    id: 'ate_3',
    domainId: 'atencao',
    question: 'Tem dificuldade para esperar sua vez?',
    ageContext: {
      '3_5': 'Ex.: querer pegar brinquedos ou falar na frente antes que o amigo termine.',
      '6_8': 'Ex.: interromper jogos de tabuleiro, filas ou conversas com frequência.',
      '9_10': 'Ex.: responder antes de ouvir toda a pergunta ou ter pressa em atividades em grupo.',
      '11_12': 'Ex.: impaciência intensa ao aguardar respostas, turnos ou combinados.',
    },
    attentionProfiles: [
      'Transtorno do Déficit de Atenção e Hiperatividade (TDAH)',
      'Transtorno Opositivo Desafiador (TOD)',
    ],
  },
  {
    id: 'ate_4',
    domainId: 'atencao',
    question: 'Age impulsivamente em determinadas situações?',
    ageContext: {
      '3_5': 'Ex.: sair correndo sem olhar ou reagir no impulso quando quer algo na hora.',
      '6_8': 'Ex.: fazer ou falar coisas sem pensar nas consequências na escola ou em casa.',
      '9_10': 'Ex.: responder no impulso diante de conflitos, regras ou contrariedades.',
      '11_12': 'Ex.: tomar decisões rápidas em momentos de emoção forte e se arrepender depois.',
    },
    attentionProfiles: [
      'Transtorno do Déficit de Atenção e Hiperatividade (TDAH)',
      'Transtorno Opositivo Desafiador (TOD)',
      'Dificuldades de regulação emocional',
    ],
  },

  // Desenvolvimento motor e coordenação
  {
    id: 'mot_1',
    domainId: 'motor',
    question: 'Apresenta dificuldade para realizar movimentos que exigem coordenação?',
    ageContext: {
      '3_5': 'Ex.: encaixar peças grandes, subir degraus alternando os pés ou pegar uma bola.',
      '6_8': 'Ex.: abotoar roupas, usar tesoura infantil ou coordenar braços e pernas juntos.',
      '9_10': 'Ex.: amarrar cadarços, organizar materiais sem derrubar ou usar talheres com firmeza.',
      '11_12': 'Ex.: atividades esportivas ou manuais que exigem precisão e ritmo simultâneo.',
    },
    attentionProfiles: ['Dispraxia / Transtorno do Desenvolvimento da Coordenação'],
  },
  {
    id: 'mot_2',
    domainId: 'motor',
    question: 'Tem dificuldade para correr, pular, desenhar ou manipular objetos?',
    ageContext: {
      '3_5': 'Ex.: tropeçar com facilidade, evitar lápis ou cansar rápido ao brincar no parque.',
      '6_8': 'Ex.: pular com os dois pés juntos, colorir dentro de formas simples ou equilibrar-se.',
      '9_10': 'Ex.: manter fluidez no traçado da escrita, recortar ou participar de jogos com bola.',
      '11_12': 'Ex.: sensação de desajeitamento corporal ou fadiga nas mãos ao escrever bastante.',
    },
    attentionProfiles: ['Dispraxia / Transtorno do Desenvolvimento da Coordenação'],
  },
  {
    id: 'mot_3',
    domainId: 'motor',
    question: 'Demonstra dificuldade para aprender movimentos novos?',
    ageContext: {
      '3_5': 'Ex.: imitar gestos simples de músicas infantis ou pedalar velocípede.',
      '6_8': 'Ex.: aprender passos de dança, natação ou andar de bicicleta mesmo após treino.',
      '9_10': 'Ex.: automatizar sequências motoras em esportes ou instrumentos musicais.',
      '11_12': 'Ex.: precisar de muito mais repetições e apoio visual para aprender rotinas físicas novas.',
    },
    attentionProfiles: ['Dispraxia / Transtorno do Desenvolvimento da Coordenação'],
  },

  // Processamento sensorial
  {
    id: 'sen_1',
    domainId: 'sensorial',
    question:
      'Demonstra incômodo intenso com sons, luzes, cheiros, texturas ou determinadas roupas?',
    ageContext: {
      '3_5': 'Ex.: tapar ouvidos com liquidificador/secador, recusar etiquetas ou certas comidas pela textura.',
      '6_8': 'Ex.: incomodar-se muito com sinos da escola, luzes fortes ou costuras de meias.',
      '9_10': 'Ex.: fadiga ou irritação em locais claros/barulhentos e seletividade com tecidos.',
      '11_12': 'Ex.: necessidade constante de fones, luz baixa ou roupas bem específicas para ficar bem.',
    },
    attentionProfiles: [
      'Necessidades relacionadas ao processamento sensorial',
      'Transtorno do Espectro Autista (TEA)',
    ],
  },
  {
    id: 'sen_2',
    domainId: 'sensorial',
    question: 'Evita ambientes muito movimentados?',
    ageContext: {
      '3_5': 'Ex.: chorar ou pedir colo para sair de festinhas, mercados ou parquinhos cheios.',
      '6_8': 'Ex.: sobrecarregar-se em recreios barulhentos, shoppings ou encontros familiares grandes.',
      '9_10': 'Ex.: preferir ficar em cantos quietos e recusar eventos com muita gente falando.',
      '11_12': 'Ex.: cansaço intenso após aulas ou passeios em lugares movimentados.',
    },
    attentionProfiles: [
      'Necessidades relacionadas ao processamento sensorial',
      'Transtorno do Espectro Autista (TEA)',
    ],
  },
  {
    id: 'sen_3',
    domainId: 'sensorial',
    question: 'Procura determinados estímulos sensoriais com frequência?',
    ageContext: {
      '3_5': 'Ex.: girar muito, cheirar objetos, pular no sofá sem parar ou apertar texturas.',
      '6_8': 'Ex.: buscar abraços bem fortes, morder golas/lápis ou olhar luzes e objetos girando.',
      '9_10': 'Ex.: precisar tocar superfícies, balançar o corpo ou buscar pressão firme para se organizar.',
      '11_12': 'Ex.: movimentos repetitivos sutis, busca tátil em objetos ou estímulos sonoros específicos.',
    },
    attentionProfiles: [
      'Necessidades relacionadas ao processamento sensorial',
      'Transtorno do Espectro Autista (TEA)',
      'Transtorno Obsessivo-Compulsivo (TOC)',
      'Síndrome de Tourette',
    ],
  },

  // Aprendizagem
  {
    id: 'apr_1',
    domainId: 'aprendizagem',
    question: 'Apresenta dificuldades persistentes na leitura ou na escrita?',
    ageContext: {
      '3_5': 'Ex.: desinteresse ou dificuldade em reconhecer o próprio nome e rimas simples.',
      '6_8': 'Ex.: trocar letras parecidas (b/d, p/q), ler bem devagar ou cansar ao copiar palavras.',
      '9_10': 'Ex.: leitura hesitante, erros frequentes na escrita ou esforço muito alto para ler em voz alta.',
      '11_12': 'Ex.: lentidão na leitura de textos longos ou dificuldade contínua na ortografia.',
    },
    attentionProfiles: ['Dislexia'],
  },
  {
    id: 'apr_2',
    domainId: 'aprendizagem',
    question: 'Tem dificuldade para reconhecer letras, organizar palavras ou compreender textos?',
    ageContext: {
      '3_5': 'Ex.: dificuldade para lembrar sons iniciais das palavras ou associar figuras a nomes.',
      '6_8': 'Ex.: juntar sílabas para formar palavras ou lembrar o que acabou de ler em frases curtas.',
      '9_10': 'Ex.: organizar ideias por escrito ou interpretar enunciados de tarefas sozinha.',
      '11_12': 'Ex.: compreender textos extensos e resumir conteúdos escolares sem apoio visual/oral.',
    },
    attentionProfiles: ['Dislexia'],
  },
  {
    id: 'apr_3',
    domainId: 'aprendizagem',
    question: 'Demonstra dificuldades com atividades escolares específicas?',
    ageContext: {
      '3_5': 'Ex.: sequências simples, contagem inicial ou pareamento de formas e cores.',
      '6_8': 'Ex.: leitura, ditados, cópia da lousa ou problemas matemáticos escritos.',
      '9_10': 'Ex.: redações, interpretação de texto, tabuada ou organização do caderno.',
      '11_12': 'Ex.: provas escritas com tempo limitado, organização de matérias e interpretação complexa.',
    },
    attentionProfiles: ['Dislexia', 'Transtorno do Déficit de Atenção e Hiperatividade (TDAH)'],
  },

  // Emoções e autorregulação
  {
    id: 'emo_1',
    domainId: 'emocoes',
    question: 'Apresenta dificuldade para lidar com frustrações?',
    ageContext: {
      '3_5': 'Ex.: jogar peças ou chorar intensamente quando um brinquedo cai ou algo não dá certo.',
      '6_8': 'Ex.: desistir na hora ou ficar muito chateada ao errar uma tarefa ou perder um jogo.',
      '9_10': 'Ex.: autocrítica severa ou explosão emocional diante de erros pequenos.',
      '11_12': 'Ex.: desânimo profundo ou irritação intensa quando algo sai diferente do esperado.',
    },
    attentionProfiles: [
      'Dificuldades de regulação emocional',
      'Transtorno Opositivo Desafiador (TOD)',
    ],
  },
  {
    id: 'emo_2',
    domainId: 'emocoes',
    question: 'Tem crises emocionais frequentes ou intensas?',
    ageContext: {
      '3_5': 'Ex.: episódios intensos de choro, gritos ou oposição difíceis de consolar.',
      '6_8': 'Ex.: crises desproporcionais ao motivo aparente, com choro longo ou irritabilidade forte.',
      '9_10': 'Ex.: explosões de raiva, tristeza intensa ou discussão intensa diante de limites.',
      '11_12': 'Ex.: oscilações emocionais muito intensas seguidas de exaustão ou tristeza.',
    },
    attentionProfiles: [
      'Dificuldades de regulação emocional',
      'Transtorno Opositivo Desafiador (TOD)',
    ],
  },
  {
    id: 'emo_3',
    domainId: 'emocoes',
    question: 'Demonstra dificuldade para lidar com mudanças na rotina?',
    ageContext: {
      '3_5': 'Ex.: ficar muito aflita se mudar o caminho, o horário do banho ou um combinado.',
      '6_8': 'Ex.: resistir bastante a imprevistos ou precisar repetir certos rituais para ficar tranquila.',
      '9_10': 'Ex.: ansiedade forte diante de alterações de planos, regras ou passeios inesperados.',
      '11_12': 'Ex.: desconforto intenso ou necessidade de controle rígido quando a programação muda.',
    },
    attentionProfiles: [
      'Transtorno do Espectro Autista (TEA)',
      'Transtorno Obsessivo-Compulsivo (TOC)',
      'Dificuldades de regulação emocional',
    ],
  },
  {
    id: 'emo_4',
    domainId: 'emocoes',
    question: 'Precisa de ajuda para se acalmar depois de situações estressantes?',
    ageContext: {
      '3_5': 'Ex.: demorar bastante para voltar ao equilíbrio mesmo com colo e ambiente quieto.',
      '6_8': 'Ex.: precisar da mediação de um adulto para respirar, nomear o sentimento e relaxar.',
      '9_10': 'Ex.: dificuldade para usar estratégias de calma sozinha quando fica nervosa ou ansiosa.',
      '11_12': 'Ex.: permanecer muito tempo agitada ou chateada após conflitos e cobranças.',
    },
    attentionProfiles: [
      'Dificuldades de regulação emocional',
      'Transtorno Obsessivo-Compulsivo (TOC)',
    ],
  },
];

export const ALL_TEN_ATTENTION_PROFILES = [
  'Transtorno do Espectro Autista (TEA)',
  'Transtorno do Déficit de Atenção e Hiperatividade (TDAH)',
  'Transtorno Opositivo Desafiador (TOD)',
  'Necessidades relacionadas ao processamento sensorial',
  'Síndrome de Down',
  'Transtorno Obsessivo-Compulsivo (TOC)',
  'Síndrome de Tourette',
  'Dislexia',
  'Dispraxia / Transtorno do Desenvolvimento da Coordenação',
  'Dificuldades de regulação emocional',
];

export interface DomainObservationSummary {
  domain: QuestionnaireDomainMeta;
  frequentOrAlwaysCount: number;
  sometimesCount: number;
  rarelyOrNeverCount: number;
  unknownCount: number;
  attentionItems: Array<{
    question: string;
    answerLabel: string;
  }>;
  familyNote?: string;
}

export interface ObservationSummaryResult {
  topDomains: DomainObservationSummary[];
  allDomains: DomainObservationSummary[];
  suggestedAppResources: Array<{
    title: string;
    reason: string;
    targetSection: 'jogos' | 'musica' | 'esportes' | 'guia';
  }>;
  summaryMessage: string;
}

const ANSWER_LABEL_MAP: Record<ObservationAnswerValue, string> = {
  nunca: 'Nunca',
  raramente: 'Raramente',
  as_vezes: 'Às vezes',
  frequentemente: 'Frequentemente',
  sempre: 'Sempre',
  nao_sei: 'Não sei responder',
};

export function analyzeObservationEntry(entry: ObservationEntry): ObservationSummaryResult {
  const allDomains: DomainObservationSummary[] = QUESTIONNAIRE_DOMAINS.map((domain) => {
    const items = QUESTIONNAIRE_ITEMS.filter((q) => q.domainId === domain.id);
    let frequentOrAlwaysCount = 0;
    let sometimesCount = 0;
    let rarelyOrNeverCount = 0;
    let unknownCount = 0;
    const attentionItems: Array<{ question: string; answerLabel: string }> = [];

    items.forEach((item) => {
      const ans = entry.answers[item.id] || 'nao_sei';
      if (ans === 'frequentemente' || ans === 'sempre') {
        frequentOrAlwaysCount += 1;
        attentionItems.push({ question: item.question, answerLabel: ANSWER_LABEL_MAP[ans] });
      } else if (ans === 'as_vezes') {
        sometimesCount += 1;
        attentionItems.push({ question: item.question, answerLabel: ANSWER_LABEL_MAP[ans] });
      } else if (ans === 'raramente' || ans === 'nunca') {
        rarelyOrNeverCount += 1;
      } else {
        unknownCount += 1;
      }
    });

    return {
      domain,
      frequentOrAlwaysCount,
      sometimesCount,
      rarelyOrNeverCount,
      unknownCount,
      attentionItems,
      familyNote: entry.domainNotes[domain.id]?.trim() || undefined,
    };
  });

  const ranked = [...allDomains]
    .filter((d) => d.frequentOrAlwaysCount > 0 || d.sometimesCount > 0)
    .sort((a, b) => {
      if (b.frequentOrAlwaysCount !== a.frequentOrAlwaysCount) {
        return b.frequentOrAlwaysCount - a.frequentOrAlwaysCount;
      }
      return b.sometimesCount - a.sometimesCount;
    });

  const topDomains = ranked.slice(0, 3);
  const topNames = topDomains.map((d) => d.domain.title.toLowerCase());

  const summaryMessage =
    topNames.length > 0
      ? `Suas respostas indicam algumas características que merecem ser observadas com mais atenção, principalmente nas áreas de ${topNames.join(', ')}. Isso não significa que seu filho tenha um diagnóstico específico. Uma avaliação realizada por profissionais qualificados poderá ajudar a compreender melhor suas necessidades.`
      : 'Suas respostas não apontaram dificuldades frequentes nas áreas observadas neste momento. Continuar acompanhando o ritmo da criança com acolhimento e diálogo com profissionais de confiança é sempre um ótimo caminho.';

  const suggestedAppResources: ObservationSummaryResult['suggestedAppResources'] = [];
  const topIds = new Set(topDomains.map((d) => d.domain.id));

  if (topIds.has('comunicacao') || topIds.has('emocoes')) {
    suggestedAppResources.push({
      title: 'Jogo das Emoções e Histórias com Figuras',
      reason: 'Apoia reconhecimento de expressões, conversa e estratégias de calma.',
      targetSection: 'jogos',
    });
  }
  if (topIds.has('atencao') || topIds.has('aprendizagem')) {
    suggestedAppResources.push({
      title: 'Memória Visual e Sequência de Padrões',
      reason: 'Fortalece atenção sustentada, letras e organização sem cronômetros.',
      targetSection: 'jogos',
    });
  }
  if (topIds.has('sensorial') || topIds.has('emocoes')) {
    suggestedAppResources.push({
      title: 'Mundo Musical e Exploração Tátil',
      reason: 'Oferece sons relaxantes e pausas gentis para regulação sensorial.',
      targetSection: 'musica',
    });
  }
  if (topIds.has('motor')) {
    suggestedAppResources.push({
      title: 'Esportes e Atividades Físicas',
      reason: 'Sugestões motoras acolhedoras e circuito leve adaptado em casa.',
      targetSection: 'esportes',
    });
  }
  suggestedAppResources.push({
    title: 'Guia da Família',
    reason: 'Orientações práticas por idade sobre rotina, comunicação e acolhimento.',
    targetSection: 'guia',
  });

  return {
    topDomains,
    allDomains,
    suggestedAppResources,
    summaryMessage,
  };
}
