import React from 'react';
import { Award, Clock, Gamepad2, Star, Trophy } from 'lucide-react';
import { ChildProfile, GameId, ProgressState } from '../types/app';
import { getActiveThemeMeta } from '../data/themes';
import { soundEngine } from '../utils/soundEngine';

interface ProgressViewProps {
  profile: ChildProfile;
  progress: ProgressState;
  onGoToGames: () => void;
}

const GAME_CATALOG: Array<{
  id: GameId;
  title: string;
  area: string;
  bg: string;
}> = [
  { id: 'memoria', title: 'Memória Visual', area: 'Atenção e Memória', bg: '#DFEEFF' },
  { id: 'quebra-cabeca', title: 'Quebra-Cabeça', area: 'Atenção e Memória', bg: '#FDE5DC' },
  { id: 'sequencia', title: 'Sequência e Padrões', area: 'Atenção e Memória', bg: '#FFF3CE' },
  { id: 'emocoes', title: 'Jogo das Emoções', area: 'Emoções e Social', bg: '#FCE4EC' },
  { id: 'historia', title: 'Histórias com Figuras', area: 'Emoções e Social', bg: '#EAE2FC' },
  { id: 'regras', title: 'Regras e Cooperação', area: 'Emoções e Social', bg: '#FFF3CE' },
  { id: 'ritmos', title: 'Ritmos e Sons Suaves', area: 'Sensoriais e Calma', bg: '#EAE2FC' },
  { id: 'colorir', title: 'Pintura Digital', area: 'Sensoriais e Calma', bg: '#E0F3E5' },
  { id: 'tatil', title: 'Exploração Tátil', area: 'Sensoriais e Calma', bg: '#FDE5DC' },
  { id: 'estatua', title: 'Estátua e Pausa', area: 'Controle Motor', bg: '#E0F3E5' },
  { id: 'circuito', title: 'Circuito Motor', area: 'Controle Motor', bg: '#DFEEFF' },
  { id: 'percepcao', title: 'Percepção Visual', area: 'Controle Motor', bg: '#FCE4EC' },
];

function formatDateTime(iso: string): string {
  try {
    const date = new Date(iso);
    const now = new Date();
    const isToday =
      date.getDate() === now.getDate() &&
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear();

    const time = date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    if (isToday) return `Hoje às ${time}`;
    const day = date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    return `${day} às ${time}`;
  } catch {
    return 'Recente';
  }
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  profile,
  progress,
  onGoToGames,
}) => {
  const activeTheme = getActiveThemeMeta(profile.hyperfocusThemes, profile.customThemeName);

  // Up to 3 stars per game based on completed count (1 -> 1 star, 2 -> 2 stars, 3+ -> 3 stars)
  const gameStarsList = GAME_CATALOG.map((g) => {
    const count = progress.completedGames[g.id] || 0;
    const stars = count >= 3 ? 3 : count;
    return { ...g, count, stars };
  });

  const totalStars = gameStarsList.reduce((sum, g) => sum + g.stars, 0);
  const totalCompletions = Object.values(progress.completedGames).reduce((sum, n) => sum + n, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF3CE] text-[#9A630E]">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#432B7A] sm:text-3xl">
              Meu Progresso
            </h1>
            <p className="text-sm text-[#5D5473]">
              Conquistas gentis de {profile.name} · Cada tentativa conta!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            onGoToGames();
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#6C4AB6] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#5A3BA0] cursor-pointer"
        >
          <Gamepad2 className="h-4 w-4" />
          <span>Brincar nos Jogos</span>
        </button>
      </div>

      {/* Top Summary Cards: Level + Stars + Completed Count */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-[#ECE6F7] bg-[#EAE2FC] p-5">
          <p className="text-xs font-bold text-[#4E378A]">Nível atual nos jogos</p>
          <p className="mt-1 font-display text-3xl font-bold text-[#2D1F54] tabular-nums">
            {profile.age} anos
          </p>
          <p className="mt-1 text-xs text-[#4E4270]">
            Tema ativo: {activeTheme.name}
          </p>
        </div>

        <div className="rounded-3xl border border-[#F5E4AE] bg-[#FFF3CE] p-5">
          <p className="text-xs font-bold text-[#7D5B11]">Estrelinhas conquistadas</p>
          <div className="mt-1 flex items-center gap-2">
            <Star className="h-7 w-7 fill-[#E8B230] text-[#C89116]" />
            <p className="font-display text-3xl font-bold text-[#5C410A] tabular-nums">
              {totalStars} / 36
            </p>
          </div>
          <p className="mt-1 text-xs text-[#6F5210]">Até 3 estrelinhas por atividade</p>
        </div>

        <div className="rounded-3xl border border-[#C6E5CD] bg-[#E0F3E5] p-5">
          <p className="text-xs font-bold text-[#27633B]">Atividades com sucesso</p>
          <div className="mt-1 flex items-center gap-2">
            <Award className="h-7 w-7 text-[#27633B]" />
            <p className="font-display text-3xl font-bold text-[#1D4E2E] tabular-nums">
              {totalCompletions}
            </p>
          </div>
          <p className="mt-1 text-xs text-[#2E6A43]">
            Exploração tátil marcada: {progress.tactileChecked.length}
          </p>
        </div>
      </section>

      {/* Stars by Game & Activity */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#272238]">
          Estrelinhas por jogo e atividade
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {gameStarsList.map((item) => (
            <div
              key={item.id}
              style={{ backgroundColor: item.bg }}
              className="flex items-center justify-between rounded-2xl border border-white/80 px-4 py-3.5"
            >
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-[#272238] truncate">
                  {item.title}
                </p>
                <p className="text-[11px] font-medium text-[#5D5473]">
                  {item.area} · {item.count > 0 ? `${item.count}× feito` : 'Pronto para explorar'}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0 ml-2" aria-label={`${item.stars} de 3 estrelas`}>
                {[1, 2, 3].map((sIdx) => {
                  const earned = item.stars >= sIdx;
                  return (
                    <Star
                      key={sIdx}
                      className={`h-5 w-5 ${
                        earned
                          ? 'fill-[#F2B938] text-[#C89116]'
                          : 'fill-white/70 text-[#C5BDD4]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Activity History */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-[#6C4AB6]" />
          <h2 className="font-display text-xl font-bold text-[#272238]">
            Histórico de atividades recentes
          </h2>
        </div>

        {progress.recentHistory.length === 0 ? (
          <div className="rounded-3xl border border-[#ECE6F7] bg-white p-6 text-center space-y-3">
            <p className="text-sm font-medium text-[#5D5473]">
              Ainda não há atividades concluídas hoje. Assim que {profile.name} finalizar um jogo ou
              exploração tátil, as conquistas aparecerão aqui!
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playSoftClick();
                onGoToGames();
              }}
              className="rounded-2xl bg-[#EDE7FA] px-5 py-2.5 text-xs font-bold text-[#493280] hover:bg-[#E1D8F6] cursor-pointer"
            >
              Escolher primeira atividade
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#EFEAF8] overflow-hidden rounded-3xl border border-[#ECE6F7] bg-white">
            {progress.recentHistory.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF3CE]">
                    <Star className="h-4 w-4 fill-[#F2B938] text-[#C89116]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#272238]">{entry.title}</p>
                    <p className="text-xs text-[#5D5473]">
                      {entry.categoryLabel} · Nível {entry.ageLevel} anos · Tema {entry.themeName}
                    </p>
                  </div>
                </div>

                <span className="text-xs font-semibold text-[#5D5473] tabular-nums">
                  {formatDateTime(entry.timestamp)}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
