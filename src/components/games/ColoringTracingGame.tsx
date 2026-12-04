import React, { useEffect, useRef, useState } from 'react';
import { Eraser, RotateCcw, CheckCircle2 } from 'lucide-react';
import { HyperfocusThemeMeta } from '../../data/themes';
import { soundEngine } from '../../utils/soundEngine';

interface ColoringTracingGameProps {
  age: number;
  theme: HyperfocusThemeMeta;
  onComplete: () => void;
}

const PASTEL_COLORS = [
  { name: 'Pêssego', hex: '#F0AE82' },
  { name: 'Lavanda', hex: '#B9A1E3' },
  { name: 'Girassol', hex: '#F0CC68' },
  { name: 'Rosa', hex: '#E89EB6' },
  { name: 'Sálvia', hex: '#88C196' },
  { name: 'Céu', hex: '#8CC0E6' },
];

export const ColoringTracingGame: React.FC<ColoringTracingGameProps> = ({
  age,
  theme,
  onComplete,
}) => {
  const [activeColor, setActiveColor] = useState<string>(PASTEL_COLORS[0].hex);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  // Sunflower / Mandala clickable coloring segments (Age 7)
  const [petalColors, setPetalColors] = useState<string[]>(Array(12).fill('#FAF7F2'));
  const [centerColor, setCenterColor] = useState<string>('#F3EFE8');

  // Pixel art grid (Age 9 = 8x8, Age 10 = 10x10)
  const gridDim = age === 10 ? 10 : 8;
  const [pixelGrid, setPixelGrid] = useState<string[]>(() =>
    Array(gridDim * gridDim).fill('#FAF7F2')
  );

  useEffect(() => {
    setPixelGrid(Array(gridDim * gridDim).fill('#FAF7F2'));
  }, [gridDim]);

  const drawGuideOnCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw age-specific gentle tracing guides
    ctx.save();
    ctx.strokeStyle = '#D5CEC2';
    ctx.lineWidth = age <= 4 ? 10 : 6;
    ctx.setLineDash([12, 10]);
    ctx.lineCap = 'round';

    if (age === 4) {
      // Wide gentle horizontal curve
      ctx.beginPath();
      ctx.moveTo(40, 150);
      ctx.quadraticCurveTo(260, 60, 480, 150);
      ctx.stroke();
    } else if (age === 5) {
      // Large shape of the theme (circle / flower outline)
      ctx.beginPath();
      ctx.arc(260, 150, 88, 0, Math.PI * 2);
      ctx.stroke();
    } else if (age === 6) {
      // Waves & zig-zag
      ctx.beginPath();
      ctx.moveTo(35, 100);
      ctx.bezierCurveTo(130, 30, 190, 170, 280, 100);
      ctx.bezierCurveTo(360, 40, 420, 160, 490, 100);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(40, 235);
      ctx.lineTo(130, 185);
      ctx.lineTo(220, 235);
      ctx.lineTo(310, 185);
      ctx.lineTo(400, 235);
      ctx.lineTo(485, 185);
      ctx.stroke();
    } else if (age >= 11) {
      // Symmetry center line
      ctx.beginPath();
      ctx.moveTo(260, 16);
      ctx.lineTo(260, 284);
      ctx.stroke();
    }
    ctx.restore();
  };

  useEffect(() => {
    drawGuideOnCanvas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [age]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    isDrawingRef.current = true;
    const { x, y } = getPointerPos(e);
    const radius = age <= 4 ? 14 : 7;

    ctx.fillStyle = activeColor;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    if (age >= 11) {
      const mirrorX = canvas.width - x;
      ctx.beginPath();
      ctx.arc(mirrorX, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPointerPos(e);
    const radius = age <= 4 ? 14 : 7;

    ctx.fillStyle = activeColor;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    if (age >= 11) {
      const mirrorX = canvas.width - x;
      ctx.beginPath();
      ctx.arc(mirrorX, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const handlePointerUp = () => {
    if (isDrawingRef.current) {
      isDrawingRef.current = false;
      onComplete();
    }
  };

  const stampThemeShape = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    soundEngine.playSoftClick();
    const cx = 90 + Math.random() * 340;
    const cy = 70 + Math.random() * 160;
    ctx.fillStyle = activeColor;
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2B2830';
    ctx.font = 'bold 12px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(theme.items[0].label.slice(0, 8), cx, cy + 4);
    onComplete();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#2B2830]">
            Colorir e Traçados Calmos
          </h3>
          <p className="text-sm text-[#5C5763]">
            {age === 3 && 'Nível 3 anos · Pintura livre bem larga e suave.'}
            {age === 4 && 'Nível 4 anos · Passe o dedo ou o mouse sobre o caminho pontilhado largo.'}
            {age === 5 && 'Nível 5 anos · Pinte dentro e ao redor da forma grande.'}
            {age === 6 && 'Nível 6 anos · Acompanhe as ondas e o zigue-zague devagar.'}
            {age === 7 && 'Nível 7 anos · Toque nas pétalas do girassol para colorir com calma.'}
            {age === 8 && 'Nível 8 anos · Desenhe livremente ou adicione carimbos do seu tema.'}
            {(age === 9 || age === 10) &&
              `Nível ${age} anos · Grade de Pixel Art (${gridDim}×${gridDim}) em tons pastéis.`}
            {age >= 11 && 'Nível 11–12 anos · Arte simétrica pastel: o desenho se espelha dos dois lados!'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {age === 8 && (
            <button
              type="button"
              onClick={stampThemeShape}
              className="rounded-xl bg-[#ECE5F8] px-3.5 py-2 text-xs font-semibold text-[#4E387E] cursor-pointer"
            >
              + Carimbo de {theme.name}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              soundEngine.playSoftClick();
              drawGuideOnCanvas();
              setPetalColors(Array(12).fill('#FAF7F2'));
              setCenterColor('#F3EFE8');
              setPixelGrid(Array(gridDim * gridDim).fill('#FAF7F2'));
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F3EFE8] px-3.5 py-2 text-xs font-semibold text-[#2B2830] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Limpar</span>
          </button>
        </div>
      </div>

      {/* Color palette */}
      <div className="flex flex-wrap items-center gap-2.5">
        {PASTEL_COLORS.map((c) => (
          <button
            key={c.hex}
            type="button"
            onClick={() => {
              soundEngine.playSoftClick();
              setActiveColor(c.hex);
            }}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer ${
              activeColor === c.hex
                ? 'border-[#2B2830] bg-white ring-2 ring-[#2B2830]/20'
                : 'border-[#E5DFD5] bg-[#FAF7F2]'
            }`}
          >
            <span className="h-4 w-4 rounded-full" style={{ backgroundColor: c.hex }} />
            <span>{c.name}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={() => setActiveColor('#FFFFFF')}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
            activeColor === '#FFFFFF' ? 'border-[#2B2830] bg-white' : 'border-[#E5DFD5] bg-[#FAF7F2]'
          }`}
        >
          <Eraser className="h-3.5 w-3.5" />
          <span>Borracha</span>
        </button>
      </div>

      {/* Age 7 Sunflower Mandala */}
      {age === 7 ? (
        <div className="flex flex-col items-center rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-6">
          <svg width="280" height="280" viewBox="0 0 280 280" className="max-w-full">
            {petalColors.map((col, idx) => (
              <ellipse
                key={idx}
                cx="140"
                cy="48"
                rx="22"
                ry="44"
                fill={col}
                stroke="#8D857A"
                strokeWidth="2"
                transform={`rotate(${idx * 30} 140 140)`}
                className="cursor-pointer transition-colors"
                onClick={() => {
                  soundEngine.playSoftClick();
                  setPetalColors((prev) => prev.map((c, i) => (i === idx ? activeColor : c)));
                  onComplete();
                }}
              />
            ))}
            <circle
              cx="140"
              cy="140"
              r="46"
              fill={centerColor}
              stroke="#7C563C"
              strokeWidth="2.5"
              className="cursor-pointer"
              onClick={() => {
                soundEngine.playSoftClick();
                setCenterColor(activeColor);
                onComplete();
              }}
            />
          </svg>
          <p className="mt-2 text-xs text-[#5C5763]">
            Toque em cada pétala e no miolo para preencher com sua cor escolhida.
          </p>
        </div>
      ) : age === 9 || age === 10 ? (
        <div className="flex flex-col items-center rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-5">
          <div
            className="grid gap-1 rounded-xl border border-[#D8D0C4] bg-white p-2"
            style={{ gridTemplateColumns: `repeat(${gridDim}, minmax(0, 1fr))` }}
          >
            {pixelGrid.map((cellColor, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  soundEngine.playSoftClick();
                  setPixelGrid((prev) => prev.map((c, i) => (i === idx ? activeColor : c)));
                  onComplete();
                }}
                style={{ backgroundColor: cellColor }}
                className="h-7 w-7 sm:h-8 sm:w-8 rounded-md border border-[#EAE4DA] cursor-pointer"
                aria-label={`Quadrado ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#D8D0C4] bg-white">
          <canvas
            ref={canvasRef}
            width={520}
            height={300}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="h-auto w-full touch-none cursor-crosshair"
          />
        </div>
      )}

      <div className="flex items-center gap-2 text-xs font-medium text-[#37784C]">
        <CheckCircle2 className="h-4 w-4" />
        <span>Não existe desenho certo ou errado — aproveite o movimento calmo.</span>
      </div>
    </div>
  );
};
