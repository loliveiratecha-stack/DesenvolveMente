import React, { useState } from 'react';
import {
  ChevronDown,
  Gamepad2,
  Music,
  Plus,
  Sparkles,
  Star,
  VolumeX,
  ClipboardCheck,
} from 'lucide-react';
import { ChildProfile, GameId, HyperfocusThemeId, SidebarSection } from '../types/app';
import { HYPERFOCUS_THEMES } from '../data/themes';
import { FOREST_BADGES, getThemeVisualSpec, THEME_VISUAL_SPECS } from '../data/themeVisualConfig';
import { ThemeGreetingIcon, ThemeHeroIllustration } from './ThemeHeroIllustrations';
import { FamilyChildIllustration } from './MascotIllustrations';
import { ThemeChallengeModal } from './ThemeChallengeModal';
import { soundEngine } from '../utils/soundEngine';

interface HomeDashboardProps {
  profile: ChildProfile;
  allProfiles: ChildProfile[];
  onNavigate: (section: SidebarSection) => void;
  onLaunchGame: (gameId: GameId) => void;
  onOverrideAge: (age: number) => void;
  onChangeTheme: (themeId: HyperfocusThemeId) => void;
  onChangeForestBadge: (badgeId: string) => void;
  onSwitchProfile: (profileId: string) => void;
  onOpenAddProfile: () => void;
  onOpenAdjustProfile: () => void;
  onRecordChallengeComplete?: () => void;
  observationCount?: number;
}

