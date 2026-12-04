import React from 'react';
import { Check, Hand } from 'lucide-react';
import { SensorySensitivityId } from '../../types/app';
import { soundEngine } from '../../utils/soundEngine';

interface TactileGuideGameProps {
  age: number;
  sensitivities: SensorySensitivityId[];
  checkedIds: string[];
  onToggleChecked: (id: string) => void;
}

interface TactileCard {
  id: string;
  title: string;
  material: string;
  steps: string[];
  gentleTip: string;
  bg: string;
}

const TACTILE_CARDS: TactileCard[] = [
  {
    id: 'massinha',
    title: 'Massinha Caseira Morna',
    material: 'Farinha, água, um fio de óleo e corante alimentício suave',
    steps: [
      'Aperte devagar com as duas mãos para aquecer.',
      'Faça cobrinhas compridas e caracóis na mesa.',
      'Carimbe formas de bichinhos ou folhas na massa.',
    ],
    gentleTip: 'Se a criança não gostar de sujar as mãos, coloque a massinha dentro de um saquinho bem fechado para apertar por fora.',
    bg: '#FBE6D4',
  },
  {
    id: 'areia',
    title: 'Bandeja de Areia ou Fubá',
    material: 'Uma assadeira rasa com fubá, aveia fina ou areia cinética',
    steps: [
      'Desenhe linhas calmas com um pincel largo ou graveto liso.',
      'Esconda 3 pecinhas pequenas para descobrir devagar.',
      'Alise tudo no final como se fosse uma praia tranquila.',
    ],
    gentleTip: 'Comece deixando a criança tocar primeiro com um pincel ou colher antes de usar os dedos.',
    bg: '#FBF1CF',
  },
  {
    id: 'caixa_texturas',
    title: 'Caixa de Texturas Surpresa',
    material: 'Algodão, esponja macia, tecido acetinado, pedrinha lisa e folha seca',
    steps: [
      'Apresente cada textura aberta na mesa antes de colocar na caixa.',
      'Separe em dois grupos: "macio" e "lisinho".',
      'Com os olhos abertos ou fechados (se for confortável), tente adivinhar qual objeto pegou.',
    ],
    gentleTip: 'Nunca force texturas ásperas se causarem desconforto; respeitar o limite fortalece a confiança.',
    bg: '#E1EFE4',
  },
  {
    id: 'garrafa_calma',
    title: 'Garrafa Sensorial da Calma',
    material: 'Garrafa plástica transparente, água, óleo de cozinha ou glicerina e estrelinhas',
    steps: [
      'Vire a garrafa devagar de ponta-cabeça.',
      'Acompanhe com os olhos o movimento lento até tudo pousar no fundo.',
      'Use nos momentos em que o corpo precisar desacelerar.',
    ],
    gentleTip: 'Excelente opção sem contato direto com texturas grudentas ou molhadas.',
    bg: '#E0EEF8',
  },
];

export const TactileGuideGame: React.FC<TactileGuideGameProps> = ({
  age,
  sensitivities,
  checkedIds,
  onToggleChecked,
}) => {
  const hasTactileSensitivity =
    sensitivities.includes('texturas') || sensitivities.includes('toque');

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 items-center gap-5 rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-5 md:grid-cols-12">
        <div className="md:col-span-7">
          <h3 className="font-display text-xl font-bold text-[#2B2830]">
            Guia de Exploração Tátil (Para fazer fora da tela)
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5C5763]">
            Cartões visuais simples para explorar sensações táteis em casa com materiais acessíveis.
            {hasTactileSensitivity &&
              ' Como vocês indicaram sensibilidade a texturas, destacamos formas de aproximação sem forçar o toque direto.'}
          </p>
          <p className="mt-2 text-xs font-semibold text-[#6A4FA3]">
            Adaptado para {age} anos · Toque no botão de cada cartão quando experimentarem juntos.
          </p>
        </div>
        <div className="overflow-hidden rounded-xl md:col-span-5">
          <img
            src="/src/assets/images/sensory_calm_corner_1795548038127.jpg"
            alt="Materiais táteis suaves sobre mesa de madeira: blocos pastéis, massinha, girassol e xilofone"
            referrerPolicy="no-referrer"
            className="h-40 w-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {TACTILE_CARDS.map((card) => {
          const checked = checkedIds.includes(card.id);
          return (
            <div
              key={card.id}
              style={{ backgroundColor: card.bg }}
              className="flex flex-col justify-between rounded-2xl border border-[#E5DFD5] p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-display text-lg font-bold text-[#2B2830]">{card.title}</h4>
                  <Hand className="h-5 w-5 shrink-0 text-[#5C5763]" />
                </div>
                <p className="mt-1 text-xs font-semibold text-[#5C5763]">
                  Materiais: {card.material}
                </p>

                <ol className="mt-3 space-y-1.5 text-sm text-[#2B2830] list-decimal pl-4">
                  {card.steps.map((st, idx) => (
                    <li key={idx}>{st}</li>
                  ))}
                </ol>

                <p className="mt-3 rounded-xl bg-white/75 p-3 text-xs leading-relaxed text-[#45404B]">
                  Dica gentil: {card.gentleTip}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playMatch();
                  onToggleChecked(card.id);
                }}
                className={`mt-4 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer ${
                  checked ? 'bg-[#37784C] text-white' : 'bg-white text-[#2B2830] hover:bg-[#FAF7F2]'
                }`}
              >
                <Check className="h-4 w-4" />
                <span>{checked ? 'Experimentamos hoje!' : 'Marcar como feito'}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
