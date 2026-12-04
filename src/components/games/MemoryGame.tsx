import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, CheckCircle2 } from 'lucide-react';
import { HyperfocusThemeMeta, ThemeItem } from '../../data/themes';
import { ThemeIllustration } from '../ThemeIllustration';
import { soundEngine } from '../../utils/soundEngine';

interface MemoryGameProps {
  age: number;
  theme: HyperfocusThemeMeta;
  onComplete: () => void;
}

interface MemoryCard {
  uid: string;
  pairId: string;
  item: ThemeItem;
  kind: 'image' | 'fact';
  flipped: boolean;
  matched: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MemoryGame: React.FC<MemoryGameProps> = ({ age, theme, onComplete }) => {
  const [mode12, setMode12] = useState<'30cards' | 'reverse'>('30cards');
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  // Reverse sequence mode state for age 12
  const [reverseTarget, setReverseTarget] = useState<ThemeItem[]>([]);
  const [reversePhase, setReversePhase] = useState<'memorize' | 'recall' | 'done'>('memorize');
  const [reverseInput, setReverseInput] = useState<string[]>([]);
  const [reverseFeedback, setReverseFeedback] = useState<string>('');

  const pairCount = useMemo(() => {
    if (age <= 3) return 2; // 4 cartas
    if (age === 4) return 3; // 6 cartas
    if (age === 5) return 4; // 8 cartas
    if (age === 6) return 5; // 10 cartas
    if (age === 7) return 6; // 12 cartas
    if (age === 8) return 8; // 16 cartas
    if (age === 9) return 10; // 20 cartas
    if (age === 10) return 8; // 16 cartas (associação curiosidade + imagem)
    if (age === 11) return 12; // 24 cartas
    return 15; // 12 anos: 30 cartas
  }, [age]);

  const isAssociationMode = age === 10;

  const initGame = () => {
    setWon(false);
    setMoves(0);
    setSelectedIndices([]);
    setIsChecking(false);

    if (age === 12 && mode12 === 'reverse') {
      const seq = shuffle(theme.items).slice(0, 6);
      setReverseTarget(seq);
      setReversePhase('memorize');
      setReverseInput([]);
      setReverseFeedback('');
      return;
    }

    const chosen = shuffle(theme.items).slice(0, pairCount);
    const deck: MemoryCard[] = [];
    chosen.forEach((item) => {
      deck.push({
        uid: `${item.id}_a`,
        pairId: item.id,
        item,
        kind: 'image',
        flipped: false,
        matched: false,
      });
      deck.push({
        uid: `${item.id}_b`,
        pairId: item.id,
        item,
        kind: isAssociationMode ? 'fact' : 'image',
        flipped: false,
        matched: false,
      });
    });
    setCards(shuffle(deck));
  };

  useEffect(() => {
    initGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [age, theme.id, mode12]);

  const handleCardClick = (index: number) => {
    if (isChecking || won) return;
    const target = cards[index];
    if (!target || target.flipped || target.matched) return;

    soundEngine.playSoftClick();
    const updated = cards.map((c, idx) => (idx === index ? { ...c, flipped: true } : c));
    setCards(updated);

    const nextSel = [...selectedIndices, index];
    setSelectedIndices(nextSel);

    if (nextSel.length === 2) {
      setMoves((m) => m + 1);
      setIsChecking(true);
      const [firstIdx, secondIdx] = nextSel;
      const first = updated[firstIdx];
      const second = updated[secondIdx];

      if (first.pairId === second.pairId) {
        soundEngine.playMatch();
        setTimeout(() => {
          setCards((prev) => {
            const matchedDeck = prev.map((c, idx) =>
              idx === firstIdx || idx === secondIdx ? { ...c, matched: true } : c
            );
            if (matchedDeck.every((c) => c.matched)) {
              setWon(true);
              soundEngine.playSuccess();
              onComplete();
            }
            return matchedDeck;
          });
          setSelectedIndices([]);
          setIsChecking(false);
        }, 400);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c, idx) =>
              idx === firstIdx || idx === secondIdx ? { ...c, flipped: false } : c
            )
          );
          setSelectedIndices([]);
          setIsChecking(false);
        }, 900);
      }
    }
  };

  // Reverse sequence logic for age 12
  const handleReversePick = (itemId: string) => {
    if (reversePhase !== 'recall') return;
    soundEngine.playSoftClick();
    const expectedOrder = [...reverseTarget].reverse();
    const nextIdx = reverseInput.length;
    if (expectedOrder[nextIdx].id === itemId) {
      const next = [...reverseInput, itemId];
      setReverseInput(next);
      setReverseFeedback('Muito bem! Continue na ordem inversa.');
      if (next.length === expectedOrder.length) {
        setReversePhase('done');
        soundEngine.playSuccess();
        onComplete();
      }
    } else {
      setReverseFeedback('Quase! Respire fundo e confira qual foi o elemento anterior.');
    }
  };

  const gridColsClass = useMemo(() => {
    const total = pairCount * 2;
    if (total <= 4) return 'grid-cols-2 max-w-md mx-auto';
    if (total <= 6) return 'grid-cols-3 max-w-xl mx-auto';
    if (total <= 12) return 'grid-cols-3 sm:grid-cols-4 max-w-2xl mx-auto';
    if (total <= 20) return 'grid-cols-4 sm:grid-cols-5 max-w-3xl mx-auto';
    return 'grid-cols-4 sm:grid-cols-5 md:grid-cols-6 max-w-4xl mx-auto';
  }, [pairCount]);

  const cardSizeClass = age <= 4 ? 'min-h-36 p-4' : age <= 7 ? 'min-h-28 p-3' : 'min-h-24 p-2.5';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#2B2830]">
            Jogo da Memória Visual · {theme.name}
          </h3>
          <p className="text-sm text-[#5C5763]">
            {age === 10
              ? 'Associe cada figura à sua curiosidade correspondente, sem pressa.'
              : age === 12 && mode12 === 'reverse'
              ? 'Memorize a sequência com atenção e depois toque os itens de trás para frente.'
              : `Nível ${age} anos · ${pairCount * 2} cartas (${pairCount} pares) · Sem cronômetro.`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {age === 12 && (
            <div className="flex items-center gap-1 rounded-xl bg-[#F3EFE8] p-1">
              <button
                type="button"
                onClick={() => setMode12('30cards')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  mode12 === '30cards' ? 'bg-white text-[#2B2830]' : 'text-[#5C5763]'
                }`}
              >
                30 cartas
              </button>
              <button
                type="button"
                onClick={() => setMode12('reverse')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  mode12 === 'reverse' ? 'bg-white text-[#2B2830]' : 'text-[#5C5763]'
                }`}
              >
                Sequência Reversa
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              soundEngine.playSoftClick();
              initGame();
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F3EFE8] px-4 py-2.5 text-sm font-semibold text-[#2B2830] hover:bg-[#E7E0D4] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Recomeçar</span>
          </button>
        </div>
      </div>

      {/* Age 12 Reverse Sequence Mode */}
      {age === 12 && mode12 === 'reverse' ? (
        <div className="rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-6">
          {reversePhase === 'memorize' && (
            <div className="space-y-5">
              <p className="text-sm font-medium text-[#2B2830]">
                Observe esta fila na ordem do 1º ao 6º. Quando estiver pronto, clique em "Esconder e responder ao contrário".
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
                {reverseTarget.map((item, i) => (
                  <div
                    key={item.id}
                    className="flex flex-col items-center rounded-2xl border border-[#E5DFD5] bg-white p-3 text-center"
                  >
                    <span className="text-xs font-semibold text-[#5C5763] tabular-nums">{i + 1}º</span>
                    <ThemeIllustration motif={item.motif} accentColor={item.accentColor} size={48} />
                    <span className="mt-1 text-xs font-semibold text-[#2B2830]">{item.label}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSoftClick();
                  setReversePhase('recall');
                }}
                className="rounded-xl bg-[#6A4FA3] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5A4190] cursor-pointer"
              >
                Esconder e responder ao contrário
              </button>
            </div>
          )}

          {reversePhase !== 'memorize' && (
            <div className="space-y-5">
              <p className="text-sm font-semibold text-[#2B2830]">
                Toque agora do último (6º) até o primeiro (1º): {reverseInput.length} / {reverseTarget.length}
              </p>
              {reverseFeedback && (
                <p className="text-sm text-[#37784C] font-medium">{reverseFeedback}</p>
              )}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
                {shuffle(reverseTarget).map((item) => {
                  const picked = reverseInput.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={picked || reversePhase === 'done'}
                      onClick={() => handleReversePick(item.id)}
                      className={`flex flex-col items-center rounded-2xl border p-3 text-center transition-colors cursor-pointer ${
                        picked
                          ? 'border-[#37784C] bg-[#E1EFE4] opacity-80'
                          : 'border-[#E5DFD5] bg-white hover:bg-[#F3EFE8]'
                      }`}
                    >
                      <ThemeIllustration motif={item.motif} accentColor={item.accentColor} size={48} />
                      <span className="mt-1 text-xs font-semibold text-[#2B2830]">{item.label}</span>
                    </button>
                  );
                })}
              </div>
              {reversePhase === 'done' && (
                <div className="rounded-2xl bg-[#E1EFE4] p-4 text-sm font-semibold text-[#225232]">
                  Parabéns! Você completou toda a sequência inversa com calma e atenção.
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs font-medium text-[#5C5763] tabular-nums">
            <span>
              Pares encontrados: {cards.filter((c) => c.matched).length / 2} de {pairCount}
            </span>
            <span>Tentativas suaves: {moves}</span>
          </div>

          {won && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#E1EFE4] px-5 py-4 text-[#225232]">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span className="font-semibold">
                  Parabéns! Todos os pares de {theme.name} foram encontrados com tranquilidade.
                </span>
              </div>
              <button
                type="button"
                onClick={initGame}
                className="rounded-xl bg-[#37784C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2E6540] cursor-pointer"
              >
                Jogar novamente
              </button>
            </div>
          )}

          <div className={`grid gap-3 ${gridColsClass}`}>
            {cards.map((card, index) => {
              const revealed = card.flipped || card.matched;
              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleCardClick(index)}
                  aria-label={revealed ? card.item.label : 'Carta virada para baixo'}
                  className={`flex flex-col items-center justify-center rounded-2xl border text-center transition-transform duration-200 cursor-pointer ${cardSizeClass} ${
                    card.matched
                      ? 'border-[#89BD97] bg-[#E1EFE4]'
                      : revealed
                      ? 'border-[#C9C0B2] bg-white'
                      : 'border-[#DDD5C7] bg-[#F3EFE8] hover:-translate-y-0.5 hover:bg-[#EBE4D8]'
                  }`}
                >
                  {revealed ? (
                    card.kind === 'fact' ? (
                      <p className="text-xs font-medium leading-snug text-[#2B2830] px-1">
                        {card.item.fact}
                      </p>
                    ) : (
                      <>
                        <ThemeIllustration
                          motif={card.item.motif}
                          accentColor={card.item.accentColor}
                          size={age <= 5 ? 56 : 42}
                        />
                        <span className="mt-1.5 text-xs font-semibold text-[#2B2830] line-clamp-1">
                          {card.item.label}
                        </span>
                      </>
                    )
                  ) : (
                    <div className="flex flex-col items-center gap-1 opacity-55">
                      <div
                        className="h-6 w-6 rounded-full"
                        style={{ backgroundColor: theme.surfaceBg, border: `2px solid ${theme.accentHex}` }}
                      />
                      <span className="text-[11px] font-medium text-[#5C5763]">Tocar</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
