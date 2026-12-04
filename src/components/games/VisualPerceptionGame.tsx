import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Search } from 'lucide-react';
import { HyperfocusThemeMeta, ThemeItem } from '../../data/themes';
import { ThemeIllustration } from '../ThemeIllustration';
import { soundEngine } from '../../utils/soundEngine';

interface VisualPerceptionGameProps {
  age: number;
  theme: HyperfocusThemeMeta;
  onComplete: () => void;
}

interface SceneSlot {
  uid: string;
  item: ThemeItem;
  isTarget: boolean;
  isDiffSpot?: boolean;
  clueLabel?: string;
}

export const VisualPerceptionGame: React.FC<VisualPerceptionGameProps> = ({
  age,
  theme,
  onComplete,
}) => {
  const [round, setRound] = useState(0);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [hintText, setHintText] = useState('');

  const targetCount = useMemo(() => {
    if (age <= 4) return 2;
    if (age === 5) return 3;
    if (age === 6) return 5;
    if (age === 7) return 6;
    if (age === 8) return 7;
    if (age === 9) return 4; // 4 subtle differences
    if (age === 10) return 8;
    if (age === 11) return 5; // selective attention among lookalikes
    return 4; // 12y clue-based search
  }, [age]);

  const targetItem = theme.items[round % 4];
  const distractorA = theme.items[(round + 2) % theme.items.length];
  const distractorB = theme.items[(round + 5) % theme.items.length];
  const distractorC = theme.items[(round + 7) % theme.items.length];

  // Build scene grid deterministically per round
  const sceneSlots = useMemo<SceneSlot[]>(() => {
    if (age === 9) {
      // 8 slots side by side where 4 differ
      return Array.from({ length: 8 }, (_, idx) => {
        const isDiff = idx === 1 || idx === 3 || idx === 5 || idx === 6;
        return {
          uid: `diff_${idx}`,
          item: theme.items[(round + idx) % theme.items.length],
          isTarget: isDiff,
          isDiffSpot: isDiff,
        };
      });
    }

    const totalCells = age <= 4 ? 6 : age <= 6 ? 12 : age <= 8 ? 16 : 20;
    const slots: SceneSlot[] = [];
    for (let i = 0; i < totalCells; i++) {
      const isT = i < targetCount;
      const d = [distractorA, distractorB, distractorC][i % 3];
      slots.push({
        uid: `cell_${i}`,
        item: isT ? targetItem : d,
        isTarget: isT,
      });
    }
    // Deterministic gentle shuffle
    return slots.sort((a, b) => ((a.uid.charCodeAt(5) + round) % 7) - ((b.uid.charCodeAt(5) + round) % 7));
  }, [age, distractorA, distractorB, distractorC, round, targetCount, targetItem, theme.items]);

  // Age 12 clue-based search items
  const clueItems12 = useMemo(() => {
    const picked = theme.items.slice(round % 3, (round % 3) + 8);
    return picked.map((it, idx) => ({
      uid: `clue_${idx}`,
      item: it,
      clue:
        idx === 0
          ? `Curiosidade secreta: "${it.fact}"`
          : idx === 3
          ? `Está na segunda fileira e tem nome começando com "${it.label[0]}"`
          : idx === 5
          ? `Curiosidade: "${it.fact}"`
          : idx === 7
          ? `Último cartão do tabuleiro (${it.label.length} letras no nome)`
          : '',
      isTarget: idx === 0 || idx === 3 || idx === 5 || idx === 7,
    }));
  }, [round, theme.items]);

  const handleCellClick = (uid: string, isTarget: boolean) => {
    if (foundIds.includes(uid)) return;
    soundEngine.playSoftClick();
    if (isTarget) {
      const next = [...foundIds, uid];
      setFoundIds(next);
      setHintText('Encontrou! Muito boa observação.');
      soundEngine.playMatch();
      if (next.length >= targetCount) {
        soundEngine.playSuccess();
        onComplete();
      }
    } else {
      setHintText('Esse é um vizinho parecido! Continue olhando com calma.');
    }
  };

  const resetScene = () => {
    soundEngine.playSoftClick();
    setRound((r) => r + 1);
    setFoundIds([]);
    setHintText('');
  };

  const allFound = foundIds.length >= targetCount;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#2B2830]">
            {age === 9
              ? 'Encontre as 4 Diferenças Sutis'
              : age === 12
              ? 'Busca Visual com Pistas'
              : 'Percepção Visual Calma'}
          </h3>
          <p className="text-sm text-[#5C5763]">
            {age === 9
              ? 'Nível 9 anos · Compare o Quadro A e o Quadro B e toque nos 4 itens diferentes do Quadro B.'
              : age === 12
              ? 'Nível 12 anos · Leia cada pista e encontre os 4 itens correspondentes no painel.'
              : age === 11
              ? `Nível 11 anos · Atenção seletiva: encontre apenas ${targetItem.label} ignorando os itens parecidos.`
              : `Nível ${age} anos · Encontre ${targetCount} vezes a figura "${targetItem.label}" sem pressa.`}
          </p>
        </div>

        <button
          type="button"
          onClick={resetScene}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F3EFE8] px-4 py-2.5 text-sm font-semibold text-[#2B2830] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Nova cena</span>
        </button>
      </div>

      {/* Target banner */}
      {age !== 9 && age !== 12 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] px-5 py-3.5">
          <div className="flex items-center gap-3">
            <ThemeIllustration
              motif={targetItem.motif}
              accentColor={targetItem.accentColor}
              size={44}
            />
            <div>
              <p className="text-sm font-bold text-[#2B2830]">
                Alvo para encontrar: {targetItem.label}
              </p>
              <p className="text-xs text-[#5C5763]">
                Encontrados: <span className="tabular-nums font-semibold">{foundIds.length} / {targetCount}</span>
              </p>
            </div>
          </div>
          <Search className="h-5 w-5 text-[#6A4FA3]" />
        </div>
      )}

      {/* Age 9 Spot 4 subtle differences */}
      {age === 9 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-4">
            <p className="mb-3 text-sm font-bold text-[#2B2830]">Quadro A (Modelo)</p>
            <div className="grid grid-cols-4 gap-2.5">
              {sceneSlots.map((slot) => (
                <div
                  key={`A_${slot.uid}`}
                  className="flex flex-col items-center rounded-xl border border-[#E5DFD5] bg-white p-2.5"
                >
                  <ThemeIllustration motif={slot.item.motif} accentColor={slot.item.accentColor} size={40} />
                  <span className="mt-1 text-[11px] font-medium text-[#5C5763] truncate max-w-full">
                    {slot.item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-4">
            <p className="mb-3 text-sm font-bold text-[#2B2830]">
              Quadro B (Toque nos {targetCount} diferentes · {foundIds.length}/{targetCount})
            </p>
            <div className="grid grid-cols-4 gap-2.5">
              {sceneSlots.map((slot, idx) => {
                const altItem = theme.items[(round + idx + 4) % theme.items.length];
                const shown = slot.isDiffSpot ? altItem : slot.item;
                const found = foundIds.includes(slot.uid);
                return (
                  <button
                    key={`B_${slot.uid}`}
                    type="button"
                    onClick={() => handleCellClick(slot.uid, Boolean(slot.isDiffSpot))}
                    className={`flex flex-col items-center rounded-xl border p-2.5 cursor-pointer transition-colors ${
                      found
                        ? 'border-[#37784C] bg-[#E1EFE4]'
                        : 'border-[#E5DFD5] bg-white hover:bg-[#F3EFE8]'
                    }`}
                  >
                    <ThemeIllustration motif={shown.motif} accentColor={shown.accentColor} size={40} />
                    <span className="mt-1 text-[11px] font-medium text-[#5C5763] truncate max-w-full">
                      {shown.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : age === 12 ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E5DFD5] bg-[#ECE5F8]/60 p-4 space-y-1.5">
            <p className="text-sm font-bold text-[#2B2830]">
              Pistas ({foundIds.length}/{targetCount} encontradas):
            </p>
            <ul className="list-disc pl-5 text-sm text-[#2B2830] space-y-1">
              {clueItems12
                .filter((c) => c.isTarget)
                .map((c) => (
                  <li key={c.uid} className={foundIds.includes(c.uid) ? 'line-through opacity-55' : ''}>
                    {c.clue}
                  </li>
                ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {clueItems12.map((c) => {
              const found = foundIds.includes(c.uid);
              return (
                <button
                  key={c.uid}
                  type="button"
                  onClick={() => handleCellClick(c.uid, c.isTarget)}
                  className={`flex flex-col items-center rounded-2xl border p-3.5 cursor-pointer ${
                    found
                      ? 'border-[#37784C] bg-[#E1EFE4]'
                      : 'border-[#E5DFD5] bg-white hover:bg-[#F3EFE8]'
                  }`}
                >
                  <ThemeIllustration motif={c.item.motif} accentColor={c.item.accentColor} size={48} />
                  <span className="mt-1.5 text-xs font-semibold text-[#2B2830]">{c.item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div
          className={`grid gap-3 ${
            age <= 4 ? 'grid-cols-3 max-w-lg mx-auto' : 'grid-cols-3 sm:grid-cols-4'
          }`}
        >
          {sceneSlots.map((slot) => {
            const found = foundIds.includes(slot.uid);
            return (
              <button
                key={slot.uid}
                type="button"
                onClick={() => handleCellClick(slot.uid, slot.isTarget)}
                className={`flex flex-col items-center justify-center rounded-2xl border p-3.5 transition-colors cursor-pointer ${
                  found
                    ? 'border-[#37784C] bg-[#E1EFE4]'
                    : 'border-[#E5DFD5] bg-white hover:bg-[#FAF7F2]'
                }`}
              >
                <ThemeIllustration
                  motif={slot.item.motif}
                  accentColor={slot.item.accentColor}
                  size={age <= 4 ? 60 : 44}
                />
                <span className="mt-1 text-xs font-medium text-[#5C5763]">{slot.item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {hintText && (
        <div
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ${
            allFound ? 'bg-[#E1EFE4] text-[#225232]' : 'bg-[#FBF1CF] text-[#6F5210]'
          }`}
        >
          {allFound && <CheckCircle2 className="h-5 w-5 shrink-0" />}
          <span>{allFound ? 'Parabéns! Você encontrou todos com calma e foco!' : hintText}</span>
        </div>
      )}
    </div>
  );
};
