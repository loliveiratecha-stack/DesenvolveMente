import React, { useState } from 'react';
import { CheckCircle2, Sparkles, Star, X } from 'lucide-react';
import { ChildProfile } from '../types/app';
import { getThemeVisualSpec } from '../data/themeVisualConfig';
import { soundEngine } from '../utils/soundEngine';

interface ThemeChallengeModalProps {
  profile: ChildProfile;
  onClose: () => void;
  onCelebrate?: () => void;
}

export const ThemeChallengeModal: React.FC<ThemeChallengeModalProps> = ({
  profile,
  onClose,
  onCelebrate,
}) => {
  const spec = getThemeVisualSpec(profile.hyperfocusThemes, profile.customThemeName);
  const isSoundSensitive = profile.sensitivities.includes('som');
  const ageBracket = profile.age <= 5 ? '3_5' : profile.age <= 8 ? '6_8' : '9_12';
  const questions = spec.challengesByAge[ageBracket];

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = questions[index];

  const handleChoose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const isCorrect = optIdx === currentQ.correctIndex;
    if (isCorrect) {
      setScore((s) => s + 1);
      if (!isSoundSensitive) soundEngine.playMatch();
    } else if (!isSoundSensitive) {
      soundEngine.playSoftClick();
    }
  };

  const handleNext = () => {
    if (!isSoundSensitive) soundEngine.playSoftClick();
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
      if (!isSoundSensitive) soundEngine.playThemeSound(spec.id, isSoundSensitive);
      onCelebrate?.();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#272238]/35 px-4 py-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="challenge-modal-title"
    >
      <div className="w-full max-w-lg rounded-[28px] border-2 border-[#E5DDF5] bg-[#FFFFFF] p-6 shadow-lg sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAE2FC] text-xl">
              {spec.emoji}
            </span>
            <div>
              <h2 id="challenge-modal-title" className="font-display text-lg font-bold text-[#272238]">
                {spec.challengeTitle}
              </h2>
              <p className="text-xs text-[#5D5473]">
                Adaptado para {profile.name} · {profile.age} anos · Sem cronômetro
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar desafio"
            className="rounded-xl p-2 text-[#5D5473] hover:bg-[#F3EEFC] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!finished ? (
          <div className="mt-5 space-y-4">
            <p className="text-xs font-medium text-[#5D5473]">{spec.challengeIntro}</p>

            {/* Step dots */}
            <div className="flex items-center gap-2">
              {questions.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2 flex-1 rounded-full ${
                    idx < index
                      ? 'bg-[#82CA96]'
                      : idx === index
                      ? 'bg-[#6C4AB6]'
                      : 'bg-[#ECE7F7]'
                  }`}
                />
              ))}
              <span className="text-xs font-bold text-[#5D5473] tabular-nums">
                {index + 1}/{questions.length}
              </span>
            </div>

            <div
              style={{ background: spec.heroGradient }}
              className="rounded-2xl p-4 sm:p-5"
            >
              <p className="font-display text-base font-bold text-[#272238] leading-snug">
                {currentQ.prompt}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, optIdx) => {
                const isChosen = selected === optIdx;
                const isRight = optIdx === currentQ.correctIndex;
                let styleClass =
                  'border-[#E2DAF2] bg-[#FAF8FF] text-[#272238] hover:bg-[#F0EAFD]';
                if (selected !== null) {
                  if (isRight) {
                    styleClass = 'border-[#498A5F] bg-[#E0F3E5] text-[#1F4B32]';
                  } else if (isChosen) {
                    styleClass = 'border-[#E8B2A2] bg-[#FDE5DC] text-[#7A3528]';
                  }
                }
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleChoose(optIdx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors cursor-pointer ${styleClass}`}
                  >
                    <span>{opt}</span>
                    {selected !== null && isRight && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2E7D4B]" />
                    )}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className="space-y-3 rounded-2xl bg-[#FFF8E6] border border-[#F2DF9F] p-4">
                <p className="text-xs font-semibold leading-relaxed text-[#5E450A]">
                  {selected === currentQ.correctIndex
                    ? currentQ.feedback
                    : `Quase lá! ${currentQ.feedback}`}
                </p>
                <button
                  type="button"
                  onClick={handleNext}
                  style={{ backgroundColor: spec.ctaBg }}
                  className="w-full rounded-xl px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
                >
                  {index + 1 < questions.length ? 'Próxima descoberta →' : 'Concluir desafio ★'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4 text-center py-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#FFF3CE] text-[#E0A52B]">
              <Star className="h-9 w-9 fill-[#F7CC5B]" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#272238]">
              Parabéns, {profile.name}!
            </h3>
            <p className="text-sm text-[#5D5473] leading-relaxed">
              Você explorou todas as descobertas do tema{' '}
              <strong>{spec.subtitleLabel}</strong> no seu próprio ritmo ({score} de{' '}
              {questions.length} acertos)!
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                style={{ backgroundColor: spec.ctaBg }}
                className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>Continuar explorando</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
