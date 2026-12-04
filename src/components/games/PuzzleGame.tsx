import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { HyperfocusThemeMeta } from '../../data/themes';
import { ThemeIllustration } from '../ThemeIllustration';
import { soundEngine } from '../../utils/soundEngine';

interface PuzzleGameProps {
  age: number;
  theme: HyperfocusThemeMeta;
  onComplete: () => void;
}

interface GridConfig {
  cols: number;
  rows: number;
  total: number;
}

function getPuzzleGrid(age: number, pieces3yo: 2 | 3): GridConfig {
  if (age <= 3) return pieces3yo === 2 ? { cols: 2, rows: 1, total: 2 } : { cols: 3, rows: 1, total: 3 };
  if (age === 4) return { cols: 2, rows: 2, total: 4 };
  if (age === 5) return { cols: 3, rows: 2, total: 6 };
  if (age === 6) return { cols: 3, rows: 3, total: 9 };
  if (age === 7) return { cols: 4, rows: 3, total: 12 };
  if (age === 8) return { cols: 4, rows: 4, total: 16 };
  if (age === 9) return { cols: 5, rows: 4, total: 20 };
  if (age === 10) return { cols: 5, rows: 5, total: 25 };
  if (age === 11) return { cols: 6, rows: 5, total: 30 };
  return { cols: 6, rows: 6, total: 36 };
}

