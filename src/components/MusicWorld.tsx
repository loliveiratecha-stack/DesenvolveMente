import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Leaf,
  Drum,
  Sparkles,
} from 'lucide-react';
import { AudioSettings, ChildProfile } from '../types/app';
import { getActiveThemeMeta } from '../data/themes';
import { HeadphonesIllustration } from './MascotIllustrations';
import { RhythmSoundsGame } from './games/RhythmSoundsGame';
import { soundEngine } from '../utils/soundEngine';

interface MusicWorldProps {
  profile: ChildProfile;
  audio: AudioSettings;
  onToggleAmbient: () => void;
  onChangeVolume: (vol: number) => void;
  onToggleSfxMute: () => void;
  onBack: () => void;
  onCompleteRhythm: () => void;
}

const YOUTUBE_PLAYLIST_URL =
  'https://youtube.com/playlist?list=RD63ZMzDWWsMU&playnext=1&si=oHCLMMqx59napB2W';

const AMBIENT_TRACKS = [
  { title: 'Brisa Suave de Kalimba', sub: 'Acordes lentos para acalmar' },
  { title: 'Nuvens de Algodão', sub: 'Melodia contínua sem sobressaltos' },
  { title: 'Jardim ao Entardecer', sub: 'Notas graves e tranquilas' },
];

