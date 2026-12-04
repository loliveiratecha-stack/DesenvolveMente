import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, RotateCcw } from 'lucide-react';
import { HyperfocusThemeMeta } from '../../data/themes';
import { soundEngine } from '../../utils/soundEngine';

interface MotorCircuitGameProps {
  age: number;
  theme: HyperfocusThemeMeta;
  onComplete: () => void;
}

interface CircuitStep {
  id: string;
  direction: 'frente' | 'esquerda' | 'direita' | 'equilibrio' | 'salto';
  title: string;
  detail: string;
}

export const MotorCircuitGame: React.FC<MotorCircuitGameProps> = ({ age, theme, onComplete }) => {
  const stepCount = useMemo(() => {
    if (age <= 5) return 3;
    if (age <= 8) return 4;
    return 5;
  }, [age]);

  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const steps = useMemo<CircuitStep[]>(() => {
    const hero = theme.items[0].label;
    const all: CircuitStep[] = [
      {
        id: 's1',
        direction: 'frente',
        title: 'Passo 1 · Caminhar em linha reta',
        detail: `Dê 4 passos calmos para frente seguindo as pegadas imaginárias de ${hero}.`,
      },
      {
        id: 's2',
        direction: 'equilibrio',
        title: 'Passo 2 · Equilíbrio na ponte',
        detail: 'Abra os braços devagar como asas e fique firme por 3 segundos em cima de uma fita ou linha do piso.',
      },
      {
        id: 's3',
        direction: 'salto',
        title: 'Passo 3 · Pulo macio de dois pés',
        detail: 'Dê 2 saltinhos suaves dentro de uma almofada ou tapete sem fazer barulho forte.',
      },
      {
        id: 's4',
        direction: 'direita',
        title: 'Passo 4 · Virar para a direita com calma',
        detail: 'Gire o corpo para o lado direito e dê 3 passos laterais.',
      },
      {
        id: 's5',
        direction: 'esquerda',
        title: 'Passo 5 · Cruzamento e respiração final',
        detail: 'Vire para a esquerda, toque cada mão no joelho contrário e respire fundo para encerrar.',
      },
    ];
    return all.slice(0, stepCount);
  }, [stepCount, theme.items]);

  const renderDirIcon = (dir: CircuitStep['direction']) => {
    switch (dir) {
      case 'frente':
        return <ArrowUp className="h-6 w-6 text-[#37784C]" />;
      case 'esquerda':
        return <ArrowLeft className="h-6 w-6 text-[#6A4FA3]" />;
      case 'direita':
        return <ArrowRight className="h-6 w-6 text-[#C96D3B]" />;
      case 'salto':
        return <ArrowDown className="h-6 w-6 text-[#2F6E9C]" />;
      default:
        return <ArrowUp className="h-6 w-6 text-[#946F18]" />;
    }
  };

  const toggleStep = (id: string) => {
    soundEngine.playMatch();
    setCompletedSteps((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      if (next.length === steps.length) {
        soundEngine.playSuccess();
        onComplete();
      }
      return next;
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#2B2830]">
            Circuito Motor · Missão {theme.name}
          </h3>
          <p className="text-sm text-[#5C5763]">
            Nível {age} anos · {stepCount} etapas em sequência para praticar equilíbrio e direção no
            chão de casa.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            setCompletedSteps([]);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F3EFE8] px-4 py-2.5 text-sm font-semibold text-[#2B2830] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reiniciar circuito</span>
        </button>
      </div>

      <div className="space-y-3">
        {steps.map((st) => {
          const done = completedSteps.includes(st.id);
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => toggleStep(st.id)}
              className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                done
                  ? 'border-[#89BD97] bg-[#E1EFE4]'
                  : 'border-[#E5DFD5] bg-[#FAF7F2] hover:bg-[#F3EFE8]'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border border-[#E5DFD5]">
                  {renderDirIcon(st.direction)}
                </div>
                <div>
                  <p className="font-display text-base font-bold text-[#2B2830]">{st.title}</p>
                  <p className="mt-0.5 text-sm text-[#5C5763]">{st.detail}</p>
                </div>
              </div>

              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                  done ? 'bg-[#37784C] text-white' : 'border border-[#CCC4B8] bg-white'
                }`}
              >
                {done && <Check className="h-5 w-5" />}
              </span>
            </button>
          );
        })}
      </div>

      {completedSteps.length === steps.length && (
        <div className="rounded-2xl bg-[#E1EFE4] p-4 text-sm font-semibold text-[#225232]">
          Circuito completo! Movimentos organizados com equilíbrio e sem pressa.
        </div>
      )}
    </div>
  );
};
