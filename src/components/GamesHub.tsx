import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Gamepad2, SlidersHorizontal } from 'lucide-react';
import {
  ChildProfile,
  GameCategoryId,
  GameId,
  HyperfocusThemeId,
  ProgressState,
} from '../types/app';
import { getActiveThemeMeta, HYPERFOCUS_THEMES } from '../data/themes';
import { ThemeIllustration, EmotionFaceSVG } from './ThemeIllustration';
import { soundEngine } from '../utils/soundEngine';

import { MemoryGame } from './games/MemoryGame';
import { PuzzleGame } from './games/PuzzleGame';
import { SequenceDominoGame } from './games/SequenceDominoGame';
import { EmotionsGame } from './games/EmotionsGame';
import { StoryCardsGame } from './games/StoryCardsGame';
import { CooperativeRulesGame } from './games/CooperativeRulesGame';
import { RhythmSoundsGame } from './games/RhythmSoundsGame';
import { ColoringTracingGame } from './games/ColoringTracingGame';
import { TactileGuideGame } from './games/TactileGuideGame';
import { StatuePauseGame } from './games/StatuePauseGame';
import { MotorCircuitGame } from './games/MotorCircuitGame';
import { VisualPerceptionGame } from './games/VisualPerceptionGame';

interface GamesHubProps {
  profile: ChildProfile;
  progress: ProgressState;
  initialGame?: GameId | null;
  onBackHome: () => void;
  onRecordGameComplete: (gameId: GameId) => void;
  onToggleTactile: (id: string) => void;
  onAddCustomRule: (rule: string) => void;
  onOverrideAge: (age: number) => void;
}

interface GameCardSpec {
  id: GameId;
  category: GameCategoryId;
  title: string;
  featured: boolean;
  bg: string;
  desc: (age: number) => string;
}

const ALL_GAMES: GameCardSpec[] = [
  {
    id: 'memoria',
    category: 'atencao',
    title: 'Memória Visual',
    featured: true,
    bg: '#DFEEFF',
    desc: (age) =>
      age <= 4
        ? `${age === 3 ? '4' : '6'} cartas grandes`
        : age === 10
        ? 'Associação curiosidade + figura'
        : age === 12
        ? '30 cartas ou Sequência Reversa'
        : `${age <= 7 ? (age - 2) * 2 + 4 : age === 8 ? 16 : age === 9 ? 20 : 24} cartas sem pressa`,
  },
  {
    id: 'quebra-cabeca',
    category: 'atencao',
    title: 'Quebra-Cabeça',
    featured: true,
    bg: '#FDE5DC',
    desc: (age) => {
      const pieces: Record<number, string> = {
        3: '2 a 3 peças grandes',
        4: '4 peças (2×2)',
        5: '6 peças suaves',
        6: '9 peças (3×3)',
        7: '12 peças (4×3)',
        8: '16 peças (4×4)',
        9: '20 peças (5×4)',
        10: '25 peças (5×5)',
        11: '30 peças (6×5)',
        12: '36 peças (6×6)',
      };
      return pieces[age] || 'Encaixes graduais';
    },
  },
  {
    id: 'sequencia',
    category: 'atencao',
    title: 'Sequência e Padrões',
    featured: true,
    bg: '#FFF3CE',
    desc: (age) =>
      age <= 5
        ? 'Dominó visual e pares simples'
        : age <= 8
        ? 'Padrões e sequências lógicas'
        : age === 9
        ? 'Padrões de simetria'
        : age === 10
        ? 'Matriz lógica 3×3'
        : 'Planejamento e enigmas visuais',
  },
  {
    id: 'emocoes',
    category: 'emocoes',
    title: 'Jogo das Emoções',
    featured: true,
    bg: '#FCE4EC',
    desc: (age) =>
      age === 3
        ? 'Alegre, triste, bravo e sono'
        : age <= 8
        ? 'Situações e estratégias calmas'
        : age === 12
        ? 'Comunicação assertiva'
        : 'Empatia, limites e alívio',
  },
  {
    id: 'historia',
    category: 'emocoes',
    title: 'Histórias com Figuras',
    featured: true,
    bg: '#EAE2FC',
    desc: (age) =>
      age <= 5
        ? '3 cartas e turnos minha vez / sua vez'
        : 'Crie histórias juntos com cartas do tema',
  },
  {
    id: 'colorir',
    category: 'sensorial',
    title: 'Pintura Digital',
    featured: true,
    bg: '#E0F3E5',
    desc: (age) =>
      age <= 4
        ? 'Pintura livre e traçados largos'
        : age === 7
        ? 'Mandala de girassol em tons pastéis'
        : age >= 9
        ? 'Pixel art e arte simétrica zen'
        : 'Colorir formas e ondas suaves',
  },
  {
    id: 'regras',
    category: 'emocoes',
    title: 'Regras e Cooperação',
    featured: false,
    bg: '#FFF3CE',
    desc: () => 'Inventar regras gentis e desafios em dupla',
  },
  {
    id: 'ritmos',
    category: 'sensorial',
    title: 'Ritmos e Sons Suaves',
    featured: false,
    bg: '#EAE2FC',
    desc: (age) =>
      age === 3
        ? 'Sons calmos ao toque'
        : age >= 11
        ? 'Estúdio zen e respiração'
        : 'Repetir batidas e criar melodias',
  },
  {
    id: 'tatil',
    category: 'sensorial',
    title: 'Exploração Tátil',
    featured: false,
    bg: '#FDE5DC',
    desc: () => 'Massinha, areia e texturas fora da tela',
  },
  {
    id: 'estatua',
    category: 'motor',
    title: 'Estátua e Pausa',
    featured: false,
    bg: '#E0F3E5',
    desc: (age) =>
      age === 8 || age >= 11
        ? 'Comando invertido (Sol = parar, Lua = palma)'
        : 'Treinar pausa e equilíbrio corporal',
  },
  {
    id: 'circuito',
    category: 'motor',
    title: 'Circuito Motor',
    featured: false,
    bg: '#DFEEFF',
    desc: (age) => (age <= 5 ? 'Circuito de 3 passos' : '4 a 5 movimentos com direção'),
  },
  {
    id: 'percepcao',
    category: 'motor',
    title: 'Percepção Visual',
    featured: false,
    bg: '#FCE4EC',
    desc: (age) =>
      age === 9
        ? 'Encontrar 4 diferenças sutis'
        : age === 12
        ? 'Busca avançada com pistas'
        : 'Achar figuras na cena sem pressa',
  },
];