export const MusicWorld: React.FC<MusicWorldProps> = ({
  profile,
  audio,
  onToggleAmbient,
  onChangeVolume,
  onToggleSfxMute,
  onBack,
  onCompleteRhythm,
}) => {
  const [trackIndex, setTrackIndex] = useState(0);
  const [activeSubMode, setActiveSubMode] = useState<'player' | 'natureza' | 'ritmos'>('player');
  const [showMoreOptions, setShowMoreOptions] = useState(false);

  const [natureActive, setNatureActive] = useState<Record<string, boolean>>({
    chuva: false,
    riacho: false,
    passaros: false,
    vento: false,
  });

  const activeTheme = getActiveThemeMeta(profile.hyperfocusThemes, profile.customThemeName);
  const currentTrack = AMBIENT_TRACKS[trackIndex % AMBIENT_TRACKS.length];

  // Gentle synthesized nature pulses when toggled on
  useEffect(() => {
    const active = Object.entries(natureActive)
      .filter(([, on]) => on)
      .map(([id]) => id);
    if (active.length === 0) return;

    const timer = window.setInterval(() => {
      active.forEach((id, idx) => {
        if (id === 'passaros') soundEngine.playKalimbaNote(4 + (idx % 3));
        else soundEngine.playTone(170 + idx * 45, 1.1, 'sine', 0.08);
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [natureActive]);

  return (
    <div className="space-y-6">
      {/* Header matching Screen 5 */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAE2FC] text-[#6C4AB6]">
            <Music className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#432B7A] sm:text-3xl">
              Mundo Musical
            </h1>
            <p className="text-sm text-[#5D5473]">
              Relaxe, dance e aprenda com a música! · Sem sons estridentes
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleSfxMute}
          className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold cursor-pointer ${
            audio.sfxMuted
              ? 'bg-[#FDE5DC] text-[#8E3A33]'
              : 'bg-[#DFEEFF] text-[#2B5B8C]'
          }`}
        >
          {audio.sfxMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          <span>{audio.sfxMuted ? 'Efeitos: Silencioso' : 'Efeitos Suaves: Ligados'}</span>
        </button>
      </div>

      {/* Main Headphones Player Card matching Screen 5 */}
      {activeSubMode === 'player' && (
        <section className="flex flex-col items-center rounded-[28px] border border-[#ECE6F7] bg-white p-6 text-center">
          <HeadphonesIllustration />

          <p className="mt-1 font-display text-lg font-bold text-[#272238]">{currentTrack.title}</p>
          <p className="text-xs text-[#5D5473]">{currentTrack.sub}</p>

          {/* Playback Controls */}
          <div className="mt-4 flex items-center gap-5">
            <button
              type="button"
              onClick={() => {
                soundEngine.playSoftClick();
                setTrackIndex((i) => (i - 1 + AMBIENT_TRACKS.length) % AMBIENT_TRACKS.length);
              }}
              aria-label="Faixa anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F3EEFC] text-[#432B7A] hover:bg-[#EAE2FC] cursor-pointer"
            >
              <SkipBack className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={onToggleAmbient}
              aria-label={audio.ambientPlaying ? 'Pausar trilha' : 'Tocar trilha'}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-[#6C4AB6] text-white hover:bg-[#5A3BA0] transition-transform hover:scale-105 cursor-pointer"
            >
              {audio.ambientPlaying ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6 fill-current ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playSoftClick();
                setTrackIndex((i) => (i + 1) % AMBIENT_TRACKS.length);
              }}
              aria-label="Próxima faixa"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F3EEFC] text-[#432B7A] hover:bg-[#EAE2FC] cursor-pointer"
            >
              <SkipForward className="h-5 w-5" />
            </button>
          </div>

          {/* Volume Slider */}
          <div className="mt-5 flex w-full max-w-xs items-center gap-3">
            <Volume2 className="h-4 w-4 text-[#6C4AB6] shrink-0" />
            <input
              type="range"
              min={0}
              max={0.8}
              step={0.05}
              value={audio.volume}
              onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
              aria-label="Volume suave"
              className="h-2 w-full cursor-pointer accent-[#6C4AB6]"
            />
          </div>
        </section>
      )}

      {activeSubMode === 'natureza' && (
        <section className="rounded-[28px] border border-[#ECE6F7] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-bold text-[#272238]">Sons da Natureza</h2>
              <p className="text-sm text-[#5D5473]">
                Combine elementos tranquilos para criar um cantinho calmo.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveSubMode('player')}
              className="rounded-xl bg-[#EDE7FA] px-4 py-2 text-xs font-bold text-[#493280] cursor-pointer"
            >
              Voltar ao player
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { id: 'chuva', label: 'Chuva Leve', desc: 'Gotas suaves e constantes' },
              { id: 'riacho', label: 'Riacho Calmo', desc: 'Água correndo devagar' },
              { id: 'passaros', label: 'Pássaros Suaves', desc: 'Notas doces espaçadas' },
              { id: 'vento', label: 'Brisa nas Folhas', desc: 'Som macio e contínuo' },
            ].map((item) => {
              const on = natureActive[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playSoftClick();
                    setNatureActive((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                  }}
                  className={`flex items-center justify-between rounded-2xl border p-4 text-left cursor-pointer ${
                    on
                      ? 'border-[#37784C] bg-[#E0F3E5]'
                      : 'border-[#E5DDF5] bg-[#FAF7FF] hover:bg-[#F3EEFC]'
                  }`}
                >
                  <div>
                    <p className="font-bold text-[#272238]">{item.label}</p>
                    <p className="text-xs text-[#5D5473]">{item.desc}</p>
                  </div>
                  <Leaf className={`h-5 w-5 ${on ? 'text-[#27633B]' : 'text-[#8B82A3]'}`} />
                </button>
              );
            })}
          </div>
        </section>
      )}

      {activeSubMode === 'ritmos' && (
        <section className="rounded-[28px] border border-[#ECE6F7] bg-white p-6 space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setActiveSubMode('player')}
              className="rounded-xl bg-[#EDE7FA] px-4 py-2 text-xs font-bold text-[#493280] cursor-pointer"
            >
              Voltar ao player
            </button>
          </div>
          <RhythmSoundsGame
            age={profile.age}
            theme={activeTheme}
            onComplete={onCompleteRhythm}
          />
        </section>
      )}

      {/* 3 Colored Bottom Cards matching Screen 5 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            setActiveSubMode('player');
            if (!audio.ambientPlaying) onToggleAmbient();
          }}
          className="flex flex-col items-center rounded-3xl bg-[#FFF3CE] p-5 text-center transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/75 text-[#8E6A14]">
            <Sparkles className="h-6 w-6" />
          </div>
          <span className="mt-3 font-display text-base font-bold text-[#272238]">
            Músicas Relaxantes
          </span>
          <span className="mt-1 text-xs text-[#5D5473]">
            {audio.ambientPlaying ? 'Tocando agora' : 'Tocar melodia calma'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            setActiveSubMode('natureza');
          }}
          className="flex flex-col items-center rounded-3xl bg-[#E0F3E5] p-5 text-center transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/75 text-[#27633B]">
            <Leaf className="h-6 w-6" />
          </div>
          <span className="mt-3 font-display text-base font-bold text-[#272238]">
            Sons da Natureza
          </span>
          <span className="mt-1 text-xs text-[#5D5473]">Chuva, riacho e brisa suave</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            setActiveSubMode('ritmos');
          }}
          className="flex flex-col items-center rounded-3xl bg-[#FDE5DC] p-5 text-center transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/75 text-[#B85741]">
            <Drum className="h-6 w-6" />
          </div>
          <span className="mt-3 font-display text-base font-bold text-[#272238]">
            Ritmos e Batidas
          </span>
          <span className="mt-1 text-xs text-[#5D5473]">Nível {profile.age} anos</span>
        </button>
      </div>

      {/* Expandable extra options with YouTube playlist link */}
      {showMoreOptions && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#ECE6F7] bg-white p-5">
          <div>
            <p className="font-display text-base font-bold text-[#272238]">
              Playlist Musical Relaxante Recomendada
            </p>
            <p className="text-xs text-[#5D5473]">
              Seleção infantil calma no YouTube para momentos de descanso ou brincadeira.
            </p>
          </div>
          <a
            href={YOUTUBE_PLAYLIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#FFF3CE] px-4 py-2.5 text-sm font-bold text-[#6F5210] hover:bg-[#FAE8B1]"
          >
            <span>Abrir Playlist no YouTube</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      )}

      {/* Bottom bar matching Screen 5 */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            onBack();
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#EDE7FA] px-5 py-3 text-sm font-bold text-[#493280] hover:bg-[#E1D8F6] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Voltar</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            setShowMoreOptions((v) => !v);
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#6C4AB6] px-6 py-3 text-sm font-bold text-white hover:bg-[#5A3BA0] cursor-pointer"
        >
          <span>{showMoreOptions ? 'Ocultar opções' : 'Mais opções'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
