import React, { useState } from 'react';
import { Check, Plus, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { ChildProfile, HyperfocusThemeId, ProfileConditionId } from '../types/app';
import { HYPERFOCUS_THEMES } from '../data/themes';
import { THEME_VISUAL_SPECS } from '../data/themeVisualConfig';
import { soundEngine } from '../utils/soundEngine';

interface AdjustProfileModalProps {
  profile: ChildProfile;
  allProfiles: ChildProfile[];
  initialAddMode?: boolean;
  onClose: () => void;
  onSaveProfile: (updated: ChildProfile) => void;
  onCreateProfile: (created: ChildProfile) => void;
  onSwitchProfile: (profileId: string) => void;
  onOpenFullAnamnesis: () => void;
}

const ORDERED_THEMES: HyperfocusThemeId[] = [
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

const QUICK_CONDITIONS: Array<{ id: ProfileConditionId; short: string }> = [
  { id: 'tea', short: 'TEA' },
  { id: 'tdah', short: 'TDAH' },
  { id: 'tod', short: 'TOD' },
  { id: 'tps', short: 'Processamento Sensorial' },
  { id: 'sindrome_down', short: 'Síndrome de Down' },
  { id: 'toc', short: 'TOC' },
  { id: 'tourette', short: 'Tourette' },
  { id: 'dislexia', short: 'Dislexia' },
  { id: 'dispraxia', short: 'Dispraxia' },
  { id: 'borderline_desregulacao', short: 'Regulação emocional' },
  { id: 'investigacao', short: 'Sem laudo / Observação' },
];

export const AdjustProfileModal: React.FC<AdjustProfileModalProps> = ({
  profile,
  allProfiles,
  initialAddMode = false,
  onClose,
  onSaveProfile,
  onCreateProfile,
  onSwitchProfile,
  onOpenFullAnamnesis,
}) => {
  const [isAdding, setIsAdding] = useState(initialAddMode);
  const [name, setName] = useState(initialAddMode ? '' : profile.name);
  const [age, setAge] = useState(initialAddMode ? 7 : profile.age);
  const [conditions, setConditions] = useState<ProfileConditionId[]>(
    initialAddMode ? ['tea'] : profile.conditions
  );
  const [primaryTheme, setPrimaryTheme] = useState<HyperfocusThemeId>(
    initialAddMode ? 'plantas' : profile.hyperfocusThemes[0] || 'dinossauros'
  );
  const [customThemeName, setCustomThemeName] = useState(
    initialAddMode ? '' : profile.customThemeName
  );
  const [soundSensitive, setSoundSensitive] = useState(
    initialAddMode ? false : profile.sensitivities.includes('som')
  );
  const [error, setError] = useState('');

  const toggleCondition = (condId: ProfileConditionId) => {
    setConditions((prev) => {
      if (prev.includes(condId)) {
        if (prev.length === 1) return prev;
        return prev.filter((c) => c !== condId);
      }
      return [...prev, condId];
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      setError('Digite o nome da criança para salvar o perfil.');
      return;
    }

    const updatedSensitivities = soundSensitive
      ? Array.from(new Set([...profile.sensitivities, 'som' as const]))
      : profile.sensitivities.filter((s) => s !== 'som');

    const remainingThemes = profile.hyperfocusThemes.filter((t) => t !== primaryTheme);
    const nextConditions = conditions.length > 0 ? conditions : (['investigacao'] as ProfileConditionId[]);

    if (isAdding) {
      const created: ChildProfile = {
        ...profile,
        id: `child_${Date.now()}`,
        name: cleanName,
        age,
        conditions: nextConditions,
        sensitivities: updatedSensitivities,
        hyperfocusThemes: [primaryTheme],
        customThemeName: customThemeName.trim(),
        updatedAt: new Date().toISOString(),
      };
      if (!soundSensitive) soundEngine.playSuccess();
      onCreateProfile(created);
      onClose();
      return;
    }

    const updated: ChildProfile = {
      ...profile,
      name: cleanName,
      age,
      conditions: nextConditions,
      sensitivities: updatedSensitivities,
      hyperfocusThemes: [primaryTheme, ...remainingThemes],
      customThemeName: customThemeName.trim(),
      updatedAt: new Date().toISOString(),
    };
    if (!soundSensitive) soundEngine.playSuccess();
    onSaveProfile(updated);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#272238]/35 px-4 py-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="adjust-profile-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border-2 border-[#DCE4F7] bg-[#FFFFFF] p-6 shadow-lg sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="adjust-profile-title" className="font-display text-xl font-bold text-[#272238]">
              {isAdding ? 'Adicionar Novo Perfil' : 'Ajustar Perfil e Tema'}
            </h2>
            <p className="text-xs text-[#5D5473]">
              Escolha o tema favorito para adaptar imediatamente todo o DesenvolveMente.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="rounded-xl p-2 text-[#5D5473] hover:bg-[#F3EEFC] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Profile quick-switcher / add bar */}
        {allProfiles.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl bg-[#F7F9FC] p-3">
            <span className="text-xs font-bold text-[#5D5473]">Perfis:</span>
            {allProfiles.map((p) => {
              const active = !isAdding && p.id === profile.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setIsAdding(false);
                    onSwitchProfile(p.id);
                    setName(p.name);
                    setAge(p.age);
                    setConditions(p.conditions);
                    setPrimaryTheme(p.hyperfocusThemes[0] || 'dinossauros');
                    setCustomThemeName(p.customThemeName);
                    setSoundSensitive(p.sensitivities.includes('som'));
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    active
                      ? 'bg-[#536DFE] text-white'
                      : 'bg-white border border-[#DCE4F7] text-[#272238] hover:bg-[#EEF2FF]'
                  }`}
                >
                  {p.name} ({p.age}a)
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setIsAdding(true);
                setName('');
                setAge(7);
                setConditions(['tea']);
                setPrimaryTheme('plantas');
                setError('');
              }}
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                isAdding
                  ? 'bg-[#37784C] text-white'
                  : 'bg-[#E0F3E5] text-[#27633B] hover:bg-[#CCEAD3]'
              }`}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Novo perfil</span>
            </button>
          </div>
        )}

        <form onSubmit={handleSave} className="mt-5 space-y-5">
          {error && (
            <div className="rounded-xl bg-[#FDE5DC] px-4 py-2.5 text-xs font-semibold text-[#8E3A33]">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="modal-child-name" className="block text-xs font-bold text-[#272238]">
                Nome ou apelido da criança
              </label>
              <input
                id="modal-child-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder="Ex.: Lorena, Lucas, Sofia..."
                className="mt-1.5 w-full rounded-2xl border border-[#DCE4F7] bg-[#F7F9FC] px-4 py-2.5 text-sm text-[#272238] focus:border-[#536DFE] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="modal-child-age" className="block text-xs font-bold text-[#272238]">
                Idade (Nível de complexidade)
              </label>
              <select
                id="modal-child-age"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="mt-1.5 w-full rounded-2xl border border-[#DCE4F7] bg-[#F7F9FC] px-4 py-2.5 text-sm font-semibold text-[#272238] focus:border-[#536DFE] focus:outline-none cursor-pointer"
              >
                {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((yr) => (
                  <option key={yr} value={yr}>
                    {yr} anos
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-[#272238] mb-2">
              Condição ou perfil observado (personaliza Esportes e Guia)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_CONDITIONS.map((c) => {
                const active = conditions.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      if (!soundSensitive) soundEngine.playSoftClick();
                      toggleCondition(c.id);
                    }}
                    className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold cursor-pointer transition-colors ${
                      active
                        ? 'border-[#6C4AB6] bg-[#EDE7FA] text-[#432B7A]'
                        : 'border-[#E5EAF5] bg-[#FAFBFD] text-[#5D5473] hover:bg-[#F1F4FA]'
                    }`}
                  >
                    {c.short}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-[#272238] mb-2">
              Escolha o Tema do Aplicativo
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {ORDERED_THEMES.map((tId) => {
                const meta = HYPERFOCUS_THEMES[tId];
                const spec = THEME_VISUAL_SPECS[tId];
                const active = primaryTheme === tId;
                return (
                  <button
                    key={tId}
                    type="button"
                    onClick={() => {
                      if (!soundSensitive) soundEngine.playSoftClick();
                      setPrimaryTheme(tId);
                    }}
                    className={`flex items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#536DFE] bg-[#EEF2FF] text-[#283B96]'
                        : 'border-[#E5EAF5] bg-[#FAFBFD] text-[#272238] hover:bg-[#F1F4FA]'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span>{spec.emoji}</span>
                      <span className="truncate">{meta.name}</span>
                    </span>
                    {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#536DFE]" />}
                  </button>
                );
              })}
            </div>

            {primaryTheme === 'personalizado' && (
              <input
                type="text"
                value={customThemeName}
                onChange={(e) => setCustomThemeName(e.target.value)}
                placeholder="Qual o tema favorito? (Ex.: Borboletas, Trens antigos...)"
                className="mt-2.5 w-full rounded-xl border border-[#DCE4F7] bg-[#F7F9FC] px-3.5 py-2 text-sm text-[#272238]"
              />
            )}
          </div>

          {/* Sound sensitivity switch (critical for Carros & sensory adaptation) */}
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#E5EAF5] bg-[#F7F9FC] px-4 py-3">
            <div className="flex items-center gap-3">
              {soundSensitive ? (
                <VolumeX className="h-5 w-5 text-[#B14D6C] shrink-0" />
              ) : (
                <Volume2 className="h-5 w-5 text-[#37784C] shrink-0" />
              )}
              <div>
                <p className="text-xs font-bold text-[#272238]">
                  Sensibilidade a sons na anamnese
                </p>
                <p className="text-[11px] text-[#5D5473]">
                  {soundSensitive
                    ? 'Ativa: efeitos sonoros de corrida e tema ficam desligados.'
                    : 'Desativada: efeitos sonoros suaves e temáticos ficam liberados.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSoundSensitive((s) => !s)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold cursor-pointer shrink-0 ${
                soundSensitive
                  ? 'bg-[#FCE4EC] text-[#9E3E5D]'
                  : 'bg-[#E0F3E5] text-[#27633B]'
              }`}
            >
              {soundSensitive ? 'Sensível (Sem som)' : 'Som suave ativo'}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEAF8] pt-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullAnamnesis();
              }}
              className="text-xs font-bold text-[#536DFE] hover:underline cursor-pointer"
            >
              Editar Anamnese Completa (condições e sensibilidades) →
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-2xl bg-[#F3EEFC] px-4 py-2.5 text-xs font-bold text-[#493280] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-2xl bg-[#536DFE] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#3F58E2] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{isAdding ? 'Criar e Entrar' : 'Aplicar Tema e Salvar'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
