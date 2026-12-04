import React, { useMemo, useState } from 'react';
import { Shuffle, CheckCircle2, Users } from 'lucide-react';
import { HyperfocusThemeMeta, ThemeItem } from '../../data/themes';
import { ThemeIllustration } from '../ThemeIllustration';
import { soundEngine } from '../../utils/soundEngine';

interface StoryCardsGameProps {
  age: number;
  theme: HyperfocusThemeMeta;
  onComplete: () => void;
}

export const StoryCardsGame: React.FC<StoryCardsGameProps> = ({ age, theme, onComplete }) => {
  const cardCount = useMemo(() => {
    if (age <= 3) return 2;
    if (age <= 5) return 3;
    if (age <= 7) return 4;
    return 5;
  }, [age]);

  const [seed, setSeed] = useState(0);
  const [turn, setTurn] = useState<'crianca' | 'responsavel'>('crianca');
  const [storyText, setStoryText] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const drawnCards = useMemo<ThemeItem[]>(() => {
    const start = (seed * 3) % theme.items.length;
    const picked: ThemeItem[] = [];
    for (let i = 0; i < cardCount; i++) {
      picked.push(theme.items[(start + i * 2) % theme.items.length]);
    }
    return picked;
  }, [cardCount, seed, theme.items]);

  const labelsByAge = useMemo(() => {
    if (age <= 4) return ['Quem aparece?', 'O que fez?', 'Como terminou?'];
    if (age <= 7) return ['Início', 'Caminho', 'Emoção', 'Final calmo'];
    if (age <= 10) return ['Personagem', 'Cenário', 'Desafio', 'Ajuda / Ideia', 'Resolução'];
    return ['Situação de amizade', 'Limite ou sentimento', 'Imprevisto', 'Diálogo', 'Acordo respeitoso'];
  }, [age]);

  const drawNewCards = () => {
    soundEngine.playSoftClick();
    setSeed((s) => s + 1);
    setSavedNotice(false);
  };

  const handleSaveStory = () => {
    soundEngine.playSuccess();
    setSavedNotice(true);
    onComplete();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold text-[#2B2830]">
            Conte uma História com Figuras · {theme.name}
          </h3>
          <p className="text-sm text-[#5C5763]">
            {age >= 11
              ? 'Criem juntos uma história sobre amizade, limites e autorregulação usando as 5 cartas.'
              : age >= 8
              ? 'Usem as cartas para inventar uma história em que os personagens resolvem um problema juntos.'
              : `Nível ${age} anos · Sorteei ${cardCount} cartas. Vamos contar uma frase de cada vez!`}
          </p>
        </div>

        <button
          type="button"
          onClick={drawNewCards}
          className="inline-flex items-center gap-2 rounded-xl bg-[#ECE5F8] px-4 py-2.5 text-sm font-semibold text-[#4E387E] hover:bg-[#E1D6F4] cursor-pointer"
        >
          <Shuffle className="h-4 w-4" />
          <span>Sortear novas cartas</span>
        </button>
      </div>

      {/* Turn taking widget */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FBF1CF] px-5 py-3.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#6F5210]">
          <Users className="h-4 w-4" />
          <span>Troca de turnos:</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playSoftClick();
              setTurn('crianca');
            }}
            className={`rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer ${
              turn === 'crianca' ? 'bg-[#946F18] text-white' : 'bg-white text-[#2B2830]'
            }`}
          >
            Minha vez
          </button>
          <button
            type="button"
            onClick={() => {
              soundEngine.playSoftClick();
              setTurn('responsavel');
            }}
            className={`rounded-xl px-4 py-2 text-sm font-semibold cursor-pointer ${
              turn === 'responsavel' ? 'bg-[#946F18] text-white' : 'bg-white text-[#2B2830]'
            }`}
          >
            Sua vez
          </button>
        </div>
      </div>

      {/* Drawn cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {drawnCards.map((item, idx) => (
          <div
            key={`${item.id}_${idx}`}
            className="flex flex-col items-center rounded-2xl border border-[#E5DFD5] bg-white p-4 text-center"
          >
            <span className="text-xs font-semibold text-[#6A4FA3]">
              {labelsByAge[idx] || `Carta ${idx + 1}`}
            </span>
            <div className="my-2">
              <ThemeIllustration motif={item.motif} accentColor={item.accentColor} size={60} />
            </div>
            <p className="text-sm font-bold text-[#2B2830]">{item.label}</p>
            {age >= 7 && (
              <p className="mt-1 text-xs text-[#5C5763] leading-snug">{item.fact}</p>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#E5DFD5] bg-[#FAF7F2] p-5 space-y-3">
        <label htmlFor="story-notes" className="block text-sm font-semibold text-[#2B2830]">
          Quer anotar a história inventada hoje? (Opcional — podem falar em voz alta também!)
        </label>
        <textarea
          id="story-notes"
          rows={3}
          value={storyText}
          onChange={(e) => setStoryText(e.target.value)}
          placeholder={`Ex.: Era uma vez ${drawnCards[0]?.label}, que encontrou ${drawnCards[1]?.label}...`}
          className="w-full rounded-xl border border-[#D8D0C4] bg-white p-3.5 text-sm text-[#2B2830] focus:border-[#6A4FA3] focus:outline-none"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleSaveStory}
            className="inline-flex items-center gap-2 rounded-xl bg-[#37784C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2E6540] cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Concluir História Juntos</span>
          </button>

          {savedNotice && (
            <span className="text-sm font-semibold text-[#225232]">
              História registrada! Parabéns pela imaginação e pela troca de turnos.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