const THEME_PICKER_ORDER: HyperfocusThemeId[] = [
  'dinossauros',
  'numeros',
  'animais',
  'trem',
  'espaco',
  'floresta',
  'planetas',
  'carros',
  'musicas',
  'plantas',
  'flores',
  'personalizado',
];

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  profile,
  allProfiles,
  onNavigate,
  onLaunchGame,
  onOverrideAge,
  onChangeTheme,
  onChangeForestBadge,
  onSwitchProfile,
  onOpenAddProfile,
  onOpenAdjustProfile,
  onRecordChallengeComplete,
  observationCount = 0,
}) => {
  const themeId = profile.hyperfocusThemes[0] || 'dinossauros';
  const spec = getThemeVisualSpec(profile.hyperfocusThemes, profile.customThemeName);
  const isSoundSensitive = profile.sensitivities.includes('som');

  const [confettiBurst, setConfettiBurst] = useState(false);
  const [challengeOpen, setChallengeOpen] = useState(false);

  const triggerHeroAction = () => {
    if (!isSoundSensitive) {
      soundEngine.playThemeSound(themeId, false);
    }
    setConfettiBurst(true);
    window.setTimeout(() => setConfettiBurst(false), 1200);
    setChallengeOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Greeting & Interactive Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <ThemeGreetingIcon themeId={themeId} />
          <div>
            <h1 className="font-display text-2xl font-bold text-[#272238] sm:text-3xl">
              Olá, Família!
            </h1>
            <p className="text-sm font-medium text-[#5D5473]">
              Que bom ter vocês por aqui! · Tema favorito:{' '}
              <strong className="text-[#272238]">{spec.subtitleLabel}</strong>
            </p>
          </div>
        </div>

        {/* Interactive Selectors: Theme, Level (Age), and Child Profile */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Quick Theme Selector */}
          <label className="inline-flex items-center gap-1.5 rounded-2xl border border-[#DCE4F7] bg-white px-3 py-2 text-xs font-bold text-[#3449B8]">
            <span>Tema:</span>
            <select
              value={themeId}
              onChange={(e) => {
                const next = e.target.value as HyperfocusThemeId;
                if (!isSoundSensitive) soundEngine.playSoftClick();
                onChangeTheme(next);
              }}
              aria-label="Selecionar tema do aplicativo"
              className="bg-transparent font-bold text-[#272238] focus:outline-none cursor-pointer"
            >
              {THEME_PICKER_ORDER.map((tId) => (
                <option key={tId} value={tId}>
                  {THEME_VISUAL_SPECS[tId].emoji} {HYPERFOCUS_THEMES[tId].name}
                </option>
              ))}
            </select>
          </label>

          {/* Interactive Age / Level Selector */}
          <label className="inline-flex items-center gap-1.5 rounded-2xl border border-[#DCE4F7] bg-white px-3 py-2 text-xs font-bold text-[#3449B8]">
            <span>Nível:</span>
            <select
              value={profile.age}
              onChange={(e) => {
                if (!isSoundSensitive) soundEngine.playSoftClick();
                onOverrideAge(Number(e.target.value));
              }}
              aria-label="Ajustar nível de idade"
              className="bg-transparent font-bold text-[#272238] focus:outline-none cursor-pointer tabular-nums"
            >
              {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((yr) => (
                <option key={yr} value={yr}>
                  {yr} anos
                </option>
              ))}
            </select>
          </label>

          {/* Interactive Profile Switcher / Add Profile */}
          <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[#DCE4F7] bg-white px-2.5 py-1.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF2FF] text-xs font-bold text-[#536DFE]">
              {profile.name.slice(0, 1).toUpperCase()}
            </span>
            <select
              value={profile.id}
              onChange={(e) => {
                if (e.target.value === '__add_new__') {
                  onOpenAddProfile();
                } else {
                  if (!isSoundSensitive) soundEngine.playSoftClick();
                  onSwitchProfile(e.target.value);
                }
              }}
              aria-label="Alternar ou adicionar perfil da criança"
              className="bg-transparent text-xs font-bold text-[#272238] focus:outline-none cursor-pointer pr-1"
            >
              {allProfiles.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
              <option value="__add_new__">+ Adicionar perfil...</option>
            </select>
            <button
              type="button"
              onClick={onOpenAdjustProfile}
              title="Ajustar perfil"
              className="rounded-lg p-1 text-[#5D5473] hover:bg-[#EEF2FF] cursor-pointer"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Optional Forest Badge Customizer when Forest theme is active */}
      {themeId === 'floresta' && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#CBEAD7] bg-[#EFFAF3] px-4 py-2.5">
          <span className="text-xs font-bold text-[#27633B]">
            Insígnia da Floresta de {profile.name}:
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {FOREST_BADGES.map((b) => {
              const active = (profile.forestBadge || 'raposa') === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    if (!isSoundSensitive) soundEngine.playSoftClick();
                    onChangeForestBadge(b.id);
                  }}
                  className={`rounded-xl px-2.5 py-1 text-xs font-bold cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#37784C] text-white'
                      : 'bg-white text-[#27633B] hover:bg-[#DCF3E4]'
                  }`}
                >
                  {b.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Hero Banner adapted to chosen theme */}
      <section
        style={{ background: spec.heroGradient }}
        className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[28px] border border-white/80 p-6 sm:p-8 md:grid-cols-12"
      >
        {/* Confetti burst layer when clicking "Vamos lá!" */}
        {confettiBurst && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex flex-wrap items-center justify-around px-6 py-4"
          >
            {Array.from({ length: 10 }).map((_, idx) => (
              <span
                key={idx}
                className="text-2xl animate-bounce"
                style={{ animationDelay: `${(idx % 4) * 60}ms` }}
              >
                {spec.confettiTokens[idx % spec.confettiTokens.length]}
              </span>
            ))}
          </div>
        )}

        <div className="relative z-10 md:col-span-7 space-y-4">
          <h2
            style={{ color: spec.heroTextColor }}
            className="font-display text-2xl font-bold leading-tight sm:text-3xl text-balance"
          >
            {spec.heroTitle}
          </h2>
          <p
            style={{ color: spec.heroSubColor }}
            className="text-sm sm:text-base leading-relaxed"
          >
            Atividades pensadas para <strong>{profile.name}</strong> no nível de{' '}
            <strong>{profile.age} anos</strong> com o tema{' '}
            <strong>{spec.subtitleLabel}</strong>, sempre no seu próprio ritmo.
          </p>

          {themeId === 'carros' && isSoundSensitive && (
            <p className="inline-flex items-center gap-1.5 rounded-xl bg-white/85 px-3 py-1.5 text-xs font-semibold text-[#9E3E5D]">
              <VolumeX className="h-3.5 w-3.5" />
              <span>Sensibilidade sonora ativa: os sons de corrida ficam desligados.</span>
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={triggerHeroAction}
              style={{ backgroundColor: spec.ctaBg }}
              className="inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>Vamos lá!</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!isSoundSensitive) soundEngine.playSoftClick();
                onNavigate('jogos');
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-white/85 px-5 py-3.5 text-sm font-bold text-[#272238] hover:bg-white transition-colors cursor-pointer"
            >
              <Gamepad2 className="h-4 w-4" />
              <span>Ver todos os jogos</span>
            </button>
          </div>
        </div>

        <div className="relative z-10 flex justify-center md:col-span-5">
          <ThemeHeroIllustration themeId={themeId} />
        </div>
      </section>

      {/* 3 Theme Quick Activity Shortcuts */}
      <section aria-labelledby="today-activities" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="today-activities" className="font-display text-xl font-bold text-[#272238]">
            Atividades em destaque ({spec.subtitleLabel})
          </h2>
          <button
            type="button"
            onClick={onOpenAddProfile}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#536DFE] hover:underline cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Adicionar perfil</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {spec.quickCards.map((card, idx) => {
            const Icon =
              card.action.type === 'section' && card.action.section === 'musica'
                ? Music
                : card.action.type === 'challenge'
                ? Star
                : Gamepad2;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  if (!isSoundSensitive) soundEngine.playKalimbaNote(idx + 2);
                  if (card.action.type === 'game') {
                    onLaunchGame(card.action.gameId);
                  } else if (card.action.type === 'section') {
                    onNavigate(card.action.section);
                  } else {
                    setChallengeOpen(true);
                  }
                }}
                style={{ backgroundColor: card.bg }}
                className="flex items-center gap-4 rounded-3xl border border-white/80 p-5 text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <div
                  style={{ backgroundColor: card.iconBg, color: card.iconColor }}
                  className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl"
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <span className="block font-display text-base font-bold text-[#272238]">
                    {card.title}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#4E4663]">{card.subtitle}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Highlight Card: Conheça melhor o desenvolvimento do seu filho */}
      <section
        aria-labelledby="family-observation-highlight"
        className="grid grid-cols-1 items-center gap-5 rounded-[28px] border-2 border-[#E3D7FA] bg-gradient-to-r from-[#F6F0FF] via-[#FFF8F1] to-[#EEF8F2] p-5 sm:p-7 md:grid-cols-12"
      >
        <div className="flex justify-center md:col-span-4">
          <FamilyChildIllustration className="h-36 w-48 sm:h-40 sm:w-52" />
        </div>

        <div className="md:col-span-8 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-2xl bg-white/90 px-3 py-1 text-xs font-bold text-[#614C94]">
            <ClipboardCheck className="h-3.5 w-3.5 text-[#7B5EC4]" />
            <span>Observação Familiar</span>
            {observationCount > 0 && (
              <span className="rounded-xl bg-[#EDE5FF] px-2 py-0.5 text-[11px] font-bold text-[#523B94] tabular-nums">
                {observationCount} {observationCount === 1 ? 'registro salvo' : 'registros salvos'}
              </span>
            )}
          </div>

          <h2
            id="family-observation-highlight"
            className="font-display text-xl sm:text-2xl font-bold text-[#272238] text-balance"
          >
            Vamos conhecer melhor seu filho?
          </h2>

          <p className="text-sm sm:text-base text-[#5D5473] leading-relaxed">
            Responda a algumas perguntas sobre o desenvolvimento e o comportamento da criança.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                if (!isSoundSensitive) soundEngine.playSoftClick();
                onNavigate('questionario');
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#6B4EC2] px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#5B3FB0] transition-colors cursor-pointer"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>Começar questionário</span>
            </button>

            {observationCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (!isSoundSensitive) soundEngine.playSoftClick();
                  onNavigate('questionario');
                }}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#DDD0F7] bg-white px-5 py-3.5 text-sm font-bold text-[#523B94] hover:bg-[#F5EFFF] transition-colors cursor-pointer"
              >
                <span>Ver observações salvas</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {challengeOpen && (
        <ThemeChallengeModal
          profile={profile}
          onClose={() => setChallengeOpen(false)}
          onCelebrate={onRecordChallengeComplete}
        />
      )}
    </div>
  );
};