export const GamesHub: React.FC<GamesHubProps> = ({
  profile,
  progress,
  initialGame = null,
  onBackHome,
  onRecordGameComplete,
  onToggleTactile,
  onAddCustomRule,
  onOverrideAge,
}) => {
  const [activeGame, setActiveGame] = useState<GameId | null>(initialGame);
  const [showAllGames, setShowAllGames] = useState<boolean>(false);
  const [catFilter, setCatFilter] = useState<'all' | GameCategoryId>('all');
  const [themeOverride, setThemeOverride] = useState<HyperfocusThemeId>(
    profile.hyperfocusThemes[0] || 'animais'
  );

  const activeTheme = useMemo(
    () => getActiveThemeMeta(profile.hyperfocusThemes, profile.customThemeName, themeOverride),
    [profile.hyperfocusThemes, profile.customThemeName, themeOverride]
  );

  const visibleCards = useMemo(() => {
    if (catFilter !== 'all') {
      return ALL_GAMES.filter((g) => g.category === catFilter);
    }
    return showAllGames ? ALL_GAMES : ALL_GAMES.filter((g) => g.featured);
  }, [catFilter, showAllGames]);

  const renderCardIcon = (id: GameId, idx: number) => {
    if (id === 'emocoes') {
      return <EmotionFaceSVG emotion="alegre" size={62} />;
    }
    const item = activeTheme.items[(idx * 2) % activeTheme.items.length];
    return <ThemeIllustration motif={item.motif} accentColor={item.accentColor} size={62} />;
  };

  const renderActiveGame = () => {
    switch (activeGame) {
      case 'memoria':
        return <MemoryGame age={profile.age} theme={activeTheme} onComplete={() => onRecordGameComplete('memoria')} />;
      case 'quebra-cabeca':
        return <PuzzleGame age={profile.age} theme={activeTheme} onComplete={() => onRecordGameComplete('quebra-cabeca')} />;
      case 'sequencia':
        return <SequenceDominoGame age={profile.age} theme={activeTheme} onComplete={() => onRecordGameComplete('sequencia')} />;
      case 'emocoes':
        return <EmotionsGame age={profile.age} theme={activeTheme} onComplete={() => onRecordGameComplete('emocoes')} />;
      case 'historia':
        return <StoryCardsGame age={profile.age} theme={activeTheme} onComplete={() => onRecordGameComplete('historia')} />;
      case 'regras':
        return (
          <CooperativeRulesGame
            age={profile.age}
            theme={activeTheme}
            savedRules={progress.customRulesCreated}
            onAddRule={onAddCustomRule}
            onComplete={() => onRecordGameComplete('regras')}
          />
        );
      case 'ritmos':
        return <RhythmSoundsGame age={profile.age} theme={activeTheme} onComplete={() => onRecordGameComplete('ritmos')} />;
      case 'colorir':
        return <ColoringTracingGame age={profile.age} theme={activeTheme} onComplete={() => onRecordGameComplete('colorir')} />;
      case 'tatil':
        return (
          <TactileGuideGame
            age={profile.age}
            sensitivities={profile.sensitivities}
            checkedIds={progress.tactileChecked}
            onToggleChecked={(id) => {
              onToggleTactile(id);
              onRecordGameComplete('tatil');
            }}
          />
        );
      case 'estatua':
        return <StatuePauseGame age={profile.age} theme={activeTheme} onComplete={() => onRecordGameComplete('estatua')} />;
      case 'circuito':
        return <MotorCircuitGame age={profile.age} theme={activeTheme} onComplete={() => onRecordGameComplete('circuito')} />;
      case 'percepcao':
        return <VisualPerceptionGame age={profile.age} theme={activeTheme} onComplete={() => onRecordGameComplete('percepcao')} />;
      default:
        return null;
    }
  };

  if (activeGame) {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEAF8] pb-4">
          <button
            type="button"
            onClick={() => {
              soundEngine.playSoftClick();
              setActiveGame(null);
            }}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#EDE7FA] px-4 py-2.5 text-sm font-bold text-[#493280] hover:bg-[#E1D8F6] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar aos Jogos</span>
          </button>

          <label className="inline-flex items-center gap-2 rounded-xl border border-[#E5DDF5] bg-white px-3 py-2 text-xs font-bold text-[#5D5473]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#6C4AB6]" />
            <span>Nível:</span>
            <select
              value={profile.age}
              onChange={(e) => {
                soundEngine.playSoftClick();
                onOverrideAge(Number(e.target.value));
              }}
              className="bg-transparent font-bold text-[#272238] focus:outline-none cursor-pointer tabular-nums"
            >
              {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((yr) => (
                <option key={yr} value={yr}>
                  {yr} anos
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="rounded-3xl border border-[#ECE6F7] bg-white p-5 sm:p-6">
          {renderActiveGame()}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header matching Screen 4 */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DFEEFF] text-[#2B5B8C]">
            <Gamepad2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#432B7A] sm:text-3xl">
              Jogos Educativos
            </h1>
            <p className="text-sm text-[#5D5473]">
              Aprender brincando é ainda melhor! · Tema: {activeTheme.name}
            </p>
          </div>
        </div>

        {/* Discreet level & theme selectors */}
        <div className="flex flex-wrap items-center gap-2.5">
          {profile.hyperfocusThemes.length > 1 && (
            <div className="flex items-center gap-1 rounded-xl bg-[#F3EEFC] p-1">
              {profile.hyperfocusThemes.map((tId) => (
                <button
                  key={tId}
                  type="button"
                  onClick={() => {
                    soundEngine.playSoftClick();
                    setThemeOverride(tId);
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
                    themeOverride === tId ? 'bg-white text-[#432B7A]' : 'text-[#5D5473]'
                  }`}
                >
                  {tId === 'personalizado' && profile.customThemeName
                    ? profile.customThemeName
                    : HYPERFOCUS_THEMES[tId].name}
                </button>
              ))}
            </div>
          )}

          <label className="inline-flex items-center gap-2 rounded-xl border border-[#E5DDF5] bg-white px-3 py-2 text-xs font-bold text-[#5D5473]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#6C4AB6]" />
            <span>Nível:</span>
            <select
              value={profile.age}
              onChange={(e) => {
                soundEngine.playSoftClick();
                onOverrideAge(Number(e.target.value));
              }}
              aria-label="Nível de idade dos jogos"
              className="bg-transparent font-bold text-[#272238] focus:outline-none cursor-pointer tabular-nums"
            >
              {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((yr) => (
                <option key={yr} value={yr}>
                  {yr} anos
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Category Filter Tabs (only shown when expanded or filtering) */}
      {(showAllGames || catFilter !== 'all') && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#F3EEFC] p-1.5">
          {[
            { id: 'all' as const, label: 'Todos os 12 jogos' },
            { id: 'atencao' as const, label: 'Atenção e Memória' },
            { id: 'emocoes' as const, label: 'Emoções e Social' },
            { id: 'sensorial' as const, label: 'Sensoriais e Calma' },
            { id: 'motor' as const, label: 'Controle Motor' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundEngine.playSoftClick();
                setCatFilter(tab.id);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                catFilter === tab.id ? 'bg-white text-[#432B7A]' : 'text-[#5D5473] hover:text-[#272238]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* 6 Pastel Cards Grid matching Screen 4 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCards.map((game, idx) => {
          const doneCount = progress.completedGames[game.id] || 0;
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => {
                soundEngine.playSoftClick();
                setActiveGame(game.id);
              }}
              style={{ backgroundColor: game.bg }}
              className="flex flex-col items-center justify-between rounded-3xl border border-white/80 p-5 text-center transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="flex w-full items-center justify-between text-[11px] font-semibold text-[#5D5473]">
                <span>Nível {profile.age} anos</span>
                {doneCount > 0 && <span className="tabular-nums">Feito {doneCount}×</span>}
              </div>

              <div className="my-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/65">
                {renderCardIcon(game.id, idx)}
              </div>

              <div>
                <h2 className="font-display text-lg font-bold text-[#272238]">{game.title}</h2>
                <p className="mt-1 text-xs text-[#4D4560]">{game.desc(profile.age)}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Controls matching Screen 4 */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            onBackHome();
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#EDE7FA] px-5 py-3 text-sm font-bold text-[#493280] hover:bg-[#E1D8F6] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Voltar para o Início</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            if (showAllGames) {
              setShowAllGames(false);
              setCatFilter('all');
            } else {
              setShowAllGames(true);
            }
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#6C4AB6] px-6 py-3 text-sm font-bold text-white hover:bg-[#5A3BA0] cursor-pointer"
        >
          <span>{showAllGames ? 'Mostrar destaques (6)' : 'Ver mais jogos (12)'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
