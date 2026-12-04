import React from 'react';
import {
  Home,
  Gamepad2,
  Music,
  Dribbble,
  Users,
  Settings,
  Trophy,
  Volume2,
  VolumeX,
  ClipboardCheck,
} from 'lucide-react';
import { ChildProfile, SidebarSection } from '../types/app';
import { GardenBackground } from './GardenBackground';
import { ThemeHeaderLogo } from './ThemeHeroIllustrations';
import { getThemeVisualSpec } from '../data/themeVisualConfig';
import { soundEngine } from '../utils/soundEngine';

interface AppShellProps {
  profile: ChildProfile;
  activeSection: SidebarSection;
  onSelectSection: (section: SidebarSection) => void;
  onOpenAdjustProfile: () => void;
  onReturnWelcome: () => void;
  children: React.ReactNode;
}

const SIDEBAR_ITEMS: Array<{
  id: SidebarSection;
  label: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'inicio', label: 'Início', icon: Home },
  { id: 'jogos', label: 'Jogos', icon: Gamepad2 },
  { id: 'progresso', label: 'Meu Progresso', icon: Trophy },
  { id: 'musica', label: 'Música', icon: Music },
  { id: 'esportes', label: 'Esportes', icon: Dribbble },
  { id: 'questionario', label: 'Conheça melhor', icon: ClipboardCheck },
  { id: 'guia', label: 'Guia da Família', icon: Users },
];

export const AppShell: React.FC<AppShellProps> = ({
  profile,
  activeSection,
  onSelectSection,
  onOpenAdjustProfile,
  onReturnWelcome,
  children,
}) => {
  const themeId = profile.hyperfocusThemes[0] || 'dinossauros';
  const spec = getThemeVisualSpec(profile.hyperfocusThemes, profile.customThemeName);
  const isSoundSensitive = profile.sensitivities.includes('som');

  const canvasStyle: React.CSSProperties = spec.dottedMathPaper
    ? {
        backgroundColor: spec.canvasBg,
        backgroundImage: 'radial-gradient(#C5DCF2 1.4px, transparent 1.4px)',
        backgroundSize: '20px 20px',
      }
    : {
        backgroundColor: spec.canvasBg,
      };

  return (
    <div
      className="relative min-h-screen px-2 py-3 sm:px-6 sm:py-6 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #E6F3FC 0%, #F5F0FC 55%, #DCF0D4 100%)',
      }}
    >
      <GardenBackground />

      <div className="relative z-10 mx-auto max-w-6xl overflow-hidden rounded-[28px] border-2 border-[#DCE4F7] bg-[#FFFFFF]/96 shadow-sm backdrop-blur-sm">
        {/* Top clean white header adapted to active theme */}
        <header
          style={{ backgroundColor: spec.headerBg }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8EDF8] px-5 py-3"
        >
          <button
            type="button"
            onClick={() => {
              if (!isSoundSensitive) soundEngine.playSoftClick();
              onReturnWelcome();
            }}
            className="flex items-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ThemeHeaderLogo themeId={themeId} />
            <span className="font-display text-base font-bold text-[#272238]">
              DesenvolveMente
            </span>
          </button>

          <nav
            aria-label="Navegação rápida"
            className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-xs font-semibold text-[#5D5473]"
          >
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (!isSoundSensitive) soundEngine.playSoftClick();
                  onSelectSection(item.id);
                }}
                className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? 'text-[#3449B8] border-b-2 border-[#536DFE]'
                    : 'hover:text-[#272238]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {isSoundSensitive ? (
              <span
                title="Sensibilidade sonora ativada na anamnese"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FCE4EC] px-3 py-1.5 text-xs font-bold text-[#9E3E5D] whitespace-nowrap shrink-0"
              >
                <VolumeX className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Modo silencioso</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => soundEngine.playThemeSound(themeId, false)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF2FF] px-3 py-1.5 text-xs font-bold text-[#3449B8] hover:bg-[#E0E7FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{spec.soundButtonLabel}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (!isSoundSensitive) soundEngine.playSoftClick();
                onOpenAdjustProfile();
              }}
              className="rounded-xl bg-[#536DFE] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#3F58E2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ajustar Perfil
            </button>
          </div>
        </header>

        {/* Main Sidebar (#DCE4F7) + Content Area (#F7F9FC) */}
        <div className="flex flex-col md:flex-row min-h-[620px]">
          <aside
            aria-label="Menu lateral"
            style={{ backgroundColor: spec.sidebarBg }}
            className="flex md:w-28 lg:w-32 shrink-0 flex-row md:flex-col items-center justify-between border-b md:border-b-0 md:border-r border-[#CFD9F0] px-2 py-2.5 md:py-5 overflow-x-auto"
          >
            <div className="flex flex-row md:flex-col items-center gap-1.5 md:gap-2 w-full justify-around md:justify-start">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (!isSoundSensitive) soundEngine.playSoftClick();
                      onSelectSection(item.id);
                    }}
                    className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-2.5 py-2.5 md:w-24 text-center transition-all cursor-pointer shrink-0 ${
                      active
                        ? 'bg-white text-[#272238] shadow-sm'
                        : 'text-[#424E6E] hover:bg-white/60 hover:text-[#272238]'
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${active ? 'text-[#536DFE]' : ''}`} />
                    <span className="text-[11px] font-bold leading-tight whitespace-nowrap">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                if (!isSoundSensitive) soundEngine.playSoftClick();
                onSelectSection('config');
              }}
              className={`hidden md:flex flex-col items-center justify-center gap-1 rounded-2xl px-3 py-2.5 w-24 text-center transition-all cursor-pointer ${
                activeSection === 'config'
                  ? 'bg-white text-[#272238] shadow-sm'
                  : 'text-[#424E6E] hover:bg-white/60'
              }`}
            >
              <Settings className="h-5 w-5" />
              <span className="text-[11px] font-bold whitespace-nowrap">Anamnese</span>
            </button>
          </aside>

          {/* Main View Canvas */}
          <div style={canvasStyle} className="flex-1 p-5 sm:p-7">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
