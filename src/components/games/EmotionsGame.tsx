import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { HyperfocusThemeMeta } from '../../data/themes';
import { EmotionFaceSVG } from '../ThemeIllustration';
import { soundEngine } from '../../utils/soundEngine';

interface EmotionsGameProps {
  age: number;
  theme: HyperfocusThemeMeta;
  onComplete: () => void;
}

type EmotionKey = 'alegre' | 'triste' | 'bravo' | 'sono' | 'ansioso' | 'orgulho' | 'alivio' | 'frustracao';

interface EmotionScenario {
  prompt: string;
  target: EmotionKey;
  options: Array<{ key: EmotionKey; label: string }>;
  helpStrategy?: string;
}

interface AssertiveScenario {
  situation: string;
  choices: Array<{ text: string; isAssertive: boolean; explanation: string }>;
}

const EMOTION_LABELS: Record<EmotionKey, string> = {
  alegre: 'Alegre',
  triste: 'Triste',
  bravo: 'Bravo',
  sono: 'Com sono',
  ansioso: 'Ansioso',
  orgulho: 'Com orgulho',
  alivio: 'Aliviado',
  frustracao: 'Frustrado',
};

export const EmotionsGame: React.FC<EmotionsGameProps> = ({ age, theme, onComplete }) => {
  const [step, setStep] = useState(0);
  const [turn, setTurn] = useState<'minha' | 'sua'>('minha');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [strategyChosen, setStrategyChosen] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string>('');
  const [solved, setSolved] = useState(false);

  const scenarios = useMemo<EmotionScenario[]>(() => {
    const hero = theme.items[0].label;

    if (age === 3) {
      return [
        {
          prompt: `Toque no rostinho que está ALEGRE hoje:`,
          target: 'alegre',
          options: [
            { key: 'alegre', label: 'Alegre' },
            { key: 'triste', label: 'Triste' },
            { key: 'bravo', label: 'Bravo' },
            { key: 'sono', label: 'Com sono' },
          ],
        },
        {
          prompt: `Qual rostinho mostra que está COM SONO?`,
          target: 'sono',
          options: [
            { key: 'alegre', label: 'Alegre' },
            { key: 'sono', label: 'Com sono' },
            { key: 'bravo', label: 'Bravo' },
            { key: 'triste', label: 'Triste' },
          ],
        },
      ];
    }

    if (age <= 6) {
      return [
        {
          prompt: `O brinquedo favorito de ${hero} caiu e quebrou. Como ele se sente?`,
          target: 'triste',
          options: [
            { key: 'alegre', label: 'Alegre' },
            { key: 'triste', label: 'Triste' },
            { key: 'sono', label: 'Com sono' },
          ],
        },
        {
          prompt: `Chegou a hora da história sobre ${theme.name}! Qual é a emoção?`,
          target: 'alegre',
          options: [
            { key: 'bravo', label: 'Bravo' },
            { key: 'alegre', label: 'Alegre' },
            { key: 'triste', label: 'Triste' },
          ],
        },
      ];
    }

    if (age <= 8) {
      return [
        {
          prompt: `O som da sala ficou muito alto de repente e ${hero} tampou os ouvidos. O que está sentindo?`,
          target: 'bravo',
          options: [
            { key: 'alegre', label: 'Alegre' },
            { key: 'bravo', label: 'Irritado / Sobrecarregado' },
            { key: 'sono', label: 'Com sono' },
          ],
          helpStrategy: 'Pedir para ir a um canto silencioso ou usar abafador e respirar devagar.',
        },
        {
          prompt: `A fila para brincar demorou e a peça não encaixou na primeira tentativa.`,
          target: 'frustracao',
          options: [
            { key: 'frustracao', label: 'Frustrado' },
            { key: 'alivio', label: 'Aliviado' },
            { key: 'orgulho', label: 'Orgulhoso' },
          ],
          helpStrategy: 'Beber um gole de água, contar até 5 e pedir ajuda se precisar.',
        },
      ];
    }

    if (age === 9) {
      return [
        {
          prompt: `Você terminou um desafio difícil de ${theme.name} depois de tentar várias vezes!`,
          target: 'orgulho',
          options: [
            { key: 'orgulho', label: 'Orgulho' },
            { key: 'ansioso', label: 'Ansiedade' },
            { key: 'alivio', label: 'Alívio' },
            { key: 'frustracao', label: 'Frustração' },
          ],
        },
        {
          prompt: `Vai acontecer uma atividade nova na escola e você ainda não sabe como funciona.`,
          target: 'ansioso',
          options: [
            { key: 'ansioso', label: 'Ansiedade' },
            { key: 'alivio', label: 'Alívio' },
            { key: 'orgulho', label: 'Orgulho' },
            { key: 'alegre', label: 'Alegria' },
          ],
        },
      ];
    }

    // 10-11 years empathy & boundaries
    return [
      {
        prompt: `Um amigo queria conversar só sobre o jogo dele, mas outra criança precisava de silêncio para descansar. Como o amigo em silêncio se sentiu quando respeitaram o limite dele?`,
        target: 'alivio',
        options: [
          { key: 'alivio', label: 'Alívio e respeito' },
          { key: 'bravo', label: 'Raiva' },
          { key: 'ansioso', label: 'Ansiedade' },
        ],
      },
      {
        prompt: `Alguém riu quando ${hero} errou o passo da atividade. Que emoção aparece e qual limite podemos combinar?`,
        target: 'triste',
        options: [
          { key: 'triste', label: 'Tristeza / Desconforto' },
          { key: 'orgulho', label: 'Orgulho' },
          { key: 'sono', label: 'Sono' },
        ],
        helpStrategy: 'Dizer com firmeza calma: "Eu não gosto quando riem de mim. Estou aprendendo no meu ritmo."',
      },
    ];
  }, [age, theme]);

  const assertiveScenarios12: AssertiveScenario[] = useMemo(
    () => [
      {
        situation:
          'O passeio combinado foi cancelado por causa da chuva forte. O imprevisto gera desconforto. Qual fala comunica seus limites com assertividade?',
        choices: [
          {
            text: '"Fiquei bem frustrado com a mudança de planos. Preciso de 5 minutos quieto e depois podemos escolher outra atividade juntos."',
            isAssertive: true,
            explanation: 'Perfeito! Você nomeou o sentimento, pediu um tempo de autorregulação e propôs uma saída.',
          },
          {
            text: '"Tanto faz, não ligo para nada." (guardar tudo sem falar o que sente)',
            isAssertive: false,
            explanation: 'Guardar o desconforto pode acumular tensão. Expressar o que precisa ajuda os outros a entenderem você.',
          },
          {
            text: 'Gritar e jogar os objetos da mesa.',
            isAssertive: false,
            explanation: 'Sentir raiva é normal, mas machucar ou quebrar coisas não resolve o imprevisto. Vamos buscar calma primeiro.',
          },
        ],
      },
      {
        situation:
          'Um colega está falando muito alto perto de você e o som está incomodando bastante.',
        choices: [
          {
            text: '"Ei, minha audição é sensível e esse volume está me incomodando. Podemos falar mais baixo ou vou sentar ali um pouco?"',
            isAssertive: true,
            explanation: 'Excelente comunicação assertiva: explicou sua necessidade sem ofender ninguém.',
          },
          {
            text: 'Tapar os ouvidos e sair correndo sem explicar para o adulto ou amigo.',
            isAssertive: false,
            explanation: 'Se precisar sair é válido, mas avisar com poucas palavras ajuda o grupo a cuidar do ambiente.',
          },
        ],
      },
    ],
    []
  );

  const currentScenario = scenarios[step % scenarios.length];
  const currentAssertive = assertiveScenarios12[step % assertiveScenarios12.length];

  const handlePickEmotion = (key: EmotionKey) => {
    soundEngine.playSoftClick();
    setSelectedKey(key);
    if (key === currentScenario.target) {
      soundEngine.playSuccess();
      setSolved(true);
      setFeedback(`Isso mesmo! Esse rostinho mostra "${EMOTION_LABELS[key]}". Todas as emoções têm lugar aqui.`);
      if (!currentScenario.helpStrategy) {
        onComplete();
      }
    } else {
      setFeedback('Olhe com carinho para os olhos e a boca do desenho e tente outro rostinho.');
    }
  };

  const handlePickStrategy = (text: string) => {
    soundEngine.playSuccess();
    setStrategyChosen(text);
    onComplete();
  };

  const handleAssertivePick = (choice: AssertiveScenario['choices'][number]) => {
    soundEngine.playSoftClick();
    setSelectedKey(choice.text);
    setFeedback(choice.explanation);
    if (choice.isAssertive) {
      soundEngine.playSuccess();
      setSolved(true);
      onComplete();
    }
  };

  const nextPrompt = () => {
    soundEngine.playSoftClick();
    setStep((s) => s + 1);
    setSelectedKey(null);
    setStrategyChosen(null);
    setFeedback('');
    setSolved(false);
    setTurn((t) => (t === 'minha' ? 'sua' : 'minha'));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#2B2830]">
            {age === 12 ? 'Simulador de Comunicação Assertiva e Imprevistos' : 'Jogo das Emoções'}
          </h3>
          <p className="text-sm text-[#5C5763]">
            Nível {age} anos · Sem julgamentos: todas as emoções merecem cuidado.
          </p>
        </div>

        <button
          type="button"
          onClick={nextPrompt}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F3EFE8] px-4 py-2.5 text-sm font-semibold text-[#2B2830] hover:bg-[#E7E0D4] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Próxima situação</span>
        </button>
      </div>

      {/* Turn indicator for age 4 */}
      {age === 4 && (
        <div className="flex items-center justify-center gap-3 rounded-2xl bg-[#ECE5F8] p-3">
          <button
            type="button"
            onClick={() => setTurn('minha')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer ${
              turn === 'minha' ? 'bg-[#6A4FA3] text-white' : 'bg-white text-[#2B2830]'
            }`}
          >
            Minha vez
          </button>
          <button
            type="button"
            onClick={() => setTurn('sua')}
            className={`rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer ${
              turn === 'sua' ? 'bg-[#6A4FA3] text-white' : 'bg-white text-[#2B2830]'
            }`}
          >
            Sua vez (Responsável)
          </button>
        </div>
      )}

      {age === 12 ? (
        <div className="space-y-4 rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-6">
          <p className="text-base font-semibold text-[#2B2830] leading-relaxed">
            {currentAssertive.situation}
          </p>
          <div className="space-y-3">
            {currentAssertive.choices.map((c) => {
              const isSelected = selectedKey === c.text;
              return (
                <button
                  key={c.text}
                  type="button"
                  onClick={() => handleAssertivePick(c)}
                  className={`w-full rounded-2xl border p-4 text-left text-sm leading-relaxed transition-colors cursor-pointer ${
                    isSelected
                      ? c.isAssertive
                        ? 'border-[#37784C] bg-[#E1EFE4] text-[#225232]'
                        : 'border-[#C96D3B] bg-[#FBE6D4] text-[#7A3F1D]'
                      : 'border-[#E5DFD5] bg-white text-[#2B2830] hover:bg-[#F3EFE8]'
                  }`}
                >
                  {c.text}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-5 rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-6">
          <p className="text-base font-semibold text-[#2B2830] text-center max-w-xl mx-auto">
            {currentScenario.prompt}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {currentScenario.options.map((opt) => {
              const active = selectedKey === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handlePickEmotion(opt.key)}
                  className={`flex flex-col items-center rounded-2xl border p-4 transition-transform hover:-translate-y-0.5 cursor-pointer min-w-[130px] ${
                    active && solved
                      ? 'border-[#37784C] bg-[#E1EFE4]'
                      : active
                      ? 'border-[#C96D3B] bg-[#FBE6D4]'
                      : 'border-[#E5DFD5] bg-white hover:bg-[#F3EFE8]'
                  }`}
                >
                  <EmotionFaceSVG emotion={opt.key} size={72} />
                  <span className="mt-2.5 text-sm font-semibold text-[#2B2830]">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {solved && currentScenario.helpStrategy && (
            <div className="rounded-2xl border border-[#D8D0C4] bg-white p-5 space-y-3">
              <p className="text-sm font-semibold text-[#2B2830]">
                O que pode ajudar o corpo a se acalmar agora?
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  currentScenario.helpStrategy,
                  'Respirar devagar contando 3 segundos para puxar e 3 para soltar o ar.',
                ].map((strat) => (
                  <button
                    key={strat}
                    type="button"
                    onClick={() => handlePickStrategy(strat)}
                    className={`rounded-xl border p-3.5 text-left text-sm cursor-pointer ${
                      strategyChosen === strat
                        ? 'border-[#37784C] bg-[#E1EFE4] font-semibold text-[#225232]'
                        : 'border-[#E5DFD5] bg-[#FAF7F2] hover:bg-[#F3EFE8] text-[#2B2830]'
                    }`}
                  >
                    {strat}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {feedback && (
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl px-5 py-4 text-sm font-semibold ${
            solved ? 'bg-[#E1EFE4] text-[#225232]' : 'bg-[#FBF1CF] text-[#6F5210]'
          }`}
        >
          <div className="flex items-center gap-2">
            {solved && <CheckCircle2 className="h-5 w-5 shrink-0" />}
            <span>{feedback}</span>
          </div>
          {solved && (
            <button
              type="button"
              onClick={nextPrompt}
              className="rounded-xl bg-[#37784C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2E6540] cursor-pointer"
            >
              Continuar
            </button>
          )}
        </div>
      )}
    </div>
  );
};