function shuffleAvoidSolved(n: number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure at least two pieces are out of place
  if (arr.every((v, i) => v === i) && arr.length >= 2) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export const PuzzleGame: React.FC<PuzzleGameProps> = ({ age, theme, onComplete }) => {
  const [pieces3yo, setPieces3yo] = useState<2 | 3>(3);
  const grid = useMemo(() => getPuzzleGrid(age, pieces3yo), [age, pieces3yo]);
  const [board, setBoard] = useState<number[]>([]);
  const [selectedPos, setSelectedPos] = useState<number | null>(null);
  const [showGuide, setShowGuide] = useState<boolean>(age <= 5);
  const [solved, setSolved] = useState(false);

  const mainItem = theme.items[0];
  const secondItem = theme.items[1];
  const thirdItem = theme.items[2];

  const resetPuzzle = () => {
    setBoard(shuffleAvoidSolved(grid.total));
    setSelectedPos(null);
    setSolved(false);
  };

  useEffect(() => {
    resetPuzzle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grid.total, theme.id]);

  const handleTileClick = (pos: number) => {
    if (solved) return;
    soundEngine.playSoftClick();

    if (selectedPos === null) {
      setSelectedPos(pos);
      return;
    }

    if (selectedPos === pos) {
      setSelectedPos(null);
      return;
    }

    const next = [...board];
    [next[selectedPos], next[pos]] = [next[pos], next[selectedPos]];
    setBoard(next);
    setSelectedPos(null);

    if (next.every((pieceIndex, slotIndex) => pieceIndex === slotIndex)) {
      setSolved(true);
      soundEngine.playSuccess();
      onComplete();
    }
  };

  // Render an individual slice of the unified SVG scene using viewBox crop
  const renderPieceView = (pieceIndex: number) => {
    const col = pieceIndex % grid.cols;
    const row = Math.floor(pieceIndex / grid.cols);
    const vbW = 300 / grid.cols;
    const vbH = 240 / grid.rows;
    const vbX = col * vbW;
    const vbY = row * vbH;

    return (
      <svg
        viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
        className="h-full w-full block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`sky_${theme.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={theme.surfaceBg} />
            <stop offset="100%" stopColor="#FAF7F2" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="300" height="240" fill={`url(#sky_${theme.id})`} />
        <path d="M0 180 Q75 155 150 180 T300 175 L300 240 L0 240 Z" fill="#E1EFE4" />
        <circle cx="245" cy="48" r="24" fill="#FBF1CF" stroke="#E5C86B" strokeWidth="3" />
        <circle cx="72" cy="52" r="18" fill="#FFFFFF" opacity="0.85" />
        <circle cx="92" cy="54" r="14" fill="#FFFFFF" opacity="0.85" />

        {/* Central themed emblems rendered cleanly inside the 300x240 scene */}
        <g transform="translate(24, 96)">
          <rect width="74" height="74" rx="18" fill="#FFFFFF" fillOpacity="0.7" />
          <svg x="7" y="7" width="60" height="60" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="32" fill={secondItem.bgColor} />
            <text x="40" y="45" textAnchor="middle" fontSize="13" fontWeight="700" fill={secondItem.accentColor} fontFamily="Outfit, sans-serif">
              {secondItem.label.slice(0, 7)}
            </text>
          </svg>
        </g>

        <g transform="translate(110, 74)">
          <rect width="92" height="92" rx="24" fill="#FFFFFF" fillOpacity="0.88" stroke={theme.accentHex} strokeWidth="3" />
          <circle cx="46" cy="40" r="22" fill={mainItem.bgColor} />
          <path
            d="M46 22 L51 34 L64 36 L54 45 L57 58 L46 51 L35 58 L38 45 L28 36 L41 34 Z"
            fill={theme.accentHex}
          />
          <text x="46" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#2B2830" fontFamily="Outfit, sans-serif">
            {mainItem.label.slice(0, 12)}
          </text>
        </g>

        <g transform="translate(216, 108)">
          <rect width="64" height="64" rx="16" fill="#FFFFFF" fillOpacity="0.72" />
          <circle cx="32" cy="32" r="20" fill={thirdItem.bgColor} />
          <circle cx="32" cy="32" r="9" fill={thirdItem.accentColor} />
        </g>

        {/* Subtle landmark coordinates so even 36-piece puzzles remain solvable */}
        <text
          x={vbX + 6}
          y={vbY + 14}
          fontSize="10"
          fontWeight="600"
          fill="#2B2830"
          opacity="0.35"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {pieceIndex + 1}
        </text>
      </svg>
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#2B2830]">
            Quebra-Cabeça Gradual · {theme.name}
          </h3>
          <p className="text-sm text-[#5C5763]">
            Nível {age} anos · {grid.total} peças ({grid.cols}×{grid.rows}). Toque em duas peças para
            trocar de lugar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {age <= 3 && (
            <div className="flex items-center gap-1 rounded-xl bg-[#F3EFE8] p-1">
              <button
                type="button"
                onClick={() => setPieces3yo(2)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  pieces3yo === 2 ? 'bg-white text-[#2B2830]' : 'text-[#5C5763]'
                }`}
              >
                2 peças
              </button>
              <button
                type="button"
                onClick={() => setPieces3yo(3)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  pieces3yo === 3 ? 'bg-white text-[#2B2830]' : 'text-[#5C5763]'
                }`}
              >
                3 peças
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#E0EEF8] px-3.5 py-2.5 text-sm font-semibold text-[#25577C] hover:bg-[#D0E4F4] cursor-pointer"
          >
            {showGuide ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            <span>{showGuide ? 'Esconder guia' : 'Ver guia'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playSoftClick();
              resetPuzzle();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE8] px-3.5 py-2.5 text-sm font-semibold text-[#2B2830] hover:bg-[#E7E0D4] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Embaralhar</span>
          </button>
        </div>
      </div>

      {solved && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#E1EFE4] px-5 py-4 text-[#225232]">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span className="font-semibold">
              Incrível! Todas as {grid.total} peças se encaixaram direitinho!
            </span>
          </div>
          <button
            type="button"
            onClick={resetPuzzle}
            className="rounded-xl bg-[#37784C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2E6540] cursor-pointer"
          >
            Montar de novo
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className={showGuide ? 'lg:col-span-8' : 'lg:col-span-12'}>
          <div
            className="mx-auto grid max-w-xl gap-1.5 rounded-2xl border border-[#DDD5C7] bg-[#EFE9DF] p-2"
            style={{
              gridTemplateColumns: `repeat(${grid.cols}, minmax(0, 1fr))`,
              aspectRatio: grid.rows === 1 ? `${grid.cols} / 1.2` : '5 / 4',
            }}
          >
            {board.map((pieceIndex, slotIndex) => {
              const isSelected = selectedPos === slotIndex;
              const isCorrect = pieceIndex === slotIndex;
              return (
                <button
                  key={`${slotIndex}_${pieceIndex}`}
                  type="button"
                  onClick={() => handleTileClick(slotIndex)}
                  aria-label={`Espaço ${slotIndex + 1} com peça ${pieceIndex + 1}`}
                  className={`relative overflow-hidden rounded-xl border-2 transition-transform cursor-pointer ${
                    isSelected
                      ? 'scale-[0.96] border-[#6A4FA3] ring-2 ring-[#6A4FA3]/40'
                      : isCorrect
                      ? 'border-[#89BD97]'
                      : 'border-white hover:border-[#C9C0B2]'
                  }`}
                >
                  {renderPieceView(pieceIndex)}
                </button>
              );
            })}
          </div>
        </div>

        {showGuide && (
          <div className="rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-4 lg:col-span-4">
            <p className="text-sm font-semibold text-[#2B2830]">Cenário completo de apoio</p>
            <p className="mt-1 text-xs text-[#5C5763]">
              Use os números discretos no cantinho ou observe as cores para planejar o encaixe.
            </p>
            <div className="mt-3 flex items-center gap-3 rounded-xl bg-white p-3 border border-[#E5DFD5]">
              <ThemeIllustration motif={mainItem.motif} accentColor={mainItem.accentColor} size={48} />
              <div>
                <p className="text-xs font-semibold text-[#2B2830]">Centro: {mainItem.label}</p>
                <p className="text-xs text-[#5C5763]">
                  Esquerda: {secondItem.label} · Direita: {thirdItem.label}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
