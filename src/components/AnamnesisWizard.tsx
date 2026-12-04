import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardList,
  Heart,
  Info,
  Lock,
  LogOut,
  Mail,
} from 'lucide-react';
import {
  ChildProfile,
  FrustrationTolerance,
  HyperfocusThemeId,
  ParentGoalId,
  ProfileConditionId,
  ResponsibleAccount,
  SensorySensitivityId,
} from '../types/app';
import { HYPERFOCUS_THEMES } from '../data/themes';
import { ThemeIllustration } from './ThemeIllustration';
import { AnamnesisBoyIllustration, PuzzleHeartLogo } from './MascotIllustrations';
import { GardenBackground } from './GardenBackground';
import { soundEngine } from '../utils/soundEngine';

interface AnamnesisWizardProps {
  existingProfile: ChildProfile | null;
  existingAccount: ResponsibleAccount | null;
  onSaveRegistration: (account: ResponsibleAccount, profile: ChildProfile) => void;
  onLogout?: () => void;
  onCancel: () => void;
}

const CONDITION_OPTIONS: Array<{ id: ProfileConditionId; label: string; desc: string }> = [
  { id: 'tea', label: 'TEA / Autismo', desc: 'Previsibilidade, comunicação e conforto sensorial' },
  { id: 'tdah', label: 'TDAH', desc: 'Foco gradual, pausas e controle da impulsividade' },
  { id: 'tod', label: 'TOD (Opositivo-Desafiador)', desc: 'Combinados claros sem disputas de poder' },
  { id: 'tps', label: 'Processamento Sensorial', desc: 'Estímulos gentis e respeito a limites' },
  { id: 'sindrome_down', label: 'Síndrome de Down', desc: 'Ritmo visual, fala e fortalecimento motor' },
  { id: 'toc', label: 'TOC', desc: 'Acolhimento da ansiedade sem apressar rituais' },
  { id: 'tourette', label: 'Síndrome de Tourette', desc: 'Alívio de tensão sem cobrança sobre tiques' },
  { id: 'dislexia', label: 'Dislexia', desc: 'Apoio visual e sonoro sem pressão na leitura' },
  { id: 'dispraxia', label: 'Dispraxia', desc: 'Coordenação ampla/fina passo a passo' },
  {
    id: 'borderline_desregulacao',
    label: 'Dificuldades de regulação emocional',
    desc: 'Emoções intensas, sensibilidade à frustração e apoio para voltar à calma',
  },
  { id: 'investigacao', label: 'Em investigação / Sem laudo', desc: 'Observação acolhedora sem rótulos' },
];

const SENSITIVITY_OPTIONS: Array<{ id: SensorySensitivityId; label: string; tip: string }> = [
  { id: 'som', label: 'Som', tip: 'Preferência por áudio baixo' },
  { id: 'luz', label: 'Luz', tip: 'Cores suaves sem brilho forte' },
  { id: 'texturas', label: 'Textura', tip: 'Exploração tátil gradual' },
  { id: 'toque', label: 'Toque', tip: 'Contato físico previsível' },
  { id: 'rotina', label: 'Mudanças de rotina', tip: 'Avisos antes das transições' },
  { id: 'leitura', label: 'Leitura / Escrita', tip: 'Apoio por figuras e voz' },
  { id: 'motor', label: 'Coordenação motora', tip: 'Encaixes e traços graduais' },
  { id: 'emocional', label: 'Regulação emocional', tip: 'Pausas calmas e validação' },
  { id: 'movimento', label: 'Movimento / Equilíbrio', tip: 'Desafios motores lentos' },
];

const GOAL_OPTIONS: Array<{ id: ParentGoalId; label: string }> = [
  { id: 'autorregulacao', label: 'Autorregulação e calma' },
  { id: 'comunicacao', label: 'Comunicação e emoções' },
  { id: 'foco', label: 'Foco, atenção e memória' },
  { id: 'motor', label: 'Controle motor e equilíbrio' },
  { id: 'esportes', label: 'Prática esportiva segura' },
];

