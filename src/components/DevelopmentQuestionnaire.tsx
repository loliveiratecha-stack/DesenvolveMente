import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ClipboardCheck,
  Heart,
  History,
  RefreshCw,
  Save,
  Sparkles,
} from 'lucide-react';
import {
  ChildProfile,
  ObservationAnswerValue,
  ObservationEntry,
  ObservationIdentification,
  QuestionnaireAgeBracket,
  SidebarSection,
} from '../types/app';
import {
  AGE_BRACKET_OPTIONS,
  ALL_TEN_ATTENTION_PROFILES,
  analyzeObservationEntry,
  ANSWER_OPTIONS,
  QUESTIONNAIRE_DOMAINS,
  QUESTIONNAIRE_ITEMS,
  SPECIALIST_OPTIONS,
} from '../data/developmentQuestionnaire';
import { FamilyChildIllustration } from './MascotIllustrations';
import { soundEngine } from '../utils/soundEngine';

interface DevelopmentQuestionnaireProps {
  profile: ChildProfile;
  savedObservations: ObservationEntry[];
  onSaveObservation: (entry: ObservationEntry) => void;
  onNavigateSection: (section: SidebarSection) => void;
  onBackHome: () => void;
}

function getDefaultBracket(age: number): QuestionnaireAgeBracket {
  if (age <= 5) return '3_5';
  if (age <= 8) return '6_8';
  if (age <= 10) return '9_10';
  return '11_12';
}

