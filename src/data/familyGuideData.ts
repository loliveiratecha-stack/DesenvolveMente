import { FrustrationTolerance, ProfileConditionId, SensorySensitivityId } from '../types/app';

export interface ConditionGuideInfo {
  id: ProfileConditionId;
  name: string;
  shortLabel: string;
  cardBg: string;
  accentHex: string;
  whatIsIt: string;
  dailyImpact: string;
  clinicalNote?: string;
  agePanorama: {
    '3_5': string;
    '6_8': string;
    '9_12': string;
  };
  communicationTip: string;
  routineTip: string;
  crisisTip: string;
  autonomyTip: string;
}

export const CONDITION_GUIDES: Record<ProfileConditionId, ConditionGuideInfo> = {
  tea: {
    id: 'tea',
    name: 'TEA (Transtorno do Espectro Autista)',
    shortLabel: 'TEA / Autismo',
    cardBg: '#DFEEFF',
    accentHex: '#2F6E9C',
    whatIsIt:
      'Uma forma diferente de o cérebro perceber estímulos sensoriais, se comunicar e organizar interações sociais. Cada criança no espectro é única, com pontos fortes marcantes como atenção a detalhes e interesses profundos (hiperfocos).',
    dailyImpact:
      'Barulhos inesperados, mudanças bruscas de planos e falas muito rápidas ou irônicas podem gerar cansaço e sobrecarga, enquanto rotinas previsíveis trazem muita segurança.',
    agePanorama: {
      '3_5': 'Entre 3 e 5 anos, o foco é construir segurança afetiva, comunicação funcional (gestos, figuras ou palavras) e reduzir sobrecargas sensoriais durante brincadeiras curtas.',
      '6_8': 'Dos 6 aos 8 anos, aumentam os desafios da escola e da troca com colegas; quadros visuais de rotina e combinados claros antes de sair de casa fazem enorme diferença.',
      '9_12': 'Dos 9 aos 12 anos, cresce a percepção das diferenças sociais; valorize amizades por interesses em comum (hiperfocos) e ensine pedidos diretos de pausa sensorial.',
    },
    communicationTip: 'Use frases diretas, apoios visuais e entre no mundo do hiperfoco como ponto de conversa.',
    routineTip: 'Antecipe transições com avisos visuais antes de encerrar uma brincadeira.',
    crisisTip: 'Reduza som e luz imediatamente; ofereça um refúgio calmo sem exigir explicações verbais na hora.',
    autonomyTip: 'Divida a rotina em cartões passo a passo (ex.: escovar dentes, vestir, mochila) e celebre cada etapa.',
  },
  tdah: {
    id: 'tdah',
    name: 'TDAH (Transtorno de Déficit de Atenção e Hiperatividade)',
    shortLabel: 'TDAH',
    cardBg: '#FDE5DC',
    accentHex: '#C96D3B',
    whatIsIt:
      'Caracteriza-se por um ritmo acelerado de ideias e movimentos, dificuldade em sustentar a atenção em tarefas longas ou monótonas e impulsividade na hora de agir ou responder.',
    dailyImpact:
      'A criança pode esquecer combinados no meio do caminho, interromper conversas por empolgação e se frustrar quando precisa esperar muito tempo sem estímulo.',
    agePanorama: {
      '3_5': 'Dos 3 aos 5 anos, a energia corporal é intensa; priorize atividades motoras curtas, pausas lúdicas (como estátua) e comandos de um passo por vez.',
      '6_8': 'Dos 6 aos 8 anos, a alfabetização exige foco sentado; intercale blocos curtos de tarefa com movimento físico para renovar a atenção.',
      '9_12': 'Dos 9 aos 12 anos, aparecem demandas maiores de organização escolar; listas visuais curtas e esportes de ritmo ajudam a canalizar a impulsividade.',
    },
    communicationTip: 'Chame pelo nome, olhe nos olhos com carinho e dê uma instrução curta de cada vez.',
    routineTip: 'Crie listas curtas com 3 itens visíveis e permita pequenas pausas ativas entre tarefas.',
    crisisTip: 'Quando houver explosão de frustração, ajude o corpo a descarregar tensão com respiração ou movimento seguro antes de conversar.',
    autonomyTip: 'Use escolhas simples com tempo visual gentil e reconheça o esforço de pausar antes de agir.',
  },
  tod: {
    id: 'tod',
    name: 'TOD (Transtorno Opositivo-Desafiador)',
    shortLabel: 'TOD',
    cardBg: '#FCE4EC',
    accentHex: '#B14D6C',
    whatIsIt:
      'Envolve um padrão persistente de irritabilidade, recusa a regras percebidas como impostas de forma rígida e discussões frequentes com adultos quando a criança se sente contrariada ou sem controle.',
    dailyImpact:
      'Ordens dadas no grito ou disputas de poder costumam escalar o conflito rapidamente. Limites firmes, porém calmos, previsíveis e com espaço de escolha reduzem muito os embates.',
    agePanorama: {
      '3_5': 'De 3 a 5 anos, birras fortes diante de frustrações pedem acolhimento firme sem gritos: valide o sentimento ("sei que queria continuar") mantendo o combinado.',
      '6_8': 'De 6 a 8 anos, jogos cooperativos e "regras inventadas" em família ajudam a criança a negociar acordos sem precisar desafiar o adulto.',
      '9_12': 'De 9 a 12 anos, envolver o pré-adolescente na construção dos combinados de casa diminui a sensação de injustiça e fortalece a responsabilidade.',
    },
    communicationTip: 'Evite entrar em cabo de guerra verbal; mantenha tom baixo, firme e respeitoso.',
    routineTip: 'Combine as regras ANTES da situação acontecer e ofereça escolhas dentro do limite ("prefere fazer agora ou depois do lanche?").',
    crisisTip: 'Não tente dar sermão no auge da raiva; aguarde a temperatura emocional baixar para reparar e combinar.',
    autonomyTip: 'Dê papéis de responsabilidade positiva (ex.: ajudante de um combinado) e elogie imediatamente comportamentos cooperativos.',
  },
  tps: {
    id: 'tps',
    name: 'TPS (Transtorno do Processamento Sensorial)',
    shortLabel: 'Processamento Sensorial',
    cardBg: '#E0F3E5',
    accentHex: '#37784C',
    whatIsIt:
      'O cérebro recebe os sinais dos sentidos (som, luz, toque, movimento, equilíbrio) de forma amplificada demais (hipersensibilidade) ou reduzida demais (busca sensorial intensa).',
    dailyImpact:
      'Etiquetas de roupa, barulho de liquidificador, luz fluorescente ou texturas de alimentos podem causar dor ou desconforto real — nunca é "frescura".',
    agePanorama: {
      '3_5': 'De 3 a 5 anos, observe quais estímulos causam recusa ou busca intensa e apresente novas texturas de modo gradual e brincalhão.',
      '6_8': 'De 6 a 8 anos, garanta adaptações simples na escola e em casa, como roupas confortáveis e fone abafador quando necessário.',
      '9_12': 'De 9 a 12 anos, ajude a criança a reconhecer seus próprios limites sensoriais e a escolher estratégias para se autorregular.',
    },
    communicationTip: 'Acredite sempre quando a criança disser que um som, cheiro ou tecido incomoda.',
    routineTip: 'Prepare um "kit conforto" (água, objeto macio, abafador) para passeios e festas.',
    crisisTip: 'Afaste imediatamente o estímulo agressor e ofereça pressão profunda gentil (como um abraço firme se ela gostar).',
    autonomyTip: 'Deixe a criança escolher roupas de tecidos confortáveis e adaptar seu cantinho de estudo.',
  },
  sindrome_down: {
    id: 'sindrome_down',
    name: 'Síndrome de Down',
    shortLabel: 'Síndrome de Down',
    cardBg: '#FFF3CE',
    accentHex: '#946F18',
    whatIsIt:
      'Condição genética (trissomia do 21) que traz um ritmo próprio de desenvolvimento cognitivo, de fala e motor, frequentemente acompanhado de hipotonia muscular (tônus mais baixinho) e enorme potencial de aprendizado com apoio visual e afeto.',
    dailyImpact:
      'A criança aprende muito bem pelo exemplo, pela repetição acolhedora e por pistas visuais, precisando de um tempo um pouco maior para processar perguntas e fortalecer a musculatura.',
    agePanorama: {
      '3_5': 'De 3 a 5 anos, estimule a coordenação motora ampla e fina com brincadeiras rítmicas, massinha e músicas com gestos.',
      '6_8': 'De 6 a 8 anos, jogos com poucas peças por vez, imagens nítidas e esportes como natação e equoterapia fortalecem tônus, equilíbrio e fala.',
      '9_12': 'De 9 a 12 anos, incentive pequenas tarefas domésticas independentes, esportes em grupo acolhedores e trocas sociais reais.',
    },
    communicationTip: 'Fale de frente, com frases claras, gestos de apoio e dê tempo tranquilo para a resposta.',
    routineTip: 'A repetição previsível traz confiança; use quadros de fotos ou desenhos para a rotina diária.',
    crisisTip: 'Verifique se há cansaço físico ou dificuldade de expressar um incômodo e acolha com contato calmo.',
    autonomyTip: 'Incentive a criança a se vestir, guardar brinquedos e fazer escolhas sem fazer tudo por ela.',
  },
  toc: {
    id: 'toc',
    name: 'TOC (Transtorno Obsessivo-Compulsivo)',
    shortLabel: 'TOC',
    cardBg: '#EAE2FC',
    accentHex: '#6A4FA3',
    whatIsIt:
      'Envolve pensamentos repetitivos que trazem angústia (obsessões) e rituais ou checagens que a criança sente que precisa fazer para aliviar o medo (compulsões), como alinhar objetos, lavar mãos repetidamente ou refazer tarefas.',
    dailyImpact:
      'Apressar, zombar ou cortar o ritual bruscamente aumenta muito a ansiedade. O caminho é acolher o medo sem alimentar a compulsão, com suporte terapêutico especializado.',
    agePanorama: {
      '3_5': 'De 3 a 5 anos, diferencie rituais normais da idade (gostar da mesma história) de medos persistentes que geram sofrimento.',
      '6_8': 'De 6 a 8 anos, evite exigir perfeição escolar e ajude a criança a nomear a "preocupação insistente" como algo separado dela.',
      '9_12': 'De 9 a 12 anos, trabalhe respiração, flexibilidade aos poucos diante de pequenos imprevistos e acompanhamento psicológico.',
    },
    communicationTip: 'Valide que o medo parece real para ela, mas lembre com calma: "Podemos dar um passo de cada vez sem pressa".',
    routineTip: 'Mantenha horários tranquilos de sono e reduza cobranças rígidas de perfeição.',
    crisisTip: 'Quando travar em um ritual, use respiração guiada e redirecione gentilmente para uma atividade sensorial calma.',
    autonomyTip: 'Elogie toda vez que a criança tolerar um pequeno erro ou mudança sem precisar recomeçar do zero.',
  },
  tourette: {
    id: 'tourette',
    name: 'Síndrome de Tourette',
    shortLabel: 'Tourette',
    cardBg: '#DFEEFF',
    accentHex: '#2F6E9C',
    whatIsIt:
      'Condição neurológica caracterizada por tiques motores (piscar, mexer ombros ou cabeça) e vocais involuntários que variam ao longo do tempo e aumentam em momentos de estresse, cansaço ou ansiedade.',
    dailyImpact:
      'Os tiques NÃO são voluntários nem "mania"; pedir para "parar com isso" gera mais tensão e piora os tiques. Ambientes tranquilos e aceitação diminuem a frequência.',
    agePanorama: {
      '3_5': 'De 3 a 5 anos, observe sem chamar atenção excessiva ou corrigir movimentos involuntários.',
      '6_8': 'De 6 a 8 anos, alinhe com a escola para que colegas e professores entendam os tiques com naturalidade e respeito.',
      '9_12': 'De 9 a 12 anos, atividades de respiração, ioga, artes marciais e natação ajudam muito a aliviar a tensão corporal.',
    },
    communicationTip: 'Jamais repreenda ou imite um tique; mantenha a conversa focada no conteúdo e no vínculo.',
    routineTip: 'Garanta pausas de descanso após a escola, pois segurar tiques durante a aula cansa muito.',
    crisisTip: 'Em picos de tiques ou ansiedade, ofereça ambiente reservado, água e música ou respiração calma.',
    autonomyTip: 'Fortaleça talentos da criança em música, esportes ou artes para manter a autoestima elevada.',
  },
  dislexia: {
    id: 'dislexia',
    name: 'Dislexia',
    shortLabel: 'Dislexia',
    cardBg: '#FFF3CE',
    accentHex: '#946F18',
    whatIsIt:
      'Transtorno específico de aprendizagem ligado ao processamento dos sons das palavras (consciência fonológica), tornando a leitura, a escrita e a soletração mais lentas e cansativas — sem qualquer relação com falta de inteligência.',
    dailyImpact:
      'Ler textos longos em voz alta ou copiar rápido da lousa pode gerar vergonha e exaustão, enquanto atividades visuais, orais e criativas mostram todo o brilho da criança.',
    agePanorama: {
      '3_5': 'De 3 a 5 anos, brinque com rimas, músicas, sons dos bichos e histórias ilustradas sem pressão por letras.',
      '6_8': 'De 6 a 8 anos, use letras grandes, apoio por imagens, jogos de memória visual e nunca exponha a criança a leitura forçada diante da turma.',
      '9_12': 'De 9 a 12 anos, valorize recursos em áudio, mapas visuais, mais tempo em provas e estímulo às habilidades espaciais e orais.',
    },
    communicationTip: 'Leia enunciados junto em voz calma e explore histórias contadas por figuras e conversas.',
    routineTip: 'Faça sessões curtas de dever de casa com pausas frequentes e foco em compreensão visual.',
    crisisTip: 'Se surgir frustração ou vergonha diante de palavras escritas, pause a tarefa e acolha: "Cada cérebro lê num ritmo".',
    autonomyTip: 'Incentive a criança a expressar suas ideias falando, desenhando ou organizando sequências visuais.',
  },
  dispraxia: {
    id: 'dispraxia',
    name: 'Dispraxia (Transtorno do Desenvolvimento da Coordenação)',
    shortLabel: 'Dispraxia',
    cardBg: '#E0F3E5',
    accentHex: '#37784C',
    whatIsIt:
      'Dificuldade no planejamento e na execução de movimentos coordenados — tanto amplos (correr, equilibrar, pular) quanto finos (amarrar tênis, usar tesoura, segurar o lápis).',
    dailyImpact:
      'A criança pode derrubar objetos sem querer ou cansar mais rápido ao escrever e praticar esportes competitivos, mas evolui muito com circuitos motores graduais e paciência.',
    agePanorama: {
      '3_5': 'De 3 a 5 anos, use pincéis grossos, massinha, blocos grandes e circuitos de 2 a 3 passos seguros no tapete.',
      '6_8': 'De 6 a 8 anos, adapte materiais (tênis de velcro, lápis anatômico) e pratique natação, pilates ou equoterapia.',
      '9_12': 'De 9 a 12 anos, foque em esportes sem pressão por velocidade extrema e divida tarefas motoras em passos simples.',
    },
    communicationTip: 'Elogie a persistência e nunca rotule a criança de "desastrada" ou "preguiçosa".',
    routineTip: 'Deixe tempo extra para se vestir e arrumar a mochila sem correria matinal.',
    crisisTip: 'Quando se frustrar por derrubar algo ou errar um traçado, ajude a respirar e mostre que pode tentar no próprio tempo.',
    autonomyTip: 'Escolha roupas e calçados práticos que permitam independência real desde cedo.',
  },
  borderline_desregulacao: {
    id: 'borderline_desregulacao',
    name: 'Dificuldades de Regulação Emocional',
    shortLabel: 'Regulação Emocional',
    cardBg: '#FCE4EC',
    accentHex: '#B14D6C',
    whatIsIt:
      'Caracteriza-se por emoções vividas com intensidade muito alta, mudanças rápidas de humor, sensibilidade afetiva e dificuldade para voltar ao equilíbrio após uma frustração.',
    dailyImpact:
      'Pequenos conflitos ou separações cotidianas podem parecer gigantes para a criança, gerando choro intenso, irritabilidade ou cansaço emocional logo depois.',
    clinicalNote:
      'Observação importante: na infância (3 a 12 anos), dificuldades intensas de regulação emocional não devem ser tratadas com diagnósticos da vida adulta. O foco deve estar no acolhimento afetivo, na aprendizagem gradual de estratégias de calma e no acompanhamento profissional especializado.',
    agePanorama: {
      '3_5': 'De 3 a 5 anos, ofereça colo emocional previsível, nomeie emoções simples ("você ficou com medo ou bravo") e mantenha despedidas calmas e combinadas.',
      '6_8': 'De 6 a 8 anos, ensine estratégias concretas de "voltar à calma" (respirar, garrafa da calma, pedir abraço) antes de resolver conflitos.',
      '9_12': 'De 9 a 12 anos, fortaleça a comunicação assertiva e segura, validando sentimentos sem validar agressões e garantindo vínculo estável.',
    },
    communicationTip: 'Valide primeiro o sentimento ("eu entendo que doeu muito") com presença afetiva antes de orientar a atitude.',
    routineTip: 'Combine despedidas e retornos de forma muito clara para reduzir o medo de afastamento.',
    crisisTip: 'Mantenha presença serena e estável: "Eu continuo aqui com você mesmo quando você está bravo".',
    autonomyTip: 'Ajude a construir um "plano de calma" escolhido pela própria criança e celebre cada pedido de ajuda em palavras.',
  },
  investigacao: {
    id: 'investigacao',
    name: 'Em investigação / Sem laudo formal',
    shortLabel: 'Em investigação',
    cardBg: '#EAE2FC',
    accentHex: '#6A4FA3',
    whatIsIt:
      'Muitas famílias estão na fase de observar sinais, aguardar avaliações ou simplesmente buscar atividades acolhedoras que respeitem o jeito único da criança.',
    dailyImpact:
      'Você não precisa esperar um laudo fechado para oferecer rotina previsível, respeito sensorial, brincadeiras adaptadas e escuta afetuosa.',
    agePanorama: {
      '3_5': 'De 3 a 5 anos, observe o que acalma e o que irrita a criança durante o brincar livre e sensorial.',
      '6_8': 'De 6 a 8 anos, anote conquistas e desafios na escola e em casa para compartilhar com pediatra ou equipe multiprofissional.',
      '9_12': 'De 9 a 12 anos, converse abertamente com a criança sobre o que a deixa confortável ou cansada no dia a dia.',
    },
    communicationTip: 'Observe gestos, gostos e ritmos naturais sem pressa por rótulos.',
    routineTip: 'Anote no dia a dia o que funcionou bem nos jogos e no descanso para ajudar futuros atendimentos.',
    crisisTip: 'Priorize sempre segurança, redução de barulho/luz e acolhimento afetivo.',
    autonomyTip: 'Use os hiperfocos da criança para descobrir novos interesses e pequenas independências.',
  },
};

