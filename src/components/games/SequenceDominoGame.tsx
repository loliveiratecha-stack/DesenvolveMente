import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { HyperfocusThemeMeta, ThemeItem } from '../../data/themes';
import { ThemeIllustration } from '../ThemeIllustration';
import { soundEngine } from '../../utils/soundEngine';

interface SequenceDominoGameProps {
  age: number;
  theme: HyperfocusThemeMeta;
  onComplete: () => void;
}

export const SequenceDominoGame: React.FC<SequenceDominoGameProps> = ({
  age,
  theme,
  onComplete,
}) => {
  const [round, setRound] = useState(0);
  const [feedback, setFeedback] = useState<string>('');
  const [done, setDone] = useState(false);

  // Age 11 planning steps state
  const [orderedSteps, setOrderedSteps] = useState<string[]>([]);

  const items = theme.items;

  // Build age-specific puzzle prompt
  const challenge = useMemo(() => {
    const offset = round % 5;
    const a = items[offset];
    const b = items[(offset + 1) % items.length];
    const c = items[(offset + 2) % items.length];
    const d = items[(offset + 3) % items.length];

    if (age === 3) {
      return {
        title: 'Encaixe Igual (Par Visual)',
        prompt: `Toque na figura igual a ${a.label}:`,
        sequence: [a],
        answer: a,
        options: [a, b],
      };
    }
    if (age === 4) {
      return {
        title: 'Sequência Alternada (2 elementos)',
        prompt: 'Qual figura continua a fileira?',
        sequence: [a, b, a],
        answer: b,
        options: [b, a, c],
      };
    }
    if (age === 5) {
      return {
        title: 'Dominó Visual Simples',
        prompt: `A ponta do dominó termina em ${b.label}. Qual peça encaixa ao lado?`,
        sequence: [a, b],
        answer: b,
        options: [b, c, d],
        isDomino: true,
      };
    }
    if (age === 6) {
      return {
        title: 'Padrão de 3 Elementos',
        prompt: 'Observe a ordem (1, 2, 3) e complete o último espaço:',
        sequence: [a, b, c, a, b],
        answer: c,
        options: [c, a, b],
      };
    }
    if (age === 7) {
      return {
        title: 'Dominó de Associação Lógica',
        prompt: `Complete o par lógico da curiosidade: "${b.fact}"`,
        sequence: [a, b],
        answer: b,
        options: [b, c, d],
        isDomino: true,
      };
    }
    if (age === 8) {
      return {
        title: 'Sequência Lógica de 4 Passos',
        prompt: 'Descubra qual item fecha o ciclo de 4 passos:',
        sequence: [a, b, c, d, a, b, c],
        answer: d,
        options: [d, a, b, c],
      };
    }
    if (age === 9) {
      return {
        title: 'Padrão de Simetria no Espelho',
        prompt: 'O lado esquerdo reflete o direito como um espelho. Qual figura completa o espelho?',
        sequence: [a, b, c, c, b],
        answer: a,
        options: [a, b, c, d],
      };
    }
    if (age === 10) {
      return {
        title: 'Matriz Lógica 3×3',
        prompt: 'Cada linha tem os mesmos 3 itens em ordens diferentes. Qual falta no canto direito?',
        sequence: [a, b, c, b, c, a, c, a],
        answer: b,
        options: [b, a, c, d],
        isMatrix: true,
      };
    }
    if (age === 11) {
      const steps = [
        `1. Preparar o material de ${theme.name}`,
        `2. Observar ${a.label} com atenção`,
        `3. Comparar com ${b.label}`,
        `4. Registrar a descoberta`,
        `5. Guardar tudo com calma`,
      ];
      return {
        title: 'Planejamento em Etapas',
        prompt: 'Toque nos passos na ordem certa do começo ao fim:',
        sequence: [] as ThemeItem[],
        answer: a,
        options: [a, b, c],
        planningSteps: steps,
      };
    }
    // Age 12: visual logic deduction riddle
    return {
      title: 'Enigma Lógico Visual',
      prompt: `Pista 1: Não é ${a.label}. Pista 2: Vem logo depois de ${b.label} na sequência. Quem está na posição secreta?`,
      sequence: [a, b, c, d],
      answer: c,
      options: [a, b, c, d],
    };
  }, [age, items, round, theme.name]);

  const handleOptionPick = (chosen: ThemeItem) => {
    soundEngine.playSoftClick();
    if (chosen.id === challenge.answer.id) {
      soundEngine.playSuccess();
      setFeedback(`Acertou! ${chosen.label} completa o padrão direitinho.`);
      setDone(true);
      onComplete();
    } else {
      setFeedback('Quase lá! Observe o ritmo das figuras com calma e tente outra opção.');
    }
  };

  const handlePlanningStep = (stepText: string) => {
    if (!challenge.planningSteps) return;
    soundEngine.playSoftClick();
    const nextIdx = orderedSteps.length;
    if (challenge.planningSteps[nextIdx] === stepText) {
      const next = [...orderedSteps, stepText];
      setOrderedSteps(next);
      setFeedback('Ótima organização!');
      if (next.length === challenge.planningSteps.length) {
        setDone(true);
        soundEngine.playSuccess();
        onComplete();
      }
    } else {
      setFeedback('Pense no que precisa acontecer antes deste passo.');
    }
  };

  const nextRound = () => {
    soundEngine.playSoftClick();
    setRound((r) => r + 1);
    setFeedback('');
    setDone(false);
    setOrderedSteps([]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#2B2830]">
            {challenge.title} · {theme.name}
          </h3>
          <p className="text-sm text-[#5C5763]">Nível {age} anos · {challenge.prompt}</p>
        </div>

        <button
          type="button"
          onClick={nextRound}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F3EFE8] px-4 py-2.5 text-sm font-semibold text-[#2B2830] hover:bg-[#E7E0D4] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Novo desafio</span>
        </button>
      </div>

      {/* Planning mode for Age 11 */}
      {challenge.planningSteps ? (
        <div className="space-y-4 rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-5">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {[...challenge.planningSteps]
              .sort((x, y) => x.length - y.length)
              .map((stepText) => {
                const picked = orderedSteps.includes(stepText);
                return (
                  <button
                    key={stepText}
                    type="button"
                    disabled={picked}
                    onClick={() => handlePlanningStep(stepText)}
                    className={`rounded-xl border p-4 text-left text-sm font-semibold transition-colors cursor-pointer ${
                      picked
                        ? 'border-[#37784C] bg-[#E1EFE4] text-[#225232]'
                        : 'border-[#E5DFD5] bg-white text-[#2B2830] hover:bg-[#F3EFE8]'
                    }`}
                  >
                    {stepText}
                  </button>
                );
              })}
          </div>
          {orderedSteps.length > 0 && (
            <div className="rounded-xl bg-white p-4 border border-[#E5DFD5]">
              <p className="text-xs font-semibold text-[#5C5763]">Plano montado até agora:</p>
              <ol className="mt-2 space-y-1 text-sm text-[#2B2830]">
                {orderedSteps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Pattern display */}
          <div
            className={`rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-5 ${
              challenge.isMatrix ? 'grid grid-cols-3 max-w-md mx-auto gap-3' : 'flex flex-wrap items-center justify-center gap-3'
            }`}
          >
            {challenge.sequence.map((item, idx) => (
              <div
                key={`${item.id}_${idx}`}
                className="flex flex-col items-center rounded-2xl border border-[#E5DFD5] bg-white p-3 min-w-[82px]"
              >
                <ThemeIllustration motif={item.motif} accentColor={item.accentColor} size={46} />
                <span className="mt-1 text-xs font-semibold text-[#2B2830]">{item.label}</span>
              </div>
            ))}
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#6A4FA3] bg-[#ECE5F8]/50 p-3 min-w-[82px] min-h-[88px]">
              {done ? (
                <>
                  <ThemeIllustration
                    motif={challenge.answer.motif}
                    accentColor={challenge.answer.accentColor}
                    size={46}
                  />
                  <span className="mt-1 text-xs font-semibold text-[#2B2830]">
                    {challenge.answer.label}
                  </span>
                </>
              ) : (
                <span className="font-display text-2xl font-bold text-[#6A4FA3]">?</span>
              )}
            </div>
          </div>

          {/* Options */}
          <div>
            <p className="mb-3 text-sm font-semibold text-[#2B2830] text-center">
              Escolha a peça que completa:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {challenge.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={done}
                  onClick={() => handleOptionPick(opt)}
                  className="flex flex-col items-center rounded-2xl border border-[#DDD5C7] bg-white px-5 py-4 hover:border-[#6A4FA3] hover:bg-[#ECE5F8]/40 transition-colors cursor-pointer min-w-[110px]"
                >
                  <ThemeIllustration motif={opt.motif} accentColor={opt.accentColor} size={52} />
                  <span className="mt-2 text-sm font-semibold text-[#2B2830]">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {feedback && (
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl px-5 py-4 text-sm font-semibold ${
            done ? 'bg-[#E1EFE4] text-[#225232]' : 'bg-[#FBF1CF] text-[#6F5210]'
          }`}
        >
          <div className="flex items-center gap-2">
            {done && <CheckCircle2 className="h-5 w-5 shrink-0" />}
            <span>{feedback}</span>
          </div>
          {done && (
            <button
              type="button"
              onClick={nextRound}
              className="rounded-xl bg-[#37784C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2E6540] cursor-pointer"
            >
              Próximo
            </button>
          )}
        </div>
      )}
    </div>
  );
};
