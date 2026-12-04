import { HyperfocusThemeId } from '../types/app';

export interface ThemeItem {
  id: string;
  label: string;
  fact: string;
  bgColor: string;
  accentColor: string;
  motif: string;
}

export interface HyperfocusThemeMeta {
  id: HyperfocusThemeId;
  name: string;
  shortDesc: string;
  surfaceBg: string;
  borderTint: string;
  accentHex: string;
  items: ThemeItem[];
}

const PASTEL_PALETTES = [
  { bg: '#FBE6D4', accent: '#C96D3B' }, // Peach
  { bg: '#ECE5F8', accent: '#6A4FA3' }, // Lavender
  { bg: '#FBF1CF', accent: '#946F18' }, // Butter
  { bg: '#F9E2E9', accent: '#B14D6C' }, // Rose
  { bg: '#E1EFE4', accent: '#37784C' }, // Sage
  { bg: '#E0EEF8', accent: '#2F6E9C' }, // Sky
  { bg: '#F9DFDC', accent: '#B84F47' }, // Coral
];

function paletteAt(index: number) {
  return PASTEL_PALETTES[index % PASTEL_PALETTES.length];
}

function makeItems(
  prefix: string,
  entries: Array<{ label: string; fact: string; motif: string }>
): ThemeItem[] {
  return entries.map((e, i) => {
    const p = paletteAt(i);
    return {
      id: `${prefix}_${i + 1}`,
      label: e.label,
      fact: e.fact,
      motif: e.motif,
      bgColor: p.bg,
      accentColor: p.accent,
    };
  });
}