export const DevelopmentQuestionnaire: React.FC<DevelopmentQuestionnaireProps> = ({
  profile,
  savedObservations,
  onSaveObservation,
  onNavigateSection,
  onBackHome,
}) => {
  const isSoundSensitive = profile.sensitivities.includes('som');
  const profileObservations = useMemo(
    () => savedObservations.filter((o) => o.profileId === profile.id),
    [savedObservations, profile.id]
  );

  // Modes: 'wizard' (step 0..6), 'result' (viewing current/saved observation), 'history'
  const [mode, setMode] = useState<'wizard' | 'result' | 'history'>('wizard');
  const [step, setStep] = useState<number>(0); // 0 = identification, 1..6 = domains
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
  const [justSavedMsg, setJustSavedMsg] = useState(false);

  const [identification, setIdentification] = useState<ObservationIdentification>({
    childAge: profile.age,
    ageBracket: getDefaultBracket(profile.age),
    existingDiagnosis: '',
    specialists: [],
    otherSpecialist: '',
    mainConcerns: '',
  });
  const [answers, setAnswers] = useState<Record<string, ObservationAnswerValue>>({});
  const [domainNotes, setDomainNotes] = useState<Record<string, string>>({});
  const [viewingEntry, setViewingEntry] = useState<ObservationEntry | null>(
    profileObservations[0] || null
  );

  const totalSteps = 1 + QUESTIONNAIRE_DOMAINS.length; // 7 steps total
  const progressPercent = Math.round(((step + 1) / totalSteps) * 100);

  const currentDomain = step >= 1 ? QUESTIONNAIRE_DOMAINS[step - 1] : null;
  const currentQuestions = currentDomain
    ? QUESTIONNAIRE_ITEMS.filter((q) => q.domainId === currentDomain.id)
    : [];

  const startFreshWizard = () => {
    if (!isSoundSensitive) soundEngine.playSoftClick();
    setEditingEntryId(null);
    setIdentification({
      childAge: profile.age,
      ageBracket: getDefaultBracket(profile.age),
      existingDiagnosis: '',
      specialists: [],
      otherSpecialist: '',
      mainConcerns: '',
    });
    setAnswers({});
    setDomainNotes({});
    setJustSavedMsg(false);
    setStep(0);
    setMode('wizard');
  };

  const loadEntryForUpdate = (entry: ObservationEntry) => {
    if (!isSoundSensitive) soundEngine.playSoftClick();
    setEditingEntryId(entry.id);
    setIdentification({ ...entry.identification });
    setAnswers({ ...entry.answers });
    setDomainNotes({ ...entry.domainNotes });
    setJustSavedMsg(false);
    setStep(0);
    setMode('wizard');
  };

  const toggleSpecialist = (label: string) => {
    if (!isSoundSensitive) soundEngine.playSoftClick();
    setIdentification((prev) => {
      const exists = prev.specialists.includes(label);
      return {
        ...prev,
        specialists: exists
          ? prev.specialists.filter((s) => s !== label)
          : [...prev.specialists, label],
      };
    });
  };

  const handleFinishQuestionnaire = () => {
    if (!isSoundSensitive) soundEngine.playSuccess();
    const now = new Date().toISOString();
    const existing = editingEntryId
      ? profileObservations.find((o) => o.id === editingEntryId)
      : null;

    const draftEntry: ObservationEntry = {
      id: existing ? existing.id : `obs_${Date.now()}`,
      profileId: profile.id,
      childName: profile.name,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
      identification,
      answers,
      domainNotes,
    };

    setViewingEntry(draftEntry);
    setJustSavedMsg(false);
    setMode('result');
  };

  const handleSaveToProfile = () => {
    if (!viewingEntry) return;
    if (!isSoundSensitive) soundEngine.playSuccess();
    onSaveObservation({
      ...viewingEntry,
      updatedAt: new Date().toISOString(),
    });
    setJustSavedMsg(true);
  };

  const resultAnalysis = useMemo(
    () => (viewingEntry ? analyzeObservationEntry(viewingEntry) : null),
    [viewingEntry]
  );

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAE2FC] text-[#4E378A]">
            <ClipboardCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#432B7A] sm:text-3xl">
              Conheça melhor o desenvolvimento do seu filho
            </h1>
            <p className="text-sm text-[#5D5473]">
              Observação familiar acolhedora para {profile.name} ({profile.age} anos) · Sem
              diagnósticos nem pressa.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {profileObservations.length > 0 && (
            <button
              type="button"
              onClick={() => {
                if (!isSoundSensitive) soundEngine.playSoftClick();
                setMode(mode === 'history' ? 'wizard' : 'history');
              }}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[#EDE7FA] px-4 py-2 text-xs font-bold text-[#493280] hover:bg-[#E1D8F6] cursor-pointer"
            >
              <History className="h-4 w-4" />
              <span>Histórico ({profileObservations.length})</span>
            </button>
          )}
          <button
            type="button"
            onClick={startFreshWizard}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#536DFE] px-4 py-2 text-xs font-bold text-white hover:bg-[#3F58E2] cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Nova observação</span>
          </button>
        </div>
      </div>

      {/* MODE: HISTORY */}
      {mode === 'history' && (
        <section className="space-y-4 rounded-3xl border border-[#DCE4F7] bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-[#272238]">
              Histórico de observações de {profile.name}
            </h2>
            <button
              type="button"
              onClick={() => setMode('wizard')}
              className="text-xs font-bold text-[#536DFE] hover:underline cursor-pointer"
            >
              Voltar ao questionário
            </button>
          </div>

          {profileObservations.length === 0 ? (
            <p className="text-sm text-[#5D5473]">
              Nenhuma observação foi salva ainda neste perfil.
            </p>
          ) : (
            <div className="space-y-3">
              {profileObservations.map((entry) => {
                const analysis = analyzeObservationEntry(entry);
                const dateStr = new Date(entry.updatedAt).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                });
                return (
                  <div
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5DDF5] bg-[#FAF8FF] p-4"
                  >
                    <div className="space-y-1">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#493280]">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Registrado em {dateStr}</span>
                        <span>· Idade observada: {entry.identification.childAge} anos</span>
                      </p>
                      <p className="text-sm font-semibold text-[#272238]">
                        {analysis.topDomains.length > 0
                          ? `Áreas com mais atenção: ${analysis.topDomains
                              .map((d) => d.domain.title)
                              .join(', ')}`
                          : 'Observação sem dificuldades frequentes destacadas'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setViewingEntry(entry);
                          setJustSavedMsg(true);
                          setMode('result');
                        }}
                        className="rounded-xl bg-white border border-[#DCE4F7] px-3.5 py-2 text-xs font-bold text-[#3449B8] hover:bg-[#EEF2FF] cursor-pointer"
                      >
                        Ver resultado
                      </button>
                      <button
                        type="button"
                        onClick={() => loadEntryForUpdate(entry)}
                        className="rounded-xl bg-[#EDE7FA] px-3.5 py-2 text-xs font-bold text-[#493280] hover:bg-[#E1D8F6] cursor-pointer"
                      >
                        Atualizar respostas
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* MODE: WIZARD */}
      {mode === 'wizard' && (
        <section className="rounded-3xl border border-[#DCE4F7] bg-white p-6 sm:p-8 space-y-6">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#5D5473]">
              <span>
                {step === 0
                  ? 'Etapa 1 de 7 · Identificação da criança'
                  : `Etapa ${step + 1} de ${totalSteps} · ${currentDomain?.title}`}
              </span>
              <span className="tabular-nums">{progressPercent}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-[#ECE7F7]">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full rounded-full bg-[#6C4AB6] transition-all"
              />
            </div>
          </div>

          {/* Step 0: Child Identification */}
          {step === 0 && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-[#F7F3FF] p-4">
                <FamilyChildIllustration />
                <div className="flex-1 min-w-[220px] space-y-1">
                  <h2 className="font-display text-lg font-bold text-[#432B7A]">
                    Vamos conhecer melhor seu filho?
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#4E4663]">
                    Preencha o que souber neste momento. Você pode continuar mesmo se não souber
                    responder a alguma pergunta.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="obs-age" className="block text-xs font-bold text-[#272238]">
                    Idade da criança (3 a 12 anos)
                  </label>
                  <select
                    id="obs-age"
                    value={identification.childAge}
                    onChange={(e) => {
                      const yr = Number(e.target.value);
                      setIdentification((prev) => ({
                        ...prev,
                        childAge: yr,
                        ageBracket: getDefaultBracket(yr),
                      }));
                    }}
                    className="mt-1.5 w-full rounded-2xl border border-[#DDD4F2] bg-[#FAF8FF] px-4 py-3 text-sm font-semibold text-[#272238]"
                  >
                    {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((yr) => (
                      <option key={yr} value={yr}>
                        {yr} anos
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className="text-xs font-bold text-[#272238]">Faixa etária</p>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    {AGE_BRACKET_OPTIONS.map((opt) => {
                      const active = identification.ageBracket === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            if (!isSoundSensitive) soundEngine.playSoftClick();
                            setIdentification((prev) => ({ ...prev, ageBracket: opt.id }));
                          }}
                          className={`rounded-xl border px-3 py-2 text-xs font-bold cursor-pointer ${
                            active
                              ? 'border-[#6C4AB6] bg-[#EDE7FA] text-[#432B7A]'
                              : 'border-[#E2DAF2] bg-white text-[#272238]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="obs-diag" className="block text-xs font-bold text-[#272238]">
                  A criança já possui algum diagnóstico? (Opcional — pode deixar em branco)
                </label>
                <input
                  id="obs-diag"
                  type="text"
                  value={identification.existingDiagnosis}
                  onChange={(e) =>
                    setIdentification((prev) => ({ ...prev, existingDiagnosis: e.target.value }))
                  }
                  placeholder="Ex.: Nenhum ainda, em investigação, TEA, TDAH..."
                  className="mt-1.5 w-full rounded-2xl border border-[#DDD4F2] bg-[#FAF8FF] px-4 py-3 text-sm text-[#272238]"
                />
              </div>

              <div>
                <p className="text-xs font-bold text-[#272238] mb-2">
                  Já realiza acompanhamento com algum profissional? (Opcional)
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {SPECIALIST_OPTIONS.map((sp) => {
                    const active = identification.specialists.includes(sp);
                    return (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => toggleSpecialist(sp)}
                        className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-xs font-semibold cursor-pointer ${
                          active
                            ? 'border-[#37784C] bg-[#E0F3E5] text-[#1F4B32]'
                            : 'border-[#E2DAF2] bg-[#FAF8FF] text-[#272238]'
                        }`}
                      >
                        <span>{sp}</span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={identification.otherSpecialist}
                  onChange={(e) =>
                    setIdentification((prev) => ({ ...prev, otherSpecialist: e.target.value }))
                  }
                  placeholder="Outro profissional? (Opcional)"
                  className="mt-2 w-full rounded-xl border border-[#DDD4F2] bg-[#FAF8FF] px-3.5 py-2 text-xs text-[#272238]"
                />
              </div>

              <div>
                <label htmlFor="obs-concerns" className="block text-xs font-bold text-[#272238]">
                  Quais são as principais dificuldades ou preocupações observadas pela família?
                  (Opcional)
                </label>
                <textarea
                  id="obs-concerns"
                  rows={3}
                  value={identification.mainConcerns}
                  onChange={(e) =>
                    setIdentification((prev) => ({ ...prev, mainConcerns: e.target.value }))
                  }
                  placeholder="Conte livremente o que vocês têm percebido no dia a dia, em casa ou na escola..."
                  className="mt-1.5 w-full rounded-2xl border border-[#DDD4F2] bg-[#FAF8FF] px-4 py-3 text-sm text-[#272238]"
                />
              </div>
            </div>
          )}

          {/* Steps 1..6: Developmental Domains */}
          {step >= 1 && currentDomain && (
            <div className="space-y-5">
              <div
                style={{ backgroundColor: currentDomain.cardBg }}
                className="rounded-2xl p-4 sm:p-5"
              >
                <h2
                  style={{ color: currentDomain.accentColor }}
                  className="font-display text-xl font-bold"
                >
                  {currentDomain.title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#383247]">{currentDomain.subtitle}</p>
              </div>

              <div className="space-y-4">
                {currentQuestions.map((item, qIdx) => {
                  const chosen = answers[item.id];
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-[#E5DDF5] bg-[#FAF8FF] p-4 sm:p-5 space-y-3"
                    >
                      <div>
                        <p className="font-display text-base font-bold text-[#272238]">
                          {qIdx + 1}. {item.question}
                        </p>
                        <p className="mt-1 text-xs text-[#5D5473]">
                          {item.ageContext[identification.ageBracket]}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {ANSWER_OPTIONS.map((opt) => {
                          const active = chosen === opt.value;
                          return (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => {
                                if (!isSoundSensitive) soundEngine.playSoftClick();
                                setAnswers((prev) => ({ ...prev, [item.id]: opt.value }));
                              }}
                              className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#536DFE] bg-[#536DFE] text-white'
                                  : 'border-[#DCE4F7] bg-white text-[#272238] hover:bg-[#EEF2FF]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div>
                <label
                  htmlFor={`notes-${currentDomain.id}`}
                  className="block text-xs font-bold text-[#272238]"
                >
                  Observações sobre situações específicas nesta área (opcional)
                </label>
                <textarea
                  id={`notes-${currentDomain.id}`}
                  rows={2}
                  value={domainNotes[currentDomain.id] || ''}
                  onChange={(e) =>
                    setDomainNotes((prev) => ({ ...prev, [currentDomain.id]: e.target.value }))
                  }
                  placeholder="Ex.: Acontece principalmente em lugares barulhentos ou quando está cansado..."
                  className="mt-1.5 w-full rounded-2xl border border-[#DDD4F2] bg-[#FAF8FF] px-4 py-2.5 text-sm text-[#272238]"
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEAF8] pt-5">
            <button
              type="button"
              onClick={() => {
                if (!isSoundSensitive) soundEngine.playSoftClick();
                if (step > 0) setStep((s) => s - 1);
                else onBackHome();
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#EDE7FA] px-5 py-3 text-sm font-bold text-[#493280] hover:bg-[#E1D8F6] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{step > 0 ? 'Etapa anterior' : 'Voltar ao Início'}</span>
            </button>

            {step < totalSteps - 1 ? (
              <button
                type="button"
                onClick={() => {
                  if (!isSoundSensitive) soundEngine.playSoftClick();
                  setStep((s) => s + 1);
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#536DFE] px-6 py-3 text-sm font-bold text-white hover:bg-[#3F58E2] cursor-pointer"
              >
                <span>Próxima etapa</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinishQuestionnaire}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#37784C] px-6 py-3 text-sm font-bold text-white hover:bg-[#2B603C] cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>Ver resultado da observação</span>
              </button>
            )}
          </div>
        </section>
      )}

      {/* MODE: RESULT */}
      {mode === 'result' && viewingEntry && resultAnalysis && (
        <div className="space-y-5">
          <section className="rounded-3xl border-2 border-[#DCE4F7] bg-white p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#432B7A]">
                  Resultado da observação do desenvolvimento
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#5D5473]">
                  Observação de {viewingEntry.childName} · {viewingEntry.identification.childAge}{' '}
                  anos · Registrada em{' '}
                  {new Date(viewingEntry.updatedAt).toLocaleDateString('pt-BR')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveToProfile}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#37784C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#2B603C] cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  <span>
                    {justSavedMsg ? 'Salvo no perfil ✓' : 'Salvar resultado no perfil'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => loadEntryForUpdate(viewingEntry)}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-[#EDE7FA] px-4 py-2.5 text-xs font-bold text-[#493280] hover:bg-[#E1D8F6] cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Atualizar respostas</span>
                </button>
              </div>
            </div>

            {justSavedMsg && (
              <div className="rounded-2xl bg-[#E0F3E5] px-4 py-3 text-xs font-bold text-[#1F4B32]">
                Resultado guardado no histórico de observações do perfil de {profile.name} sem
                alterar o diagnóstico cadastrado pela família.
              </div>
            )}

            {/* Warm, Non-Alarming Summary Message */}
            <div className="flex items-start gap-3 rounded-2xl bg-[#F5F1FC] p-5 text-sm leading-relaxed text-[#2D1F54]">
              <Heart className="h-5 w-5 shrink-0 text-[#B14D6C] mt-0.5 fill-current" />
              <p>{resultAnalysis.summaryMessage}</p>
            </div>

            {/* Areas with most reported difficulties */}
            {resultAnalysis.topDomains.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#272238]">
                  Áreas com mais sinais relatados pela família
                </h3>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {resultAnalysis.topDomains.map((d) => (
                    <div
                      key={d.domain.id}
                      style={{ backgroundColor: d.domain.cardBg }}
                      className="rounded-2xl border border-white/80 p-4 space-y-2"
                    >
                      <h4
                        style={{ color: d.domain.accentColor }}
                        className="font-display text-base font-bold"
                      >
                        {d.domain.title}
                      </h4>
                      <p className="text-xs font-semibold text-[#272238]">
                        {d.frequentOrAlwaysCount} resposta(s) como &quot;Frequentemente / Sempre&quot;
                        {d.sometimesCount > 0 ? ` · ${d.sometimesCount} como "Às vezes"` : ''}
                      </p>
                      {d.familyNote && (
                        <p className="rounded-xl bg-white/75 p-2.5 text-xs text-[#383247]">
                          <strong>Nota da família:</strong> {d.familyNote}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Behaviors that deserve attention + Complete Summary */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#E5DDF5] bg-[#FAF8FF] p-5 space-y-2.5">
                <h3 className="font-display text-base font-bold text-[#272238]">
                  Comportamentos que merecem atenção acolhedora
                </h3>
                {resultAnalysis.allDomains.some((d) => d.attentionItems.length > 0) ? (
                  <ul className="list-disc pl-4 space-y-1.5 text-xs text-[#383247] leading-relaxed">
                    {resultAnalysis.allDomains
                      .flatMap((d) => d.attentionItems)
                      .slice(0, 8)
                      .map((item, idx) => (
                        <li key={idx}>
                          {item.question} <strong>({item.answerLabel})</strong>
                        </li>
                      ))}
                  </ul>
                ) : (
                  <p className="text-xs text-[#5D5473]">
                    Nenhum comportamento frequente de dificuldade foi assinalado nesta observação.
                  </p>
                )}
                {viewingEntry.identification.mainConcerns.trim() && (
                  <p className="rounded-xl bg-white p-3 text-xs text-[#383247]">
                    <strong>Preocupação principal relatada:</strong>{' '}
                    {viewingEntry.identification.mainConcerns}
                  </p>
                )}
              </div>

              {/* Domain-by-domain Response Summary */}
              <div className="rounded-2xl border border-[#E5DDF5] bg-[#FAF8FF] p-5 space-y-2.5">
                <h3 className="font-display text-base font-bold text-[#272238]">
                  Resumo por área do desenvolvimento
                </h3>
                <div className="space-y-2">
                  {resultAnalysis.allDomains.map((d) => (
                    <div
                      key={d.domain.id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-xs"
                    >
                      <span className="font-bold text-[#272238]">{d.domain.title}</span>
                      <span className="text-[#5D5473] tabular-nums">
                        {d.frequentOrAlwaysCount} freq. · {d.sometimesCount} às vezes ·{' '}
                        {d.rarelyOrNeverCount} raramente/nunca
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Suggested App Resources */}
            <div className="space-y-3">
              <h3 className="font-display text-lg font-bold text-[#272238]">
                Sugestões de apoio e atividades no aplicativo
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {resultAnalysis.suggestedAppResources.map((res, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (!isSoundSensitive) soundEngine.playSoftClick();
                      onNavigateSection(res.targetSection);
                    }}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#DCE4F7] bg-[#F7F9FC] p-4 text-left hover:bg-[#EEF2FF] transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-[#272238]">{res.title}</p>
                      <p className="mt-0.5 text-xs text-[#5D5473]">{res.reason}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#536DFE]" />
                  </button>
                ))}
              </div>
            </div>

            {/* Context on the 10 attention areas without diagnosing */}
            <div className="rounded-2xl border border-[#E5DDF5] bg-[#FAF8FF] p-4 space-y-2 text-xs text-[#4E4663]">
              <p className="font-bold text-[#272238]">
                Áreas de atenção que profissionais avaliam em conjunto com a família (nunca
                diagnosticadas por questionários simples):
              </p>
              <p className="leading-relaxed">
                {ALL_TEN_ATTENTION_PROFILES.join(' · ')}. Caso haja preocupação ou prejuízo no
                cotidiano escolar ou familiar, leve suas anotações para um pediatra,
                neuropediatra, psicólogo, fonoaudiólogo ou terapeuta ocupacional.
              </p>
            </div>
          </section>

          {/* Mandatory Fixed Disclaimer */}
          <div className="flex items-start gap-3 rounded-3xl border border-[#E5DDF5] bg-white p-5 text-xs leading-relaxed text-[#383247]">
            <AlertCircle className="h-5 w-5 shrink-0 text-[#6C4AB6] mt-0.5" />
            <p>
              Este questionário é uma ferramenta de observação e orientação familiar. Ele não
              substitui avaliações médicas, psicológicas ou multidisciplinares e não fornece
              diagnósticos. Cada criança possui seu próprio ritmo de desenvolvimento. Em caso de
              dúvidas ou preocupações, procure um profissional qualificado.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
