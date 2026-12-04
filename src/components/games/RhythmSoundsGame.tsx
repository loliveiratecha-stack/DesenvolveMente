import React, { useEffect, useMemo, useState } from 'react';
import { Play, RotateCcw, Volume2, Wind } from 'lucide-react';
import { HyperfocusThemeMeta } from '../../data/themes';
import { soundEngine } from '../../utils/soundEngine';

interface RhythmSoundsGameProps {
  age: number;
  theme: HyperfocusThemeMeta;
  onComplete: () => void;
}

const KEYS = [
  { id: 0, label: 'Dó', bg: '#FBE6D4', border: '#E3B896', text: '#7A3F1D' },
  { id: 1, label: 'Ré', bg: '#FBF1CF', border: '#E4CE83', text: '#6F5210' },
  { id: 2, label: 'Mi', bg: '#E1EFE4', border: '#A7CEB0', text: '#225232' },
  { id: 3, label: 'Sol', bg: '#E0EEF8', border: '#A3CAE5', text: '#25577C' },
  { id: 4, label: 'Lá', bg: '#ECE5F8', border: '#C2B0E4', text: '#4E387E' },
];

export const RhythmSoundsGame: React.FC<RhythmSoundsGameProps> = ({ age, theme, onComplete }) => {
  const [activeKey, setActiveKey] = useState<number | null>(null);
  const [pattern, setPattern] = useState<number[]>([]);
  const [userSeq, setUserSeq] = useState<number[]>([]);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Age 6 melody recorder
  const [recordedMelody, setRecordedMelody] = useState<number[]>([]);

  // Age 8 calm soundscape toggles
  const [soundscapeLayers, setSoundscapeLayers] = useState<Record<string, boolean>>({
    chuva: false,
    riacho: false,
    floresta: false,
    kalimba: false,
  });

  // Age 10 4x4 step sequencer
  const [grid10, setGrid10] = useState<boolean[][]>(() =>
    Array.from({ length: 4 }, () => Array(4).fill(false))
  );
  const [seqPlaying, setSeqPlaying] = useState(false);
  const [seqCol, setSeqCol] = useState<number>(-1);

  // Age 11-12 breathing zen guide
  const [breathActive, setBreathActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Inspirar' | 'Segurar' | 'Soltar'>('Inspirar');
  const [breathCount, setBreathCount] = useState(4);

  const repeatLength = useMemo(() => {
    if (age === 4) return 2;
    if (age === 5) return 3;
    if (age === 7) return 4;
    if (age === 9) return 5;
    return 0;
  }, [age]);

  const generatePattern = (len: number) => {
    const arr = Array.from({ length: len }, () => Math.floor(Math.random() * 4));
    setPattern(arr);
    setUserSeq([]);
    setFeedback('');
  };

  useEffect(() => {
    if (repeatLength > 0) {
      generatePattern(repeatLength);
    }
  }, [repeatLength]);

  // Sequencer loop for age 10
  useEffect(() => {
    if (!seqPlaying) {
      setSeqCol(-1);
      return;
    }
    let col = 0;
    const tick = () => {
      setSeqCol(col);
      grid10.forEach((row, rIdx) => {
        if (row[col]) soundEngine.playKalimbaNote(rIdx);
      });
      col = (col + 1) % 4;
    };
    tick();
    const timer = window.setInterval(tick, 620);
    return () => window.clearInterval(timer);
  }, [seqPlaying, grid10]);

  // Breathing loop for age 11-12
  useEffect(() => {
    if (!breathActive) return;
    const phases: Array<'Inspirar' | 'Segurar' | 'Soltar'> = ['Inspirar', 'Segurar', 'Soltar'];
    let pIdx = 0;
    let sec = 4;
    setBreathPhase(phases[0]);
    setBreathCount(4);

    const timer = window.setInterval(() => {
      sec -= 1;
      if (sec <= 0) {
        pIdx = (pIdx + 1) % 3;
        sec = 4;
        setBreathPhase(phases[pIdx]);
        soundEngine.playKalimbaNote(pIdx * 2);
      }
      setBreathCount(sec);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [breathActive]);

  const playDemoPattern = () => {
    if (isPlayingDemo || pattern.length === 0) return;
    setIsPlayingDemo(true);
    setUserSeq([]);
    setFeedback('Ouça com atenção...');
    pattern.forEach((noteIdx, i) => {
      setTimeout(() => {
        setActiveKey(noteIdx);
        soundEngine.playKalimbaNote(noteIdx);
        setTimeout(() => setActiveKey(null), 350);
        if (i === pattern.length - 1) {
          setTimeout(() => {
            setIsPlayingDemo(false);
            setFeedback('Agora é a sua vez de repetir no seu tempo!');
          }, 450);
        }
      }, i * 700);
    });
  };

  const handleKeyPress = (noteIdx: number) => {
    setActiveKey(noteIdx);
    soundEngine.playKalimbaNote(noteIdx);
    setTimeout(() => setActiveKey(null), 260);

    if (age === 3) {
      setFeedback(`Som suave de ${KEYS[noteIdx].label}! Toque quantas vezes quiser.`);
      onComplete();
      return;
    }

    if (age === 6) {
      setRecordedMelody((prev) => {
        const next = [...prev.slice(-7), noteIdx];
        if (next.length >= 4) onComplete();
        return next;
      });
      return;
    }

    if (repeatLength > 0 && !isPlayingDemo) {
      const nextUser = [...userSeq, noteIdx];
      const currentIdx = nextUser.length - 1;
      if (pattern[currentIdx] === noteIdx) {
        setUserSeq(nextUser);
        if (nextUser.length === pattern.length) {
          soundEngine.playSuccess();
          setFeedback(`Perfeito! Você repetiu as ${pattern.length} batidas suaves.`);
          onComplete();
        } else {
          setFeedback(`Muito bem (${nextUser.length}/${pattern.length})!`);
        }
      } else {
        setUserSeq([]);
        setFeedback('Ops, essa nota mudou um pouquinho. Aperte "Ouvir ritmo" e tente com calma!');
      }
    }
  };

  const playRecordedMelody = () => {
    recordedMelody.forEach((n, i) => {
      setTimeout(() => {
        setActiveKey(n);
        soundEngine.playKalimbaNote(n);
        setTimeout(() => setActiveKey(null), 280);
      }, i * 480);
    });
  };

  // Age 8 calm soundscape pulse
  useEffect(() => {
    const activeNames = Object.entries(soundscapeLayers)
      .filter(([, on]) => on)
      .map(([name]) => name);
    if (age !== 8 || activeNames.length === 0) return;

    const timer = window.setInterval(() => {
      activeNames.forEach((layer, idx) => {
        if (layer === 'kalimba') soundEngine.playKalimbaNote(Math.floor(Math.random() * 5));
        else soundEngine.playTone(180 + idx * 55, 0.9, 'sine', 0.08);
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [age, soundscapeLayers]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#2B2830]">
            Ritmos e Sons Suaves · {theme.name}
          </h3>
          <p className="text-sm text-[#5C5763]">
            {age === 3 && 'Nível 3 anos · Toque nas teclas coloridas para ouvir notas calmas.'}
            {repeatLength > 0 &&
              `Nível ${age} anos · Ouça a sequência de ${repeatLength} notas e repita devagar.`}
            {age === 6 && 'Nível 6 anos · Crie sua melodia suave usando as teclas e ouça depois!'}
            {age === 8 && 'Nível 8 anos · Monte seu cenário sonoro calmo ligando os sons desejados.'}
            {age === 10 && 'Nível 10 anos · Componha um ritmo calmo tocando nos quadradinhos.'}
            {age >= 11 && 'Nível 11–12 anos · Estúdio zen de sons e respiração guiada 4-4-4.'}
          </p>
        </div>

        {repeatLength > 0 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={playDemoPattern}
              disabled={isPlayingDemo}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6A4FA3] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5A4190] disabled:opacity-50 cursor-pointer"
            >
              <Play className="h-4 w-4" />
              <span>Ouvir ritmo</span>
            </button>
            <button
              type="button"
              onClick={() => generatePattern(repeatLength)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#F3EFE8] px-3.5 py-2.5 text-sm font-semibold text-[#2B2830] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Novo</span>
            </button>
          </div>
        )}
      </div>

      {/* Age 8 Soundscape Builder */}
      {age === 8 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { id: 'chuva', label: 'Chuva Leve', desc: 'Gotinhas constantes que acalmam' },
            { id: 'riacho', label: 'Água do Riacho', desc: 'Fluxo contínuo e sereno' },
            { id: 'floresta', label: 'Vento nas Folhas', desc: 'Brisa macia da tarde' },
            { id: 'kalimba', label: 'Sinos de Kalimba', desc: 'Notas esparsas em tom pastel' },
          ].map((layer) => {
            const on = soundscapeLayers[layer.id];
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => {
                  soundEngine.playSoftClick();
                  setSoundscapeLayers((prev) => ({ ...prev, [layer.id]: !prev[layer.id] }));
                  onComplete();
                }}
                className={`flex items-center justify-between rounded-2xl border p-4 text-left cursor-pointer ${
                  on ? 'border-[#37784C] bg-[#E1EFE4]' : 'border-[#E5DFD5] bg-[#FAF7F2]'
                }`}
              >
                <div>
                  <p className="font-semibold text-[#2B2830]">{layer.label}</p>
                  <p className="text-xs text-[#5C5763]">{layer.desc}</p>
                </div>
                <Volume2 className={`h-5 w-5 ${on ? 'text-[#37784C]' : 'text-[#8C8594]'}`} />
              </button>
            );
          })}
        </div>
      ) : age === 10 ? (
        <div className="space-y-4 rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#2B2830]">Grade rítmica de 4 tempos</span>
            <button
              type="button"
              onClick={() => {
                setSeqPlaying((p) => !p);
                onComplete();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-[#6A4FA3] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
            >
              <Play className="h-4 w-4" />
              <span>{seqPlaying ? 'Pausar ritmo' : 'Tocar composição'}</span>
            </button>
          </div>
          <div className="space-y-2">
            {grid10.map((row, rIdx) => (
              <div key={rIdx} className="grid grid-cols-5 gap-2 items-center">
                <span className="text-xs font-semibold text-[#5C5763]">{KEYS[rIdx].label}</span>
                {row.map((active, cIdx) => (
                  <button
                    key={cIdx}
                    type="button"
                    onClick={() => {
                      soundEngine.playKalimbaNote(rIdx);
                      setGrid10((prev) =>
                        prev.map((r, ri) =>
                          ri === rIdx ? r.map((v, ci) => (ci === cIdx ? !v : v)) : r
                        )
                      );
                    }}
                    className={`h-12 rounded-xl border transition-transform cursor-pointer ${
                      seqCol === cIdx ? 'ring-2 ring-[#6A4FA3]' : ''
                    } ${active ? 'border-[#37784C] bg-[#A7CEB0]' : 'border-[#E5DFD5] bg-white'}`}
                    aria-label={`Nota ${KEYS[rIdx].label}, tempo ${cIdx + 1}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : age >= 11 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-6 text-center">
            <div
              className="flex h-36 w-36 items-center justify-center rounded-full border-4 border-[#9AC5E5] bg-[#E0EEF8] transition-transform duration-1000"
              style={{
                transform:
                  breathActive && breathPhase === 'Inspirar'
                    ? 'scale(1.12)'
                    : breathActive && breathPhase === 'Soltar'
                    ? 'scale(0.92)'
                    : 'scale(1)',
              }}
            >
              <div>
                <p className="font-display text-lg font-bold text-[#25577C]">
                  {breathActive ? breathPhase : 'Respirar'}
                </p>
                {breathActive && (
                  <p className="text-sm font-semibold text-[#25577C] tabular-nums">{breathCount}s</p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setBreathActive((b) => !b);
                onComplete();
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#2F6E9C] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              <Wind className="h-4 w-4" />
              <span>{breathActive ? 'Pausar guia' : 'Iniciar respiração 4-4-4'}</span>
            </button>
          </div>

          <div className="rounded-2xl border border-[#E5DFD5] bg-white p-5 space-y-3">
            <p className="text-sm font-semibold text-[#2B2830]">Notas Zen de Apoio</p>
            <div className="grid grid-cols-2 gap-2.5">
              {KEYS.map((k) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playKalimbaNote(k.id);
                    onComplete();
                  }}
                  style={{ backgroundColor: k.bg, borderColor: k.border, color: k.text }}
                  className="rounded-xl border py-4 font-display text-base font-bold cursor-pointer"
                >
                  {k.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {KEYS.slice(0, 4).map((k) => {
              const isLit = activeKey === k.id;
              return (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => handleKeyPress(k.id)}
                  style={{
                    backgroundColor: k.bg,
                    borderColor: isLit ? '#2B2830' : k.border,
                    color: k.text,
                  }}
                  className={`min-h-28 rounded-2xl border-2 font-display text-xl font-bold transition-transform cursor-pointer ${
                    isLit ? 'scale-[0.97]' : 'hover:-translate-y-0.5'
                  }`}
                >
                  {k.label}
                </button>
              );
            })}
          </div>

          {age === 6 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FAF7F2] border border-[#E5DFD5] p-4">
              <div className="text-sm text-[#2B2830]">
                Sua melodia ({recordedMelody.length} notas):{' '}
                <span className="font-semibold">
                  {recordedMelody.length > 0
                    ? recordedMelody.map((n) => KEYS[n].label).join(' · ')
                    : 'Toque nas teclas acima'}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={recordedMelody.length === 0}
                  onClick={playRecordedMelody}
                  className="rounded-xl bg-[#37784C] px-4 py-2 text-xs font-semibold text-white disabled:opacity-40 cursor-pointer"
                >
                  Ouvir minha melodia
                </button>
                <button
                  type="button"
                  onClick={() => setRecordedMelody([])}
                  className="rounded-xl bg-[#F3EFE8] px-3 py-2 text-xs font-semibold text-[#2B2830] cursor-pointer"
                >
                  Limpar
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {feedback && (
        <p className="rounded-xl bg-[#E1EFE4] px-4 py-3 text-sm font-semibold text-[#225232]">
          {feedback}
        </p>
      )}
    </div>
  );
};
