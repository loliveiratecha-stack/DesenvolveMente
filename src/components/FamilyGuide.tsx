import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Brain,
  Calendar,
  ChevronDown,
  ChevronRight,
  Dribbble,
  Heart,
  Info,
  MessageCircle,
  Star,
  Trophy,
} from 'lucide-react';
import { ChildProfile, ProfileConditionId } from '../types/app';
import {
  CONDITION_GUIDES,
  FOCUS_TOLERANCE_GUIDANCE,
  SENSITIVITY_GUIDANCE,
} from '../data/familyGuideData';
import { ACTIVITY_BENEFITS, scoreSportForProfile, SPORT_RECOMMENDATIONS } from '../data/parentsGuide';
import { HYPERFOCUS_THEMES } from '../data/themes';
import { soundEngine } from '../utils/soundEngine';

interface FamilyGuideProps {
  profile: ChildProfile;
  onEditProfile: () => void;
  onOpenSports: () => void;
}

type AgeBracket = '3_5' | '6_8' | '9_12';

function getAgeBracket(age: number): AgeBracket {
  if (age <= 5) return '3_5';
  if (age <= 8) return '6_8';
  return '9_12';
}

export const FamilyGuide: React.FC<FamilyGuideProps> = ({
  profile,
  onEditProfile,
  onOpenSports,
}) => {
  const [openBlock, setOpenBlock] = useState<string>('conhecimento');
  const [panoramaBracket, setPanoramaBracket] = useState<AgeBracket>(() => getAgeBracket(profile.age));
  const [extraConditionView, setExtraConditionView] = useState<ProfileConditionId | null>(null);

  const selectedConditions = useMemo(
    () =>
      profile.conditions
        .map((id) => CONDITION_GUIDES[id])
        .filter(Boolean),
    [profile.conditions]
  );

  const hyperfocusNames = useMemo(() => {
    return profile.hyperfocusThemes
      .map((t) =>
        t === 'personalizado' && profile.customThemeName.trim()
          ? profile.customThemeName.trim()
          : HYPERFOCUS_THEMES[t]?.name
      )
      .filter(Boolean)
      .join(', ');
  }, [profile.hyperfocusThemes, profile.customThemeName]);

  const recommendedSports = useMemo(() => {
    return SPORT_RECOMMENDATIONS.map((sport) => ({
      sport,
      match: scoreSportForProfile(sport, profile),
    })).filter((s) => s.match.isHighlighted);
  }, [profile]);

  const ageBracketLabel =
    panoramaBracket === '3_5'
      ? '3 a 5 anos'
      : panoramaBracket === '6_8'
      ? '6 a 8 anos'
      : '9 a 12 anos';

  const otherConditions = (Object.keys(CONDITION_GUIDES) as ProfileConditionId[]).filter(
    (id) => !profile.conditions.includes(id)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCE4EC] text-[#B14D6C]">
            <Heart className="h-6 w-6 fill-current" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-[#432B7A] sm:text-3xl">
              Guia da Família
            </h1>
            <p className="text-sm text-[#5D5473]">
              Personalizado para {profile.name} ({profile.age} anos) ·{' '}
              {selectedConditions.map((c) => c.shortLabel).join(' · ')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            onEditProfile();
          }}
          className="rounded-2xl bg-[#EDE7FA] px-4 py-2.5 text-xs font-bold text-[#493280] hover:bg-[#E1D8F6] cursor-pointer"
        >
          Ajustar Anamnese
        </button>
      </div>

      {/* Block 1: Knowledge about Selected Conditions & Age Panorama (3 to 12 years) */}
      <section className="overflow-hidden rounded-3xl border border-[#E5DDF5] bg-white">
        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            setOpenBlock(openBlock === 'conhecimento' ? '' : 'conhecimento');
          }}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#FAF7FF] cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAE2FC] text-[#4E378A]">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-base font-bold text-[#272238] sm:text-lg">
                1. Conhecimento sobre a Condição e Panorama por Idade (3 a 12 anos)
              </span>
              <p className="text-xs text-[#5D5473]">
                Informações específicas para o perfil e faixa etária de {profile.name}
              </p>
            </div>
          </div>
          {openBlock === 'conhecimento' ? (
            <ChevronDown className="h-5 w-5 shrink-0 text-[#5D5473]" />
          ) : (
            <ChevronRight className="h-5 w-5 shrink-0 text-[#5D5473]" />
          )}
        </button>

        {openBlock === 'conhecimento' && (
          <div className="border-t border-[#EFEAF8] bg-[#FAF7FF] p-5 space-y-5">
            {/* Interactive Age Panorama Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5DDF5] bg-white p-4">
              <div>
                <p className="font-display text-sm font-bold text-[#432B7A]">
                  Panorama por Idade ({ageBracketLabel})
                </p>
                <p className="text-xs text-[#5D5473]">
                  Idade atual de {profile.name}: {profile.age} anos. Veja também outras fases:
                </p>
              </div>
              <div className="flex items-center gap-1 rounded-xl bg-[#F3EEFC] p-1">
                {[
                  { id: '3_5' as const, label: '3 a 5 anos' },
                  { id: '6_8' as const, label: '6 a 8 anos' },
                  { id: '9_12' as const, label: '9 a 12 anos' },
                ].map((br) => (
                  <button
                    key={br.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playSoftClick();
                      setPanoramaBracket(br.id);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer whitespace-nowrap ${
                      panoramaBracket === br.id
                        ? 'bg-white text-[#432B7A]'
                        : 'text-[#5D5473] hover:text-[#272238]'
                    }`}
                  >
                    {br.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Cards for EACH condition selected in Anamnesis */}
            <div className="space-y-4">
              {selectedConditions.map((cond) => (
                <article
                  key={cond.id}
                  style={{ backgroundColor: cond.cardBg }}
                  className="rounded-2xl border border-white/80 p-5 space-y-3"
                >
                  <h2 className="font-display text-lg font-bold text-[#272238]">{cond.name}</h2>
                  <p className="text-sm leading-relaxed text-[#383247]">{cond.whatIsIt}</p>
                  <p className="text-sm leading-relaxed text-[#383247]">
                    <strong className="text-[#272238]">No dia a dia:</strong> {cond.dailyImpact}
                  </p>
                  <div className="rounded-xl bg-white/80 p-3.5 text-sm leading-relaxed text-[#272238]">
                    <strong className="text-[#432B7A]">
                      Panorama ({ageBracketLabel}):
                    </strong>{' '}
                    {cond.agePanorama[panoramaBracket]}
                  </div>
                  {cond.clinicalNote && (
                    <div className="flex items-start gap-2 rounded-xl bg-[#FFFFFF]/90 border border-[#E8BAC9] p-3.5 text-xs leading-relaxed text-[#7D2E48]">
                      <Info className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{cond.clinicalNote}</span>
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Optional explorer for other conditions */}
            <div className="rounded-2xl border border-[#E5DDF5] bg-white p-4 space-y-3">
              <p className="text-xs font-bold text-[#5D5473]">
                Quer consultar informações sobre outra condição também?
              </p>
              <div className="flex flex-wrap gap-1.5">
                {otherConditions.map((cId) => {
                  const info = CONDITION_GUIDES[cId];
                  const active = extraConditionView === cId;
                  return (
                    <button
                      key={cId}
                      type="button"
                      onClick={() => {
                        soundEngine.playSoftClick();
                        setExtraConditionView(active ? null : cId);
                      }}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        active
                          ? 'bg-[#6C4AB6] text-white'
                          : 'bg-[#F3EEFC] text-[#493280] hover:bg-[#EAE2FC]'
                      }`}
                    >
                      {info.shortLabel}
                    </button>
                  );
                })}
              </div>

              {extraConditionView && (
                <div
                  style={{ backgroundColor: CONDITION_GUIDES[extraConditionView].cardBg }}
                  className="rounded-2xl p-4 space-y-2 text-sm text-[#272238]"
                >
                  <h3 className="font-display font-bold">
                    {CONDITION_GUIDES[extraConditionView].name}
                  </h3>
                  <p>{CONDITION_GUIDES[extraConditionView].whatIsIt}</p>
                  <p className="text-xs bg-white/75 rounded-xl p-3">
                    <strong>Panorama ({ageBracketLabel}):</strong>{' '}
                    {CONDITION_GUIDES[extraConditionView].agePanorama[panoramaBracket]}
                  </p>
                  {CONDITION_GUIDES[extraConditionView].clinicalNote && (
                    <p className="text-xs text-[#7D2E48] font-medium">
                      {CONDITION_GUIDES[extraConditionView].clinicalNote}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Block 2: How to Handle Sensory & Emotional Crises */}
      <section className="overflow-hidden rounded-3xl border border-[#E5DDF5] bg-white">
        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            setOpenBlock(openBlock === 'crises' ? '' : 'crises');
          }}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#FAF7FF] cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCE4EC] text-[#B14D6C]">
              <Brain className="h-5 w-5" />
            </div>
            <span className="font-display text-base font-bold text-[#272238] sm:text-lg">
              2. Como Lidar com Crises Sensoriais e Emocionais
            </span>
          </div>
          {openBlock === 'crises' ? (
            <ChevronDown className="h-5 w-5 shrink-0 text-[#5D5473]" />
          ) : (
            <ChevronRight className="h-5 w-5 shrink-0 text-[#5D5473]" />
          )}
        </button>

        {openBlock === 'crises' && (
          <div className="border-t border-[#EFEAF8] bg-[#FAF7FF] p-5 space-y-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-2xl bg-white p-4 border border-[#E5DDF5] space-y-1.5">
                <p className="text-xs font-bold text-[#B14D6C]">Prevenção e Sinais de Alerta</p>
                <p className="text-sm text-[#383247] leading-relaxed">
                  Observe sinais precoces de sobrecarga: tampar ouvidos, irritação repentina,
                  agitação motora ou silêncio abrupto. Agir cedo evita o esgotamento.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4 border border-[#E5DDF5] space-y-1.5">
                <p className="text-xs font-bold text-[#B14D6C]">Durante e Pós-Crise</p>
                <p className="text-sm text-[#383247] leading-relaxed">
                  Reduza barulho e luzes, fale em tom baixo e curto (&quot;Estou aqui com você&quot;),
                  garanta segurança física e só converse sobre o ocorrido depois que o corpo relaxar.
                </p>
              </div>
            </div>

            {selectedConditions.map((cond) => (
              <p key={cond.id} className="rounded-xl bg-[#FCE4EC]/60 px-4 py-2.5 text-xs text-[#592335]">
                <strong>Para {cond.shortLabel}:</strong> {cond.crisisTip}
              </p>
            ))}

            {profile.sensitivities.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#272238]">
                  Cuidados para as sensibilidades marcadas na anamnese:
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {profile.sensitivities.map((sId) => {
                    const info = SENSITIVITY_GUIDANCE[sId];
                    if (!info) return null;
                    return (
                      <div key={sId} className="rounded-xl bg-white border border-[#E5DDF5] p-3 text-xs text-[#383247]">
                        <strong className="text-[#272238]">{info.label}:</strong> {info.tip}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Block 3: Tips to Stimulate Communication */}
      <section className="overflow-hidden rounded-3xl border border-[#E5DDF5] bg-white">
        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            setOpenBlock(openBlock === 'comunicacao' ? '' : 'comunicacao');
          }}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#FAF7FF] cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DFEEFF] text-[#2B5B8C]">
              <MessageCircle className="h-5 w-5" />
            </div>
            <span className="font-display text-base font-bold text-[#272238] sm:text-lg">
              3. Dicas para Estimular a Comunicação
            </span>
          </div>
          {openBlock === 'comunicacao' ? (
            <ChevronDown className="h-5 w-5 shrink-0 text-[#5D5473]" />
          ) : (
            <ChevronRight className="h-5 w-5 shrink-0 text-[#5D5473]" />
          )}
        </button>

        {openBlock === 'comunicacao' && (
          <div className="border-t border-[#EFEAF8] bg-[#FAF7FF] p-5 space-y-3 text-sm text-[#383247]">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Escuta ativa e tempo extra:</strong> aguarde alguns segundos a mais após uma
                pergunta sem completar a frase pela criança.
              </li>
              <li>
                <strong>Apoios visuais:</strong> use figuras, cartões de emoções e histórias visuais
                (&quot;minha vez / sua vez&quot;) para facilitar a expressão.
              </li>
              <li>
                <strong>Ponte pelo hiperfoco ({hyperfocusNames}):</strong> iniciar diálogos usando
                os temas favoritos de {profile.name} abre portas naturais para conversar e brincar.
              </li>
            </ul>
            {selectedConditions.map((cond) => (
              <p key={cond.id} className="rounded-xl bg-[#DFEEFF]/70 px-4 py-2.5 text-xs text-[#1F4569]">
                <strong>Dica para {cond.shortLabel}:</strong> {cond.communicationTip}
              </p>
            ))}
          </div>
        )}
      </section>

      {/* Block 4: Routine and Organization */}
      <section className="overflow-hidden rounded-3xl border border-[#E5DDF5] bg-white">
        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            setOpenBlock(openBlock === 'rotina' ? '' : 'rotina');
          }}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#FAF7FF] cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDE5DC] text-[#B85741]">
              <Calendar className="h-5 w-5" />
            </div>
            <span className="font-display text-base font-bold text-[#272238] sm:text-lg">
              4. Rotina e Organização
            </span>
          </div>
          {openBlock === 'rotina' ? (
            <ChevronDown className="h-5 w-5 shrink-0 text-[#5D5473]" />
          ) : (
            <ChevronRight className="h-5 w-5 shrink-0 text-[#5D5473]" />
          )}
        </button>

        {openBlock === 'rotina' && (
          <div className="border-t border-[#EFEAF8] bg-[#FAF7FF] p-5 space-y-3 text-sm text-[#383247]">
            <p className="rounded-xl bg-[#FFF3CE] px-4 py-3 text-xs font-semibold text-[#6F5210]">
              {FOCUS_TOLERANCE_GUIDANCE[profile.frustrationTolerance]}
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Previsibilidade visual:</strong> quadros simples de &quot;agora e depois&quot;
                diminuem a ansiedade diante de tarefas do dia.
              </li>
              <li>
                <strong>Antecipação de transições:</strong> avise com calma 2 rodadas ou 5 minutos
                antes de encerrar telas, passeios ou brincadeiras.
              </li>
            </ul>
            {selectedConditions.map((cond) => (
              <p key={cond.id} className="rounded-xl bg-[#FDE5DC]/75 px-4 py-2.5 text-xs text-[#733223]">
                <strong>Para {cond.shortLabel}:</strong> {cond.routineTip}
              </p>
            ))}
          </div>
        )}
      </section>

      {/* Block 5: Physical Activity and Sports */}
      <section className="overflow-hidden rounded-3xl border border-[#E5DDF5] bg-white">
        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            setOpenBlock(openBlock === 'esportes' ? '' : 'esportes');
          }}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#FAF7FF] cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E0F3E5] text-[#27633B]">
              <Dribbble className="h-5 w-5" />
            </div>
            <span className="font-display text-base font-bold text-[#272238] sm:text-lg">
              5. Atividade Física e Esportes Recomendados
            </span>
          </div>
          {openBlock === 'esportes' ? (
            <ChevronDown className="h-5 w-5 shrink-0 text-[#5D5473]" />
          ) : (
            <ChevronRight className="h-5 w-5 shrink-0 text-[#5D5473]" />
          )}
        </button>

        {openBlock === 'esportes' && (
          <div className="border-t border-[#EFEAF8] bg-[#FAF7FF] p-5 space-y-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {(recommendedSports.length > 0 ? recommendedSports : SPORT_RECOMMENDATIONS.map((sport) => ({ sport, match: { reason: 'Indicado' } }))).map(
                ({ sport, match }) => (
                  <div
                    key={sport.id}
                    style={{ backgroundColor: sport.cardBg }}
                    className="rounded-2xl border border-white/80 p-4 space-y-1.5"
                  >
                    <p className="text-[11px] font-bold text-[#5D5473]">{match.reason}</p>
                    <h3 className="font-display text-base font-bold text-[#272238]">{sport.title}</h3>
                    <p className="text-xs text-[#383247] leading-relaxed">{sport.whyItWorks}</p>
                  </div>
                )
              )}
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {ACTIVITY_BENEFITS.map((b) => (
                <div key={b.id} className="rounded-xl bg-white border border-[#E5DDF5] p-3 text-xs">
                  <p className="font-bold text-[#272238]">{b.title}</p>
                  <p className="mt-1 text-[#5D5473] leading-snug">{b.description}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playSoftClick();
                onOpenSports();
              }}
              className="rounded-2xl bg-[#E0F3E5] px-5 py-2.5 text-xs font-bold text-[#27633B] hover:bg-[#CCEAD3] cursor-pointer"
            >
              Explorar todas as modalidades em Movimente-se
            </button>
          </div>
        )}
      </section>

      {/* Block 6: Autonomy and Celebrating Achievements */}
      <section className="overflow-hidden rounded-3xl border border-[#E5DDF5] bg-white">
        <button
          type="button"
          onClick={() => {
            soundEngine.playSoftClick();
            setOpenBlock(openBlock === 'autonomia' ? '' : 'autonomia');
          }}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#FAF7FF] cursor-pointer"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF3CE] text-[#8E6A14]">
              <Trophy className="h-5 w-5" />
            </div>
            <span className="font-display text-base font-bold text-[#272238] sm:text-lg">
              6. Como Incentivar a Autonomia e Reconhecer Conquistas
            </span>
          </div>
          {openBlock === 'autonomia' ? (
            <ChevronDown className="h-5 w-5 shrink-0 text-[#5D5473]" />
          ) : (
            <ChevronRight className="h-5 w-5 shrink-0 text-[#5D5473]" />
          )}
        </button>

        {openBlock === 'autonomia' && (
          <div className="border-t border-[#EFEAF8] bg-[#FAF7FF] p-5 space-y-3 text-sm text-[#383247]">
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Quebre tarefas grandes em pequenos passos:</strong> em vez de &quot;arrume o
                quarto&quot;, peça &quot;vamos guardar os carrinhos nesta caixa primeiro&quot;.
              </li>
              <li>
                <strong>Ofereça escolhas seguras:</strong> dar duas boas opções fortalece confiança
                e reduz resistências.
              </li>
              <li>
                <strong>Celebre avanços diários:</strong> valorize o esforço, a paciência e a
                tentativa sem comparar com outras crianças.
              </li>
            </ul>
            {selectedConditions.map((cond) => (
              <p key={cond.id} className="rounded-xl bg-[#FFF3CE]/80 px-4 py-2.5 text-xs text-[#5E450A]">
                <strong>Para {cond.shortLabel}:</strong> {cond.autonomyTip}
              </p>
            ))}
          </div>
        )}
      </section>

      {/* Ethical & Professional Disclaimer */}
      <div className="rounded-3xl border border-[#E5DDF5] bg-[#FFFFFF] p-5 flex items-start gap-3 text-xs leading-relaxed text-[#4E4663]">
        <AlertCircle className="h-5 w-5 shrink-0 text-[#6C4AB6] mt-0.5" />
        <p>
          <strong>Aviso importante:</strong> O <strong>DesenvolveMente</strong> é uma ferramenta de
          apoio educacional, lúdico e informativo e <strong>não substitui</strong> avaliação ou
          acompanhamento médico, psicológico, psicopedagógico, fonoaudiológico, terapêutico
          ocupacional ou de educação física.
        </p>
      </div>

      {/* Bottom Reassuring Lavender Banner */}
      <div className="flex items-center justify-center gap-3 rounded-3xl bg-[#EAE2FC] px-6 py-4 text-center">
        <Star className="h-5 w-5 text-[#9A630E] fill-[#F2B938] shrink-0" />
        <p className="font-display text-sm font-bold text-[#432B7A] sm:text-base">
          Você não está sozinho! Estamos juntos nessa jornada.
        </p>
      </div>
    </div>
  );
};