const THEME_IDS: HyperfocusThemeId[] = [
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

const AGE_GROUPS = [
  { label: '3 a 5 anos', ages: [3, 4, 5] },
  { label: '6 a 8 anos', ages: [6, 7, 8] },
  { label: '9 a 12 anos', ages: [9, 10, 11, 12] },
];

export const AnamnesisWizard: React.FC<AnamnesisWizardProps> = ({
  existingProfile,
  existingAccount,
  onSaveRegistration,
  onLogout,
  onCancel,
}) => {
  const needsAccountStep = !existingAccount;
  const totalSteps = needsAccountStep ? 6 : 5;
  const [step, setStep] = useState<number>(1);

  const [email, setEmail] = useState<string>(existingAccount?.email || '');
  const [password, setPassword] = useState<string>(existingAccount?.password || '');

  const [name, setName] = useState<string>(existingProfile?.name || '');
  const [age, setAge] = useState<number>(existingProfile?.age || 7);
  const [conditions, setConditions] = useState<ProfileConditionId[]>(
    existingProfile?.conditions || ['tea']
  );
  const [sensitivities, setSensitivities] = useState<SensorySensitivityId[]>(
    existingProfile?.sensitivities || ['som']
  );
  const [frustrationTolerance, setFrustrationTolerance] = useState<FrustrationTolerance>(
    existingProfile?.frustrationTolerance || 'moderado'
  );
  const [hyperfocusThemes, setHyperfocusThemes] = useState<HyperfocusThemeId[]>(
    existingProfile?.hyperfocusThemes || ['dinossauros']
  );
  const [customThemeName, setCustomThemeName] = useState<string>(
    existingProfile?.customThemeName || ''
  );
  const [goals, setGoals] = useState<ParentGoalId[]>(
    existingProfile?.goals || ['autorregulacao', 'foco']
  );
  const [errorMsg, setErrorMsg] = useState<string>('');

  const logicalStep = needsAccountStep ? step - 1 : step;
  const activeGroup = AGE_GROUPS.find((g) => g.ages.includes(age)) || AGE_GROUPS[1];

  const toggleItem = <T extends string>(list: T[], item: T, minOne = false): T[] => {
    soundEngine.playSoftClick();
    if (list.includes(item)) {
      if (minOne && list.length === 1) return list;
      return list.filter((x) => x !== item);
    }
    return [...list, item];
  };

  const handleNext = () => {
    if (logicalStep === 0) {
      const cleanEmail = email.trim();
      if (!cleanEmail || !cleanEmail.includes('@')) {
        setErrorMsg('Por favor, informe um e-mail (ex.: seu Gmail) válido para o responsável.');
        return;
      }
      if (password.trim().length < 4) {
        setErrorMsg('Crie uma senha com pelo menos 4 caracteres.');
        return;
      }
    }
    if (logicalStep === 1 && !name.trim()) {
      setErrorMsg('Escreva o nome ou apelido da criança para personalizar.');
      return;
    }
    setErrorMsg('');
    soundEngine.playSoftClick();
    setStep((s) => s + 1);
  };

  const handleFinish = () => {
    const cleanName = name.trim();
    if (!cleanName) {
      setErrorMsg('Escreva o nome ou apelido da criança para personalizar.');
      setStep(needsAccountStep ? 2 : 1);
      return;
    }
    soundEngine.playSuccess();
    const accountData: ResponsibleAccount = {
      email: email.trim(),
      password: password,
      loggedIn: true,
      createdAt: existingAccount?.createdAt || new Date().toISOString(),
    };
    const finalProfile: ChildProfile = {
      id: existingProfile?.id || `child_${Date.now()}`,
      name: cleanName,
      age,
      conditions: conditions.length > 0 ? conditions : ['investigacao'],
      sensitivities,
      frustrationTolerance,
      hyperfocusThemes: hyperfocusThemes.length > 0 ? hyperfocusThemes : ['animais'],
      customThemeName: customThemeName.trim(),
      goals: goals.length > 0 ? goals : ['autorregulacao'],
      updatedAt: new Date().toISOString(),
    };
    onSaveRegistration(accountData, finalProfile);
  };

  return (
    <main
      className="relative flex min-h-screen items-center justify-center px-4 py-6 sm:px-6 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #E6F3FC 0%, #F5F0FC 55%, #DCF0D4 100%)',
      }}
    >
      <GardenBackground />

      <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[32px] border-2 border-[#DED4F7] bg-[#FFFFFF]/95 backdrop-blur-sm">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEAF8] bg-[#F5F1FC] px-6 py-3">
          <div className="flex items-center gap-2.5">
            <PuzzleHeartLogo size={28} />
            <span className="font-display text-base font-bold text-[#272238] whitespace-nowrap shrink-0">
              DesenvolveMente
            </span>
          </div>

          <div className="flex items-center gap-4">
            {existingAccount && onLogout && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playSoftClick();
                  onLogout();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B84F47] hover:underline cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sair da conta</span>
              </button>
            )}
            <button
              type="button"
              onClick={onCancel}
              className="text-xs font-semibold text-[#5D5473] hover:text-[#272238] cursor-pointer"
            >
              Voltar
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EDE7FA] text-[#6C4AB6]">
              <ClipboardList className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#432B7A] sm:text-3xl">
                {logicalStep === 0 ? 'Cadastro do Responsável' : 'Anamnese Infantil'}
              </h1>
              <p className="mt-0.5 text-sm text-[#5D5473]">
                {logicalStep === 0
                  ? 'Cadastre seu Gmail/e-mail e senha uma única vez. Os próximos acessos ficarão salvos automaticamente!'
                  : 'Nos conte um pouco mais sobre a criança para personalizar os jogos e o Guia da Família!'}
              </p>
            </div>
          </div>

          {/* Connected Stepper */}
          <div className="my-6 flex items-center justify-between max-w-lg mx-auto">
            {Array.from({ length: totalSteps }, (_, idx) => idx + 1).map((s, idx) => (
              <React.Fragment key={s}>
                <button
                  type="button"
                  onClick={() => {
                    if (s <= step) {
                      soundEngine.playSoftClick();
                      setStep(s);
                    }
                  }}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums transition-colors cursor-pointer ${
                    s === step
                      ? 'bg-[#6C4AB6] text-white'
                      : s < step
                      ? 'bg-[#B9A4EC] text-white'
                      : 'bg-[#ECE7F7] text-[#5D5473]'
                  }`}
                >
                  {s}
                </button>
                {idx < totalSteps - 1 && (
                  <div
                    className={`h-1 flex-1 mx-1.5 rounded-full ${
                      s < step ? 'bg-[#B9A4EC]' : 'bg-[#ECE7F7]'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          {errorMsg && (
            <div className="mb-4 rounded-xl bg-[#FDE5DC] px-4 py-3 text-sm font-semibold text-[#8E3A33]">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="flex flex-col items-center text-center md:col-span-4">
              <AnamnesisBoyIllustration />
              <p className="mt-2 text-xs font-medium text-[#5D5473]">
                Passo {step} de {totalSteps}
                {existingAccount ? ` · Conta: ${existingAccount.email}` : ''}
              </p>
            </div>

            <div className="rounded-3xl border border-[#ECE6F7] bg-[#FBF9FE] p-5 sm:p-6 md:col-span-8">
              {logicalStep === 0 && (
                <div className="space-y-4">
                  <h2 className="font-display text-lg font-bold text-[#272238]">
                    E-mail e senha do responsável
                  </h2>
                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-bold text-[#272238]">
                      Seu E-mail / Gmail
                    </label>
                    <div className="mt-1.5 flex items-center gap-2 rounded-2xl border border-[#DDD4F2] bg-white px-3.5 py-3">
                      <Mail className="h-4 w-4 text-[#6C4AB6] shrink-0" />
                      <input
                        id="reg-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrorMsg('');
                        }}
                        placeholder="responsavel@gmail.com"
                        className="w-full bg-transparent text-sm text-[#272238] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="reg-pass" className="block text-xs font-bold text-[#272238]">
                      Crie uma senha
                    </label>
                    <div className="mt-1.5 flex items-center gap-2 rounded-2xl border border-[#DDD4F2] bg-white px-3.5 py-3">
                      <Lock className="h-4 w-4 text-[#6C4AB6] shrink-0" />
                      <input
                        id="reg-pass"
                        type="password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setErrorMsg('');
                        }}
                        placeholder="Mínimo 4 caracteres"
                        className="w-full bg-transparent text-sm text-[#272238] focus:outline-none"
                      />
                    </div>
                  </div>

                  <p className="rounded-xl bg-[#EDE7FA] px-3.5 py-2.5 text-xs font-medium text-[#432B7A]">
                    Depois deste cadastro, ao abrir o aplicativo novamente, seu Gmail já estará
                    guardado.
                  </p>
                </div>
              )}

              {logicalStep === 1 && (
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="child-name-input"
                      className="block font-display text-base font-bold text-[#272238]"
                    >
                      Qual o nome ou apelido da criança?
                    </label>
                    <input
                      id="child-name-input"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrorMsg('');
                      }}
                      placeholder="Ex.: Sofia, Lucas, Pedro..."
                      className="mt-2 w-full rounded-2xl border border-[#DDD4F2] bg-white px-4 py-3 text-base text-[#272238] focus:border-[#6C4AB6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <h2 className="font-display text-lg font-bold text-[#272238]">
                      Qual a idade da criança?
                    </h2>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {AGE_GROUPS.map((grp) => {
                        const isGrp = activeGroup.label === grp.label;
                        return (
                          <button
                            key={grp.label}
                            type="button"
                            onClick={() => {
                              soundEngine.playSoftClick();
                              setAge(grp.ages[0]);
                            }}
                            className={`rounded-2xl border px-3 py-3 text-center text-sm font-semibold transition-colors cursor-pointer ${
                              isGrp
                                ? 'border-[#6C4AB6] bg-[#EDE7FA] text-[#432B7A]'
                                : 'border-[#E2DAF2] bg-white text-[#272238] hover:bg-[#F5F1FC]'
                            }`}
                          >
                            {grp.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-semibold text-[#5D5473]">
                        Idade exata selecionada:{' '}
                        <span className="text-[#6C4AB6] tabular-nums">{age} anos</span>
                      </p>
                      <div className="mt-2 grid grid-cols-5 gap-1.5">
                        {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((yr) => (
                          <button
                            key={yr}
                            type="button"
                            onClick={() => {
                              soundEngine.playSoftClick();
                              setAge(yr);
                            }}
                            className={`rounded-xl py-2 text-xs font-bold tabular-nums cursor-pointer ${
                              age === yr
                                ? 'bg-[#6C4AB6] text-white'
                                : 'bg-white border border-[#E2DAF2] text-[#272238] hover:bg-[#EDE7FA]'
                            }`}
                          >
                            {yr}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {logicalStep === 2 && (
                <div className="space-y-3">
                  <h2 className="font-display text-lg font-bold text-[#272238]">
                    Condição ou perfil observado (múltipla escolha)
                  </h2>
                  <p className="text-xs text-[#5D5473]">
                    O Guia da Família mostrará orientações específicas para cada opção marcada:
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 max-h-[340px] overflow-y-auto pr-1">
                    {CONDITION_OPTIONS.map((opt) => {
                      const active = conditions.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setConditions((prev) => toggleItem(prev, opt.id, true))}
                          className={`flex items-start justify-between gap-2 rounded-2xl border p-3 text-left cursor-pointer ${
                            active
                              ? 'border-[#6C4AB6] bg-[#EDE7FA]'
                              : 'border-[#E2DAF2] bg-white hover:bg-[#F5F1FC]'
                          }`}
                        >
                          <div>
                            <p className="text-xs font-bold text-[#272238] sm:text-sm">{opt.label}</p>
                            <p className="mt-0.5 text-[11px] text-[#5D5473] leading-snug">{opt.desc}</p>
                          </div>
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                              active ? 'bg-[#6C4AB6] text-white' : 'border border-[#CCC3E3]'
                            }`}
                          >
                            {active && <Check className="h-3.5 w-3.5" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {conditions.includes('borderline_desregulacao') && (
                    <div className="flex items-start gap-2 rounded-xl bg-[#FCE4EC] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#7D2E48]">
                      <Info className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>
                        Nota: na faixa de 3 a 12 anos, acolhemos esse perfil como dificuldades de
                        regulação emocional em desenvolvimento, com apoio gentil e acompanhamento
                        profissional quando necessário.
                      </span>
                    </div>
                  )}
                </div>
              )}

              {logicalStep === 3 && (
                <div className="space-y-4">
                  <h2 className="font-display text-lg font-bold text-[#272238]">
                    Sensibilidades sensoriais e desafios principais
                  </h2>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {SENSITIVITY_OPTIONS.map((opt) => {
                      const active = sensitivities.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSensitivities((prev) => toggleItem(prev, opt.id, false))}
                          className={`flex items-start justify-between gap-2 rounded-2xl border p-2.5 text-left cursor-pointer ${
                            active ? 'border-[#6C4AB6] bg-[#DFEEFF]' : 'border-[#E2DAF2] bg-white'
                          }`}
                        >
                          <div>
                            <p className="text-xs font-bold text-[#272238]">{opt.label}</p>
                            <p className="text-[10px] text-[#5D5473]">{opt.tip}</p>
                          </div>
                          {active && <Check className="h-3.5 w-3.5 text-[#2F6E9C] shrink-0 mt-0.5" />}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#272238]">
                      Tempo de foco e tolerância à frustração
                    </p>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {[
                        { id: 'curto' as const, label: 'Curto (5–10 min)' },
                        { id: 'moderado' as const, label: 'Moderado' },
                        { id: 'longo' as const, label: 'Longo / Persistente' },
                      ].map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playSoftClick();
                            setFrustrationTolerance(lvl.id);
                          }}
                          className={`rounded-xl border py-2.5 px-2 text-xs font-bold cursor-pointer ${
                            frustrationTolerance === lvl.id
                              ? 'border-[#37784C] bg-[#E0F3E5] text-[#225232]'
                              : 'border-[#E2DAF2] bg-white text-[#272238]'
                          }`}
                        >
                          {lvl.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {logicalStep === 4 && (
                <div className="space-y-4">
                  <h2 className="font-display text-lg font-bold text-[#272238]">
                    Temas de hiperfoco e interesse
                  </h2>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {THEME_IDS.map((tId) => {
                      const meta = HYPERFOCUS_THEMES[tId];
                      const active = hyperfocusThemes.includes(tId);
                      return (
                        <button
                          key={tId}
                          type="button"
                          onClick={() =>
                            setHyperfocusThemes((prev) => toggleItem(prev, tId, true))
                          }
                          className={`flex items-center gap-2 rounded-2xl border p-2.5 text-left cursor-pointer ${
                            active
                              ? 'border-[#6C4AB6] bg-[#FFF3CE]'
                              : 'border-[#E2DAF2] bg-white hover:bg-[#F5F1FC]'
                          }`}
                        >
                          <ThemeIllustration
                            motif={meta.items[0].motif}
                            accentColor={meta.accentHex}
                            size={32}
                          />
                          <span className="text-xs font-bold text-[#272238] truncate">
                            {meta.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {hyperfocusThemes.length > 1 && (
                    <div className="rounded-2xl border border-[#E2DAF2] bg-white p-3 space-y-2">
                      <p className="text-xs font-bold text-[#432B7A]">
                        Tema visual principal na tela inicial:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {hyperfocusThemes.map((tId, idx) => {
                          const isPrimary = idx === 0;
                          return (
                            <button
                              key={tId}
                              type="button"
                              onClick={() => {
                                soundEngine.playSoftClick();
                                setHyperfocusThemes((prev) => [
                                  tId,
                                  ...prev.filter((item) => item !== tId),
                                ]);
                              }}
                              className={`rounded-xl px-3 py-1 text-xs font-bold cursor-pointer ${
                                isPrimary
                                  ? 'bg-[#6C4AB6] text-white'
                                  : 'bg-[#F3EEFC] text-[#493280] hover:bg-[#EAE2FC]'
                              }`}
                            >
                              {HYPERFOCUS_THEMES[tId].name}
                              {isPrimary ? ' (Principal)' : ''}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  {hyperfocusThemes.includes('personalizado') && (
                    <input
                      type="text"
                      value={customThemeName}
                      onChange={(e) => setCustomThemeName(e.target.value)}
                      placeholder="Digite o tema favorito (ex.: Trens, Borboletas)..."
                      className="w-full rounded-xl border border-[#DDD4F2] bg-white px-4 py-2.5 text-sm text-[#272238]"
                    />
                  )}
                </div>
              )}

              {logicalStep === 5 && (
                <div className="space-y-4">
                  <h2 className="font-display text-lg font-bold text-[#272238]">
                    Objetivos principais da família
                  </h2>
                  <div className="grid grid-cols-1 gap-2.5">
                    {GOAL_OPTIONS.map((g) => {
                      const active = goals.includes(g.id);
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setGoals((prev) => toggleItem(prev, g.id, true))}
                          className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-semibold cursor-pointer ${
                            active
                              ? 'border-[#37784C] bg-[#E0F3E5] text-[#225232]'
                              : 'border-[#E2DAF2] bg-white text-[#272238]'
                          }`}
                        >
                          <span>{g.label}</span>
                          {active && <Check className="h-4 w-4" />}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-[#EDE7FA] px-4 py-3 text-xs font-medium text-[#432B7A]">
                    <Heart className="h-4 w-4 shrink-0" />
                    <span>Tudo fica salvo neste aparelho para o acesso diário.</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                soundEngine.playSoftClick();
                if (step > 1) setStep(step - 1);
                else onCancel();
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#EDE7FA] px-5 py-3 text-sm font-bold text-[#493280] hover:bg-[#E1D8F6] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Voltar</span>
            </button>

            {step < totalSteps ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#6C4AB6] px-6 py-3 text-sm font-bold text-white hover:bg-[#5A3BA0] cursor-pointer"
              >
                <span>Próximo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#6C4AB6] px-6 py-3 text-sm font-bold text-white hover:bg-[#5A3BA0] cursor-pointer"
              >
                <span>Concluir e Entrar</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