export const SENSITIVITY_GUIDANCE: Record<
  SensorySensitivityId,
  { label: string; tip: string }
> = {
  som: {
    label: 'Sensibilidade a sons',
    tip: 'Mantenha o áudio suave ou silenciado quando precisar, avise antes de ligar aparelhos barulhentos e considere fone abafador em locais cheios.',
  },
  luz: {
    label: 'Sensibilidade à luz',
    tip: 'Prefira iluminação natural ou amarelada indireta e evite telas com brilho alto à noite.',
  },
  texturas: {
    label: 'Sensibilidade a texturas',
    tip: 'Respeite recusas a certas roupas ou alimentos; apresente novas texturas de modo gradual (ex.: massinha dentro de saquinho fechado primeiro).',
  },
  toque: {
    label: 'Sensibilidade ao toque',
    tip: 'Avise antes de tocar ou abraçar e prefira contatos firmes e previsíveis em vez de toques leves inesperados.',
  },
  rotina: {
    label: 'Sensibilidade a mudanças de rotina',
    tip: 'Antecipe qualquer mudança de plano com apoio visual e conte sempre o que vem depois.',
  },
  leitura: {
    label: 'Desafios em leitura e escrita',
    tip: 'Priorize figuras, histórias contadas em dupla e fontes grandes, evitando cobranças cronometradas de leitura.',
  },
  motor: {
    label: 'Desafios na coordenação motora',
    tip: 'Ofereça atividades graduais (poucas peças, traçados largos) e celebre o movimento sem exigir perfeição.',
  },
  emocional: {
    label: 'Desafios na regulação emocional',
    tip: 'Tenha um cantinho calmo combinado em casa e ensine formas seguras de pedir pausa antes da sobrecarga.',
  },
  movimento: {
    label: 'Sensibilidade a movimento',
    tip: 'Comece circuitos motores e jogos de equilíbrio bem devagar, com apoio firme dos pés no chão.',
  },
};

export const FOCUS_TOLERANCE_GUIDANCE: Record<FrustrationTolerance, string> = {
  curto:
    'Como vocês sinalizaram tempo de foco curto ou frustração rápida, prefira sessões breves de 5 a 10 minutos, encerrando com uma vitória simples antes do cansaço.',
  moderado:
    'Com tolerância moderada, intercale jogos de raciocínio com pequenas pausas de movimento ou música suave para manter o prazer de aprender.',
  longo:
    'Com foco longo, a criança pode explorar quebra-cabeças maiores, histórias em 5 cartas e projetos criativos por etapas no próprio ritmo.',
};
