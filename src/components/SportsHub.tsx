import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Footprints,
  Heart,
  Pause,
  Sparkles,
} from 'lucide-react';
import { ChildProfile, GameId, ProfileConditionId } from '../types/app';
import { ACTIVITY_BENEFITS } from '../data/parentsGuide';
import {
  buildPersonalizedAdaptations,
  CONDITION_LABELS_FOR_SPORTS,
  SPORT_CATALOG,
  SportActivityCardData,
  SPORTS_BY_CONDITION,
} from '../data/sportsByCondition';
import { SportCardIllustration } from './MascotIllustrations';
import { soundEngine } from '../utils/soundEngine';

interface SportsHubProps {
  profile: ChildProfile;
  allProfiles: ChildProfile[];
  onSwitchProfile: (profileId: string) => void;
  onEditProfile: () => void;
  onBack: () => void;
  onLaunchMotorGame: (gameId: GameId) => void;
}

export const SportsHub: React.FC<SportsHubProps> = ({
  profile,
  allProfiles,
  onSwitchProfile,
  onEditProfile,
  onBack,
  onLaunchMotorGame,
}) => {
  const isSoundSensitive = profile.sensitivities.includes('som');
  const activeConditions: ProfileConditionId[] =
    profile.conditions.length > 0 ? profile.conditions : ['investigacao'];

  // Focus on the first selected condition by default so we never dump all sports at once
  const [selectedConditionTab, setSelectedConditionTab] = useState<ProfileConditionId>(
    activeConditions[0]
  );
  const [selectedSport, setSelectedSport] = useState<SportActivityCardData | null>(null);
  const [showBenefits, setShowBenefits] = useState(false);

  // Sync automatically whenever the active profile or its conditions change
  useEffect(() => {
    if (!activeConditions.includes(selectedConditionTab)) {
      setSelectedConditionTab(activeConditions[0]);
    }
    setSelectedSport(null);
  }, [profile.id, profile.conditions.join(',')]);

  const personalizedSports = useMemo(() => {
    const ids = SPORTS_BY_CONDITION[selectedConditionTab] || SPORTS_BY_CONDITION.investigacao;
    return ids.map((id) => SPORT_CATALOG[id]).filter(Boolean);
  }, [selectedConditionTab]);

  const hasDownSyndrome =
    profile.conditions.includes('sindrome_down') || selectedConditionTab === 'sindrome_down';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DFEEFF] text-[#2B5B8C]">
            <Footprints className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#432B7A] sm:text-3xl">
              Esportes e Atividades Físicas
            </h1>
            <p className="text-sm text-[#5D5473]">
              Possibilidades personalizadas para <strong>{profile.name}</strong> ({profile.age} anos)
              · Toque em cada atividade para ver benefícios e adaptações.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {allProfiles.length > 1 && (
            <select
              value={profile.id}
              onChange={(e) => {
                if (!isSoundSensitive) soundEngine.playSoftClick();
                onSwitchProfile(e.target.value);
              }}
              aria-label="Selecionar perfil da criança"
              className="rounded-xl border border-[#DCE4F7] bg-white px-3 py-2 text-xs font-bold text-[#272238] cursor-pointer"
            >
              {allProfiles.map((p) => (
                <option key={p.id} value={p.id}>
                  Perfil: {p.name} ({p.age}a)
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={() => {
              if (!isSoundSensitive) soundEngine.playSoftClick();
              onLaunchMotorGame('estatua');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#E0F3E5] px-3.5 py-2 text-xs font-bold text-[#27633B] hover:bg-[#CCEAD3] cursor-pointer"
          >
            <Pause className="h-3.5 w-3.5" />
            <span>Brincar de Estátua</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (!isSoundSensitive) soundEngine.playSoftClick();
              onLaunchMotorGame('circuito');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#DFEEFF] px-3.5 py-2 text-xs font-bold text-[#2B5B8C] hover:bg-[#CCE2FA] cursor-pointer"
          >
            <Footprints className="h-3.5 w-3.5" />
            <span>Circuito em Casa</span>
          </button>
        </div>
      </div>

      {/* Gentle Uniqueness Notice (Possibilities, not medical prescriptions) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#DCE4F7] bg-white p-4 sm:p-5">
        <div className="flex items-start gap-3 max-w-2xl">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FCE4EC] text-[#B14D6C]">
            <Heart className="h-4 w-4 fill-current" />
          </div>
          <div className="space-y-1 text-xs leading-relaxed text-[#453F57]">
            <p className="font-bold text-[#272238]">
              Cada criança é única e pode gostar de atividades diferentes, independentemente do
              diagnóstico.
            </p>
            <p>
              As sugestões abaixo são possibilidades acolhedoras — não obrigações nem prescrição
              médica — considerando a idade ({profile.age} anos), preferências, habilidades motoras
              e sensibilidades de {profile.name}.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            if (!isSoundSensitive) soundEngine.playSoftClick();
            onEditProfile();
          }}
          className="rounded-xl bg-[#EDE7FA] px-3.5 py-2 text-xs font-bold text-[#493280] hover:bg-[#E1D8F6] cursor-pointer shrink-0"
        >
          Ajustar perfil / condições
        </button>
      </div>

      {/* Condition Tabs for the Child's Selected Profile (never shows unselected conditions) */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-[#5D5473]">Perfil identificado:</span>
        {activeConditions.map((condId) => {
          const active = selectedConditionTab === condId;
          return (
            <button
              key={condId}
              type="button"
              onClick={() => {
                if (!isSoundSensitive) soundEngine.playSoftClick();
                setSelectedConditionTab(condId);
                setSelectedSport(null);
              }}
              className={`rounded-2xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#536DFE] text-white shadow-sm'
                  : 'bg-white border border-[#DCE4F7] text-[#3449B8] hover:bg-[#EEF2FF]'
              }`}
            >
              {CONDITION_LABELS_FOR_SPORTS[condId]}
            </button>
          );
        })}
      </div>

      {/* Special Medical Safety Notice for Down Syndrome */}
      {hasDownSyndrome && (
        <div className="flex items-start gap-3 rounded-3xl border border-[#F3CF9A] bg-[#FFF8E6] p-4 sm:p-5 text-xs leading-relaxed text-[#614412]">
          <AlertCircle className="h-5 w-5 shrink-0 text-[#B87D1B] mt-0.5" />
          <div>
            <p className="font-bold text-[#4D340B]">
              Cuidado importante antes de iniciar atividades físicas (Síndrome de Down)
            </p>
            <p className="mt-1">
              Converse com o pediatra ou profissional de saúde sobre eventuais cuidados
              relacionados à <strong>coluna cervical</strong> (como avaliação de estabilidade
              atlantoaxial) antes de iniciar determinadas atividades físicas, saltos ou esportes com
              movimentos no pescoço.
            </p>
          </div>
        </div>
      )}

      {/* Personalized Illustrated Sport Cards (only for selected profile condition) */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {personalizedSports.map((sport) => {
          const isSelected = selectedSport?.id === sport.id;
          return (
            <button
              key={sport.id}
              type="button"
              onClick={() => {
                if (!isSoundSensitive) soundEngine.playSoftClick();
                setSelectedSport(isSelected ? null : sport);
              }}
              style={{ backgroundColor: sport.cardBg }}
              className={`flex flex-col items-center rounded-3xl border-2 p-5 text-center transition-transform hover:-translate-y-0.5 cursor-pointer ${
                isSelected ? 'border-[#536DFE] shadow-sm' : 'border-white/80'
              }`}
            >
              <SportCardIllustration sportId={sport.illustrationKey} />
              <h2 className="mt-3 font-display text-base font-bold text-[#272238] sm:text-lg">
                {sport.name}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs text-[#4E4663] leading-snug">
                {sport.shortDescription}
              </p>
              <span
                style={{ color: sport.accentColor }}
                className="mt-2.5 text-[11px] font-bold"
              >
                {isSelected ? 'Detalhes abertos ↑' : 'Ver benefícios e adaptações →'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Sport Detailed View */}
      {selectedSport && (
        <section className="rounded-3xl border-2 border-[#DCE4F7] bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div
                style={{ backgroundColor: selectedSport.cardBg }}
                className="rounded-2xl p-2"
              >
                <SportCardIllustration sportId={selectedSport.illustrationKey} />
              </div>
              <div>
                <p className="text-xs font-bold text-[#536DFE]">
                  Sugestão para {CONDITION_LABELS_FOR_SPORTS[selectedConditionTab]}
                </p>
                <h3 className="font-display text-xl font-bold text-[#272238] sm:text-2xl">
                  {selectedSport.name}
                </h3>
                <p className="mt-1 text-sm text-[#4E4663]">{selectedSport.shortDescription}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedSport(null)}
              className="rounded-xl bg-[#EDE7FA] px-3.5 py-2 text-xs font-bold text-[#493280] cursor-pointer"
            >
              Fechar detalhes
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 pt-1">
            <div className="rounded-2xl bg-[#F4FBF6] border border-[#D4EEDB] p-4 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-bold text-[#27633B]">
                <Sparkles className="h-4 w-4" />
                <span>Benefícios que a atividade pode proporcionar</span>
              </p>
              <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-[#2E3B33] leading-relaxed">
                {selectedSport.benefits.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#F5F7FF] border border-[#DCE4F7] p-4 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-bold text-[#3449B8]">
                <Heart className="h-4 w-4" />
                <span>Adaptações e cuidados para {profile.name} ({profile.age} anos)</span>
              </p>
              <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-[#353B4F] leading-relaxed">
                {buildPersonalizedAdaptations(selectedSport, profile).map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Benefits Overview Section toggled by "Saiba mais" */}
      {showBenefits && (
        <section className="space-y-4 rounded-3xl border border-[#ECE6F7] bg-white p-6">
          <div className="flex items-center gap-2.5">
            <Activity className="h-5 w-5 text-[#27633B]" />
            <h2 className="font-display text-xl font-bold text-[#272238]">
              Benefícios da Atividade Física no Desenvolvimento
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {ACTIVITY_BENEFITS.map((b) => (
              <div
                key={b.id}
                style={{ backgroundColor: b.toneBg }}
                className="rounded-2xl border border-[#ECE6F7] p-4"
              >
                <p className="text-xs font-bold text-[#5D5473]">{b.category}</p>
                <h3 className="mt-0.5 font-display text-base font-bold text-[#272238]">
                  {b.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3F3A4F]">{b.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="button"
          onClick={() => {
            if (!isSoundSensitive) soundEngine.playSoftClick();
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
            if (!isSoundSensitive) soundEngine.playSoftClick();
            setShowBenefits((v) => !v);
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#536DFE] px-6 py-3 text-sm font-bold text-white hover:bg-[#3F58E2] cursor-pointer"
        >
          <span>{showBenefits ? 'Ocultar benefícios' : 'Saiba mais'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