export const HYPERFOCUS_THEMES: Record<HyperfocusThemeId, HyperfocusThemeMeta> = {
  animais: {
    id: 'animais',
    name: 'Animais',
    shortDesc: 'Bichinhos gentis da terra e do mar',
    surfaceBg: '#FBE6D4',
    borderTint: '#E9C5A8',
    accentHex: '#C96D3B',
    items: makeItems('animais', [
      { label: 'Raposa', fact: 'Usa a cauda peluda como cobertor no frio', motif: 'fox' },
      { label: 'Coruja', fact: 'Consegue girar a cabeça quase inteira sem mexer o corpo', motif: 'owl' },
      { label: 'Tartaruga', fact: 'Carrega o próprio casco protetor nas costas', motif: 'turtle' },
      { label: 'Coelho', fact: 'Mexe as orelhas longas para ouvir sons bem baixinhos', motif: 'rabbit' },
      { label: 'Baleia', fact: 'Canta melodias suaves que viajam longe no oceano', motif: 'whale' },
      { label: 'Elefante', fact: 'Cumprimenta os amigos enroscando a tromba', motif: 'elephant' },
      { label: 'Gatinho', fact: 'Ronrona devagar quando está tranquilo e seguro', motif: 'cat' },
      { label: 'Panda', fact: 'Passa grande parte do dia comendo bambu fresquinho', motif: 'panda' },
      { label: 'Patinho', fact: 'Tem penas que deixam a água escorrer sem molhar', motif: 'duck' },
      { label: 'Borboleta', fact: 'Sente o sabor das flores pelas patinhas', motif: 'butterfly' },
      { label: 'Ovelha', fact: 'Reconhece o rosto de vários amigos do rebanho', motif: 'sheep' },
      { label: 'Golfinho', fact: 'Dorme com metade do cérebro descansando por vez', motif: 'dolphin' },
      { label: 'Pinguim', fact: 'Escorrega de barriga na neve para economizar energia', motif: 'penguin' },
      { label: 'Abelha', fact: 'Dança em círculos para mostrar onde há flores doces', motif: 'bee' },
      { label: 'Koala', fact: 'Descansa abraçado em galhos altos de eucalipto', motif: 'koala' },
    ]),
  },
  dinossauros: {
    id: 'dinossauros',
    name: 'Dinossauros',
    shortDesc: 'Gigantes tranquilos da pré-história',
    surfaceBg: '#E1EFE4',
    borderTint: '#B9D6BF',
    accentHex: '#37784C',
    items: makeItems('dino', [
      { label: 'Braquiossauro', fact: 'Tinha pescoço comprido para alcançar folhas altas', motif: 'brachiosaurus' },
      { label: 'Tricerátops', fact: 'Usava três chifres e um escudo ósseo na cabeça', motif: 'triceratops' },
      { label: 'Estegossauro', fact: 'Tinha placas nas costas que ajudavam a refrescar o corpo', motif: 'stegosaurus' },
      { label: 'T-Rex Gentil', fact: 'Tinha pernas fortes e bracinhos bem curtos', motif: 'trex' },
      { label: 'Pterodáctilo', fact: 'Planava pelos céus antigos com asas de pele', motif: 'pterodactyl' },
      { label: 'Anquilossauro', fact: 'Tinha uma armadura natural e cauda em formato de clava', motif: 'ankylosaurus' },
      { label: 'Velociraptor', fact: 'Era pequeno e coberto por penas macias', motif: 'raptor' },
      { label: 'Plesiossauro', fact: 'Nadava nos mares antigos usando quatro nadadeiras', motif: 'plesiosaur' },
      { label: 'Parassaurolofo', fact: 'Tinha uma crista longa que produzia sons graves', motif: 'parasaur' },
      { label: 'Ovo de Dino', fact: 'Os filhotes nasciam de ovos protegidos em ninhos', motif: 'dinoegg' },
      { label: 'Pegada Fóssil', fact: 'Marcas antigas na lama viraram pedra com o tempo', motif: 'footprint' },
      { label: 'Vulcão Calmo', fact: 'Fazia parte da paisagem das eras pré-históricas', motif: 'volcano' },
      { label: 'Samambaia Antiga', fact: 'Servia de alimento verde para muitos herbívoros', motif: 'fern' },
      { label: 'Diplodoco', fact: 'Tinha cauda bem comprida que equilibrava seu corpo', motif: 'diplodocus' },
      { label: 'Espinossauro', fact: 'Tinha uma grande vela nas costas e gostava de peixes', motif: 'spinosaurus' },
    ]),
  },
  numeros: {
    id: 'numeros',
    name: 'Números',
    shortDesc: 'Contagem visual, formas e quantidades',
    surfaceBg: '#E0EEF8',
    borderTint: '#B8D4EA',
    accentHex: '#2F6E9C',
    items: makeItems('num', [
      { label: 'Número 1', fact: 'Um único sol ilumina todo o nosso céu', motif: 'num_1' },
      { label: 'Número 2', fact: 'Um par significa dois elementos juntinhos', motif: 'num_2' },
      { label: 'Número 3', fact: 'Um triângulo tem sempre três pontas', motif: 'num_3' },
      { label: 'Número 4', fact: 'Um quadrado possui quatro lados do mesmo tamanho', motif: 'num_4' },
      { label: 'Número 5', fact: 'Uma mão aberta mostra cinco dedos', motif: 'num_5' },
      { label: 'Número 6', fact: 'Um dado comum tem seis faces numeradas', motif: 'num_6' },
      { label: 'Número 7', fact: 'Uma semana inteira tem sete dias seguidos', motif: 'num_7' },
      { label: 'Número 8', fact: 'Um polvo usa oito tentáculos flexíveis', motif: 'num_8' },
      { label: 'Número 9', fact: 'Vem logo antes de completar uma dezena', motif: 'num_9' },
      { label: 'Número 10', fact: 'Dez unidades formam uma dezena completa', motif: 'num_10' },
      { label: 'Número 11', fact: 'Um time de futebol entra em campo com onze', motif: 'num_11' },
      { label: 'Número 12', fact: 'Doze itens juntos formam uma dúzia', motif: 'num_12' },
      { label: 'Círculo', fact: 'Forma redonda e contínua sem nenhuma ponta', motif: 'shape_circle' },
      { label: 'Estrela', fact: 'Forma geométrica de cinco pontas simétricas', motif: 'shape_star' },
      { label: 'Soma Suave', fact: 'Juntar dois grupos cria uma nova quantidade', motif: 'plus' },
    ]),
  },
  trem: {
    id: 'trem',
    name: 'Trem',
    shortDesc: 'Locomotivas, vagões, trilhos e estações calmas',
    surfaceBg: '#DCE4F7',
    borderTint: '#BAC9EB',
    accentHex: '#4361AA',
    items: makeItems('trem', [
      { label: 'Maria-Fumaça', fact: 'Locomotiva clássica movida a vapor suave', motif: 'train' },
      { label: 'Vagão Estrela', fact: 'Carrega descobertas e brinquedos nos passeios', motif: 'wagon' },
      { label: 'Trilhos Firmes', fact: 'Guiam o trem com previsibilidade e segurança', motif: 'rail' },
      { label: 'Estação Acolhedora', fact: 'Lugar onde passageiros embarcam com calma', motif: 'station_train' },
      { label: 'Sino da Estação', fact: 'Avisa com som doce que o trem vai partir', motif: 'bell' },
      { label: 'Bilhete Dourado', fact: 'Passagem especial para embarcar na viagem', motif: 'ticket' },
      { label: 'Ponte sobre o Rio', fact: 'Ajuda o trem a cruzar águas tranquilas', motif: 'stream' },
      { label: 'Montanhas Verdes', fact: 'Paisagem que passa pela janela do vagão', motif: 'tree' },
      { label: 'Nuvem de Vapor', fact: 'Sobe branquinha pela chaminé da locomotiva', motif: 'cloud' },
      { label: 'Farol da Frente', fact: 'Ilumina o caminho nos túneis escuros', motif: 'sun' },
      { label: 'Maquinista', fact: 'Conduz o trem observando cada sinalização', motif: 'astronaut' },
      { label: 'Semáforo Ferroviário', fact: 'Mostra quando seguir e quando esperar', motif: 'star' },
      { label: 'Roda de Ferro', fact: 'Gira em ritmo constante sobre os trilhos', motif: 'wheel' },
      { label: 'Vagão Musical', fact: 'Toca cantigas tranquilas durante a viagem', motif: 'note' },
      { label: 'Túnel da Serra', fact: 'Passagem curta esculpida dentro da pedra', motif: 'cabin' },
    ]),
  },
  floresta: {
    id: 'floresta',
    name: 'Floresta',
    shortDesc: 'Árvores, folhas, cogumelos e riachos',
    surfaceBg: '#E1EFE4',
    borderTint: '#B8D5BE',
    accentHex: '#37784C',
    items: makeItems('floresta', [
      { label: 'Árvore Copada', fact: 'Dá sombra fresca e abriga ninhos de passarinhos', motif: 'tree' },
      { label: 'Cogumelo', fact: 'Ajuda a renovar a terra úmida da mata', motif: 'mushroom' },
      { label: 'Folha Verde', fact: 'Transforma a luz do sol em energia para a planta', motif: 'leaf' },
      { label: 'Riacho', fact: 'Água calma que corre entre pedrinhas lisas', motif: 'stream' },
      { label: 'Joaninha', fact: 'Pequeno besouro vermelho de pintinhas pretas', motif: 'ladybug' },
      { label: 'Esquilo', fact: 'Guarda sementes em cantinhos da árvore', motif: 'squirrel' },
      { label: 'Pinha', fact: 'Protege as sementes do pinheiro até estarem prontas', motif: 'pinecone' },
      { label: 'Passarinho', fact: 'Canta melodias suaves ao amanhecer', motif: 'bird' },
      { label: 'Cabana de Madeira', fact: 'Abrigo aconchegante entre os troncos', motif: 'cabin' },
      { label: 'Flor Silvestre', fact: 'Abre suas pétalas coloridas na clareira', motif: 'flower' },
      { label: 'Vagalume', fact: 'Acende uma luzinha suave ao entardecer', motif: 'firefly' },
      { label: 'Tronco Caído', fact: 'Vira ponte natural para formigas e besouros', motif: 'log' },
      { label: 'Nuvem de Chuva', fact: 'Rega suavemente as raízes da floresta', motif: 'cloud' },
      { label: 'Samambaia', fact: 'Suas folhas se desenrolam como caracóis', motif: 'fern' },
      { label: 'Sapo', fact: 'Salta perto das folhas úmidas da lagoa', motif: 'frog' },
    ]),
  },
  espaco: {
    id: 'espaco',
    name: 'Espaço',
    shortDesc: 'Foguetes, estrelas e astronautas',
    surfaceBg: '#ECE5F8',
    borderTint: '#CFC0EA',
    accentHex: '#6A4FA3',
    items: makeItems('espaco', [
      { label: 'Foguete', fact: 'Viaja pelo céu levando pesquisas espaciais', motif: 'rocket' },
      { label: 'Lua Crescente', fact: 'Acompanha a Terra refletindo a luz do sol', motif: 'moon' },
      { label: 'Estrela Brilhante', fact: 'Esfera luminosa muito distante no universo', motif: 'star' },
      { label: 'Astronauta', fact: 'Usa capacete e traje especial para flutuar', motif: 'astronaut' },
      { label: 'Cometa', fact: 'Bola de gelo e poeira com cauda luminosa', motif: 'comet' },
      { label: 'Telescópio', fact: 'Lente especial para observar o céu noturno', motif: 'telescope' },
      { label: 'Satélite', fact: 'Gira em órbita enviando mapas e sinais', motif: 'satellite' },
      { label: 'Nebulosa', fact: 'Nuvem colorida de gás onde nascem estrelas', motif: 'nebula' },
      { label: 'Nave Calma', fact: 'Explora luas distantes sem fazer barulho', motif: 'ufo' },
      { label: 'Constelação', fact: 'Desenho imaginário ligando estrelas no céu', motif: 'constellation' },
      { label: 'Estação Espacial', fact: 'Casa flutuante onde cientistas trabalham', motif: 'station' },
      { label: 'Sol Dourado', fact: 'Nossa estrela central que aquece os planetas', motif: 'sun' },
      { label: 'Meteoro', fact: 'Risco rápido de luz ao cruzar a atmosfera', motif: 'meteor' },
      { label: 'Galáxia', fact: 'Família gigante de bilhões de estrelas girando', motif: 'galaxy' },
      { label: 'Bandeira', fact: 'Marca momentos históricos de exploração lunar', motif: 'flag' },
    ]),
  },
  planetas: {
    id: 'planetas',
    name: 'Planetas',
    shortDesc: 'O Sistema Solar em tons suaves',
    surfaceBg: '#E0EEF8',
    borderTint: '#BAD4EA',
    accentHex: '#2F6E9C',
    items: makeItems('planeta', [
      { label: 'Terra', fact: 'Nosso lar azul cheio de oceanos e vida', motif: 'earth' },
      { label: 'Saturno', fact: 'Famoso pelos grandes anéis de gelo e poeira', motif: 'saturn' },
      { label: 'Marte', fact: 'Planeta avermelhado cheio de montanhas e areia', motif: 'mars' },
      { label: 'Júpiter', fact: 'O maior planeta do nosso Sistema Solar', motif: 'jupiter' },
      { label: 'Vênus', fact: 'Brilha forte no céu logo ao entardecer', motif: 'venus' },
      { label: 'Mercúrio', fact: 'O planeta mais pertinho do Sol', motif: 'mercury' },
      { label: 'Urano', fact: 'Gira inclinado e tem cor azul-esverdeada', motif: 'uranus' },
      { label: 'Netuno', fact: 'Planeta distante de ventos fortes e azul profundo', motif: 'neptune' },
      { label: 'Plutão', fact: 'Planeta-anão com uma grande planície em coração', motif: 'pluto' },
      { label: 'Sol Central', fact: 'Mantém todos os planetas girando em órbita', motif: 'sun' },
      { label: 'Lua da Terra', fact: 'Causa as marés suaves dos oceanos', motif: 'moon' },
      { label: 'Órbita', fact: 'Caminho previsível que cada planeta percorre', motif: 'orbit' },
      { label: 'Anéis de Gelo', fact: 'Pequenos cristais girando em círculo perfeito', motif: 'ring' },
      { label: 'Asteroide', fact: 'Rocha espacial que viaja pelo cinturão solar', motif: 'asteroid' },
      { label: 'Observatório', fact: 'Cúpula tranquila para estudar os planetas', motif: 'telescope' },
    ]),
  },
  carros: {
    id: 'carros',
    name: 'Carros',
    shortDesc: 'Carrinhos coloridos, pistas e corridas amigáveis',
    surfaceBg: '#FDE5DC',
    borderTint: '#ECC1B3',
    accentHex: '#C96D3B',
    items: makeItems('carros', [
      { label: 'Carro Pastel', fact: 'Usa quatro rodas macias para deslizar na pista', motif: 'car' },
      { label: 'Bandeirinha', fact: 'Marca a chegada festiva com alegria', motif: 'flag_checkered' },
      { label: 'Capacete Seguro', fact: 'Protege o piloto em todas as voltas', motif: 'helmet' },
      { label: 'Roda Veloz', fact: 'Gira em equilíbrio mantendo o carro firme', motif: 'wheel' },
      { label: 'Troféu Estrela', fact: 'Celebra cada volta completada no seu ritmo', motif: 'star' },
      { label: 'Semáforo Verde', fact: 'Sinaliza que o caminho está livre para seguir', motif: 'sun' },
      { label: 'Curva Suave', fact: 'Ensina a virar o volante com calma e atenção', motif: 'orbit' },
      { label: 'Pista do Parque', fact: 'Estrada cercada por árvores e céu azul', motif: 'tree' },
      { label: 'Pit Stop Calmo', fact: 'Parada rápida para beber água e descansar', motif: 'cabin' },
      { label: 'Farol Amigo', fact: 'Ajuda a enxergar bem em estradas nubladas', motif: 'num_2' },
      { label: 'Carro Número 1', fact: 'Adesivo especial para identificar o piloto', motif: 'num_1' },
      { label: 'Pódio da Amizade', fact: 'Todos comemoram juntos ao terminar a pista', motif: 'num_3' },
      { label: 'Placa de Atenção', fact: 'Ajuda a ler sinais e regras do caminho', motif: 'shape_star' },
      { label: 'Cinto Afivelado', fact: 'Deixa o passeio seguro antes de partir', motif: 'plus' },
      { label: 'Nuvem de Poeira', fact: 'Fica para trás quando o carrinho acelera devagar', motif: 'cloud' },
    ]),
  },
  musicas: {
    id: 'musicas',
    name: 'Músicas e Ritmos',
    shortDesc: 'Instrumentos, notas e melodias suaves',
    surfaceBg: '#F9E2E9',
    borderTint: '#E8BECA',
    accentHex: '#B14D6C',
    items: makeItems('musica', [
      { label: 'Violão', fact: 'Tem seis cordas que vibram suavemente', motif: 'guitar' },
      { label: 'Tambor Suave', fact: 'Marca o pulso constante da música', motif: 'drum' },
      { label: 'Xilofone', fact: 'Barrinhas coloridas que produzem sons cristalinos', motif: 'xylophone' },
      { label: 'Nota Musical', fact: 'Mostra a altura e a duração de cada som', motif: 'note' },
      { label: 'Flauta', fact: 'Sopra-se devagar para criar notas doces', motif: 'flute' },
      { label: 'Piano', fact: 'Teclas brancas e pretas em ordem previsível', motif: 'piano' },
      { label: 'Chocalho', fact: 'Sementinhas internas fazem som de chuva', motif: 'maraca' },
      { label: 'Harpa', fact: 'Cordas delicadas que lembram água correndo', motif: 'harp' },
      { label: 'Pandeiro', fact: 'Combina batida macia com som metálico leve', motif: 'tambourine' },
      { label: 'Sino Calmo', fact: 'Ressoa por vários segundos após um toque', motif: 'bell' },
      { label: 'Fone Conforto', fact: 'Protege os ouvidos quando o som está alto', motif: 'headphones' },
      { label: 'Clave de Sol', fact: 'Símbolo elegante que abre a partitura', motif: 'clef' },
      { label: 'Triângulo', fact: 'Instrumento de metal de som agudo e limpo', motif: 'triangle_inst' },
      { label: 'Kalimba', fact: 'Pequeno piano de polegar com som relaxante', motif: 'kalimba' },
      { label: 'Ondas Sonoras', fact: 'Vibrações invisíveis que viajam pelo ar', motif: 'waves' },
    ]),
  },
  plantas: {
    id: 'plantas',
    name: 'Plantas e Girassol',
    shortDesc: 'Girassóis, brotos, cactos e jardinagem',
    surfaceBg: '#FBF1CF',
    borderTint: '#E8D59B',
    accentHex: '#946F18',
    items: makeItems('planta', [
      { label: 'Girassol', fact: 'Acompanha a luz do sol durante o dia', motif: 'sunflower' },
      { label: 'Broto Verde', fact: 'Primeira folhinha que nasce da semente', motif: 'sprout' },
      { label: 'Regador', fact: 'Leva água na medida certa para a terra', motif: 'watering_can' },
      { label: 'Cacto Florido', fact: 'Guarda água por dentro e dá flores delicadas', motif: 'cactus' },
      { label: 'Flor de Lótus', fact: 'Abre suas pétalas flutuando sobre a água calma', motif: 'lotus' },
      { label: 'Vasinho de Barro', fact: 'Casa firme e respirável para as raízes', motif: 'pot' },
      { label: 'Semente', fact: 'Guarda uma planta inteira esperando água e terra', motif: 'seed' },
      { label: 'Folha de Trevo', fact: 'Folhinhas macias que crescem em grupos', motif: 'clover' },
      { label: 'Tulipa Pastel', fact: 'Flor em forma de taça suave na primavera', motif: 'tulip' },
      { label: 'Lavanda', fact: 'Tem cheiro calmante e florzinhas roxas', motif: 'lavender' },
      { label: 'Pazinha de Jardim', fact: 'Ajuda a afofar a terra sem machucar a raiz', motif: 'trowel' },
      { label: 'Borboleta do Jardim', fact: 'Visita as flores levando pólen colorido', motif: 'butterfly' },
      { label: 'Raiz Forte', fact: 'Segura a planta na terra e bebe nutrientes', motif: 'root' },
      { label: 'Sol da Manhã', fact: 'Ajuda as folhas a crescerem saudáveis', motif: 'sun' },
      { label: 'Margarida', fact: 'Pétalas brancas ao redor do miolo amarelo', motif: 'daisy' },
    ]),
  },
  flores: {
    id: 'flores',
    name: 'Flores',
    shortDesc: 'Pétalas coloridas, jardim florido e borboletas',
    surfaceBg: '#FCE4EC',
    borderTint: '#EAC0CE',
    accentHex: '#B14D6C',
    items: makeItems('flores', [
      { label: 'Flor de Cerejeira', fact: 'Pétalas cor-de-rosa que voam suavemente no vento', motif: 'cherry_blossom' },
      { label: 'Tulipa Pastel', fact: 'Cresce de um bulbo e forma uma taça colorida', motif: 'tulip' },
      { label: 'Margarida Alegre', fact: 'Tem muitas pétalas branquinhas e miolo dourado', motif: 'daisy' },
      { label: 'Girassol', fact: 'Vira sua flor amarela na direção do sol', motif: 'sunflower' },
      { label: 'Lavanda Lilás', fact: 'Tem aroma suave usado para relaxar à noite', motif: 'lavender' },
      { label: 'Rosa Macia', fact: 'Pétalas em camadas que se abrem devagar', motif: 'rose' },
      { label: 'Borboleta Rosa', fact: 'Pousa nas flores para beber néctar doce', motif: 'butterfly' },
      { label: 'Abelha Amiga', fact: 'Ajuda as flores a formarem novas sementes', motif: 'bee' },
      { label: 'Folhinha Verde', fact: 'Protege o botão da flor antes de abrir', motif: 'leaf' },
      { label: 'Regador de Jardim', fact: 'Traz gotinhas frescas para o canteiro', motif: 'watering_can' },
      { label: 'Lótus Serena', fact: 'Floresce limpa sobre a superfície do lago', motif: 'lotus' },
      { label: 'Hortênsia Azul', fact: 'Forma buquês redondos cheios de florzinhas', motif: 'hydrangea' },
      { label: 'Semente Mágica', fact: 'Espera o solo fofo e a água para brotar', motif: 'sprout' },
      { label: 'Raio de Sol', fact: 'Aquece o jardim florido todas as manhãs', motif: 'sun' },
      { label: 'Vaso Florido', fact: 'Enfeita a janela com cores da primavera', motif: 'flower' },
    ]),
  },
  personalizado: {
    id: 'personalizado',
    name: 'Tema Personalizado',
    shortDesc: 'Adaptado ao interesse especial da criança',
    surfaceBg: '#FBE6D4',
    borderTint: '#E9C5A8',
    accentHex: '#C96D3B',
    items: makeItems('custom', [
      { label: 'Estrela Guia', fact: 'Cada criança brilha no seu próprio ritmo', motif: 'star' },
      { label: 'Girassol Amigo', fact: 'Busca a luz com calma e constância', motif: 'sunflower' },
      { label: 'Raposa Curiosa', fact: 'Observa os detalhes com atenção serena', motif: 'fox' },
      { label: 'Foguete Explorador', fact: 'Viaja por ideias criativas sem pressa', motif: 'rocket' },
      { label: 'Nota Suave', fact: 'Ritmo tranquilo ajuda o corpo a relaxar', motif: 'note' },
      { label: 'Broto Novo', fact: 'Pequenos passos diários trazem grandes conquistas', motif: 'sprout' },
      { label: 'Lua Serena', fact: 'Momentos de pausa são essenciais para aprender', motif: 'moon' },
      { label: 'Tartaruga Calma', fact: 'Ir devagar ajuda a perceber cada caminho', motif: 'turtle' },
      { label: 'Nuvem Macia', fact: 'Respirar fundo deixa a mente mais leve', motif: 'cloud' },
      { label: 'Árvore Firme', fact: 'Raízes fortes dão segurança para tentar de novo', motif: 'tree' },
      { label: 'Coruja Sábia', fact: 'Presta atenção aos padrões ao redor', motif: 'owl' },
      { label: 'Flor Silvestre', fact: 'Cada cor e forma tem sua beleza única', motif: 'flower' },
      { label: 'Saturno', fact: 'Anéis girando em equilíbrio constante', motif: 'saturn' },
      { label: 'Violão', fact: 'Tocar notas suaves acalma o coração', motif: 'guitar' },
      { label: 'Baleia', fact: 'Nada em águas profundas com tranquilidade', motif: 'whale' },
    ]),
  },
};

export function getActiveThemeMeta(
  themes: HyperfocusThemeId[],
  customThemeName: string,
  overrideTheme?: HyperfocusThemeId
): HyperfocusThemeMeta {
  const chosenId = overrideTheme || themes[0] || 'animais';
  const base = HYPERFOCUS_THEMES[chosenId] || HYPERFOCUS_THEMES.animais;
  if (chosenId === 'personalizado' && customThemeName.trim()) {
    const clean = customThemeName.trim();
    return {
      ...base,
      name: clean,
      items: base.items.map((item, idx) => ({
        ...item,
        label: idx === 0 ? clean : `${clean} · ${item.label}`,
      })),
    };
  }
  return base;
}
