import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, CheckCircle2, Sun, Moon } from 'lucide-react';
import { HyperfocusThemeMeta } from '../../data/themes';
import { soundEngine } from '../../utils/soundEngine';

interface StatuePauseGameProps {
  age: number;
  theme: HyperfocusThemeMeta;
  onComplete: () => void;
}

interface CueCard {
  label: string;
  instruction: string;
  bg: string;
  text: string;
  icon?: 'sun' | 'moon' | 'pause' | 'play';
}

export const StatuePauseGame: React.FC<StatuePauseGameProps> = ({ age, theme, onComplete }) => {
  const [autoRunning, setAutoRunning] = useState(false);
  const [cueIndex, setCueIndex] = useState(0);
  const [balanceSeconds, setBalanceSeconds] = useState(0);
  const [roundsDone, setRoundsDone] = useState(0);

  // Age 8 & 11-12 inverted command check
  const [invertedFeedback, setInvertedFeedback] = useState('');

  const cues = useMemo<CueCard[]>(() => {
    const hero = theme.items[0].label;
    if (age <= 3) {
      return [
        { label: 'MEXER DEVAGAR', instruction: `Balance os braços bem macio como ${hero}.`, bg: '#E1EFE4', text: '#225232', icon: 'play' },
        { label: 'PARAR (ESTÁTUA)', instruction: 'Congelou! Respire fundo parado.', bg: '#ECE5F8', text: '#4E387E', icon: 'pause' },
      ];
    }
    if (age === 4) {
      return [
        { label: 'VIVO (Em pé)', instruction: 'Fique em pé bem alto como uma árvore.', bg: '#E1EFE4', text: '#225232', icon: 'play' },
        { label: 'MORTO (Agachar)', instruction: 'Agache devagar pertinho do chão.', bg: '#FBE6D4', text: '#7A3F1D', icon: 'pause' },
      ];
    }
    if (age <= 6) {
      return [
        { label: 'ANDAR EM CÂMERA LENTA', instruction: 'Dê passos suaves pelo espaço.', bg: '#E0EEF8', text: '#25577C', icon: 'play' },
        { label: 'ESTÁTUA DE EQUILÍBRIO (3s)', instruction: 'Segure um pé no ar ou na pontinha do pé por 3 segundos!', bg: '#FBF1CF', text: '#6F5210', icon: 'pause' },
      ];
    }
    if (age === 7) {
      return [
        { label: `POSE DE ${hero.toUpperCase()}`, instruction: 'Crie uma pose criativa do seu tema favorito.', bg: '#E1EFE4', text: '#225232', icon: 'play' },
        { label: 'PAUSA SILENCIOSA', instruction: 'Mantenha a pose firme e observe sua respiração.', bg: '#ECE5F8', text: '#4E387E', icon: 'pause' },
      ];
    }
    if (age === 8 || age >= 11) {
      return [
        { label: 'SOL', instruction: 'Regra invertida: quando aparecer SOL, fique PARADO como estátua!', bg: '#FBF1CF', text: '#6F5210', icon: 'sun' },
        { label: 'LUA', instruction: 'Regra invertida: quando aparecer LUA, dê uma PALMA SUAVE!', bg: '#ECE5F8', text: '#4E387E', icon: 'moon' },
      ];
    }
    // Age 9-10
    return [
      { label: '1. ALONGAR PARA O ALTO', instruction: 'Estique os braços devagar contando até 3.', bg: '#E0EEF8', text: '#25577C', icon: 'play' },
      { label: '2. PAUSA NO EQUILÍBRIO', instruction: 'Puxe o ar devagar e fique imóvel.', bg: '#ECE5F8', text: '#4E387E', icon: 'pause' },
      { label: '3. PASSO CRUZADO', instruction: 'Toque a mão direita no joelho esquerdo devagar.', bg: '#E1EFE4', text: '#225232', icon: 'play' },
      { label: '4. SOLTAR OS OMBROS', instruction: 'Abaixe os ombros e relaxe as mãos.', bg: '#FBE6D4', text: '#7A3F1D', icon: 'pause' },
    ];
  }, [age, theme]);

  const currentCue = cues[cueIndex % cues.length];

  useEffect(() => {
    if (!autoRunning) return;
    const interval = window.setInterval(() => {
      setCueIndex((prev) => {
        const next = (prev + 1) % cues.length;
        soundEngine.playGentleCue(next % 2 === 0);
        return next;
      });
      setRoundsDone((r) => {
        const updated = r + 1;
        if (updated >= 3) onComplete();
        return updated;
      });
    }, 4500);
    return () => window.clearInterval(interval);
  }, [autoRunning, cues.length, onComplete]);

  // 3-second calm balance counter for ages 5-6
  useEffect(() => {
    if (age < 5 || age > 6 || cueIndex % 2 !== 1) {
      setBalanceSeconds(0);
      return;
    }
    setBalanceSeconds(3);
    const t = window.setInterval(() => {
      setBalanceSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [age, cueIndex]);

  const handleInvertedAction = (action: 'parar' | 'palma') => {
    soundEngine.playSoftClick();
    const isSun = currentCue.icon === 'sun';
    const correct = (isSun && action === 'parar') || (!isSun && action === 'palma');
    if (correct) {
      soundEngine.playMatch();
      setInvertedFeedback('Excelente freio inibitório! Você pensou antes de agir.');
      setRoundsDone((r) => r + 1);
      onComplete();
    } else {
      setInvertedFeedback('Ops, o comando invertido enganou! Lembre: Sol = Parar, Lua = Palma.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#2B2830]">
            {age === 8 || age >= 11 ? 'Comando Invertido e Autocontrole' : 'Estátua e Pausa do Movimento'}
          </h3>
          <p className="text-sm text-[#5C5763]">
            Nível {age} anos · Treina a pausa antes da ação e a consciência do próprio corpo.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playSoftClick();
              setAutoRunning((r) => !r);
            }}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer ${
              autoRunning ? 'bg-[#F9DFDC] text-[#8E3A33]' : 'bg-[#37784C] text-white'
            }`}
          >
            {autoRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            <span>{autoRunning ? 'Pausar troca automática' : 'Troca automática calma'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setInvertedFeedback('');
              setCueIndex((i) => {
                const next = (i + 1) % cues.length;
                soundEngine.playGentleCue(next % 2 === 0);
                return next;
              });
              setRoundsDone((r) => r + 1);
              onComplete();
            }}
            className="rounded-xl bg-[#F3EFE8] px-4 py-2.5 text-sm font-semibold text-[#2B2830] hover:bg-[#E7E0D4] cursor-pointer"
          >
            Próximo comando
          </button>
        </div>
      </div>

      {/* Main visual cue */}
      <div
        style={{ backgroundColor: currentCue.bg, color: currentCue.text }}
        className="flex flex-col items-center justify-center rounded-3xl border border-[#E5DFD5] p-8 text-center transition-colors duration-300"
      >
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80">
          {currentCue.icon === 'sun' && <Sun className="h-9 w-9" />}
          {currentCue.icon === 'moon' && <Moon className="h-9 w-9" />}
          {currentCue.icon === 'pause' && <Pause className="h-9 w-9" />}
          {currentCue.icon === 'play' && <Play className="h-9 w-9" />}
        </div>
        <h4 className="font-display text-3xl font-bold tracking-tight">{currentCue.label}</h4>
        <p className="mt-2 max-w-md text-base font-medium opacity-90">{currentCue.instruction}</p>

        {age >= 5 && age <= 6 && cueIndex % 2 === 1 && (
          <div className="mt-4 rounded-xl bg-white/80 px-5 py-2 text-lg font-bold tabular-nums">
            {balanceSeconds > 0 ? `Equilíbrio: ${balanceSeconds}s` : 'Muito bem! Pode relaxar.'}
          </div>
        )}
      </div>

      {/* Interactive inverted rule buttons for age 8 and 11-12 */}
      {(age === 8 || age >= 11) && (
        <div className="rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-5 space-y-3 text-center">
          <p className="text-sm font-semibold text-[#2B2830]">
            Teste também tocando na resposta certa para o cartão acima:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => handleInvertedAction('parar')}
              className="rounded-xl border border-[#D8D0C4] bg-white px-5 py-3 text-sm font-semibold text-[#2B2830] hover:bg-[#ECE5F8] cursor-pointer"
            >
              Ficar Parado (Estátua)
            </button>
            <button
              type="button"
              onClick={() => handleInvertedAction('palma')}
              className="rounded-xl border border-[#D8D0C4] bg-white px-5 py-3 text-sm font-semibold text-[#2B2830] hover:bg-[#FBF1CF] cursor-pointer"
            >
              Bater uma Palma Suave
            </button>
          </div>
          {invertedFeedback && (
            <p className="text-sm font-semibold text-[#37784C]">{invertedFeedback}</p>
          )}
        </div>
      )}

      {roundsDone >= 2 && (
        <div className="flex items-center gap-2 text-sm font-semibold text-[#37784C]">
          <CheckCircle2 className="h-4 w-4" />
          <span>Ótimo controle do movimento! Rodadas praticadas hoje: {roundsDone}.</span>
        </div>
      )}
    </div>
  );
};
