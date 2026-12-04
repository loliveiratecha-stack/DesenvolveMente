import React, { useState } from 'react';
import { CheckCircle2, Plus, Sparkles } from 'lucide-react';
import { HyperfocusThemeMeta } from '../../data/themes';
import { soundEngine } from '../../utils/soundEngine';

interface CooperativeRulesGameProps {
  age: number;
  theme: HyperfocusThemeMeta;
  savedRules: string[];
  onAddRule: (rule: string) => void;
  onComplete: () => void;
}

const SUGGESTED_RULES = [
  'Ninguém fica de fora: quem termina primeiro ajuda o amigo com calma.',
  'Antes de começar a rodada, todos respiram fundo juntos uma vez.',
  'Se alguém se sentir cansado ou incomodado com o som, pode pedir "Pausa Gentil" por 1 minuto.',
  'Em vez de competir por pontos, somamos estrelas para o mesmo time.',
];

export const CooperativeRulesGame: React.FC<CooperativeRulesGameProps> = ({
  age,
  theme,
  savedRules,
  onAddRule,
  onComplete,
}) => {
  const [newRule, setNewRule] = useState('');
  const [completedChallenges, setCompletedChallenges] = useState<string[]>([]);

  const coopChallenges = [
    {
      id: 'c1',
      title: age <= 6 ? `Construir juntos uma ponte para ${theme.items[0].label}` : `Missão Cooperativa de ${theme.name}`,
      desc:
        age <= 6
          ? 'Peguem almofadas ou peças em casa: um coloca uma peça, o outro coloca a próxima até formar um caminho seguro.'
          : 'Combinem um desafio sem vencedor nem perdedor: cada pessoa faz uma etapa para completar o objetivo em equipe.',
    },
    {
      id: 'c2',
      title: 'Regra Invertida Gentil',
      desc: 'Quando alguém bater palma bem baixinho, todos dão um passo lento; quando levantar a mão, todos sorriem em silêncio.',
    },
    {
      id: 'c3',
      title: 'Adaptação de Imprevisto',
      desc: 'Se uma peça cair ou o plano mudar no meio, a equipe vota em uma nova ideia criativa para continuar brincando.',
    },
  ];

  const handleToggleChallenge = (id: string) => {
    soundEngine.playSuccess();
    setCompletedChallenges((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    onComplete();
  };

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newRule.trim();
    if (!trimmed) return;
    soundEngine.playSuccess();
    onAddRule(trimmed);
    setNewRule('');
    onComplete();
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-xl font-bold text-[#2B2830]">
          Regras Inventadas e Dinâmica Cooperativa
        </h3>
        <p className="text-sm text-[#5C5763]">
          {age === 7
            ? 'Nível 7 anos · Escolham uma missão cooperativa e inventem 1 regra nova bem acolhedora!'
            : age >= 8
            ? 'Nível 8+ anos · Planejem acordos em dupla ou família onde todo mundo colabora.'
            : 'Pequenos desafios para brincar juntos, esperando a vez com tranquilidade.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {coopChallenges.map((ch) => {
          const done = completedChallenges.includes(ch.id);
          return (
            <div
              key={ch.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                done ? 'border-[#89BD97] bg-[#E1EFE4]' : 'border-[#E5DFD5] bg-[#FAF7F2]'
              }`}
            >
              <div>
                <h4 className="font-display text-base font-bold text-[#2B2830]">{ch.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5763]">{ch.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => handleToggleChallenge(ch.id)}
                className={`mt-4 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer ${
                  done ? 'bg-[#37784C] text-white' : 'bg-white text-[#2B2830] border border-[#D8D0C4]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{done ? 'Feito juntos!' : 'Experimentar este'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Invent a new rule */}
      <div className="rounded-2xl border border-[#E5DFD5] bg-white p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#6A4FA3]" />
          <h4 className="font-display text-base font-bold text-[#2B2830]">
            Inventar uma Regra Nova da Casa
          </h4>
        </div>

        <form onSubmit={handleCreateRule} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={newRule}
            onChange={(e) => setNewRule(e.target.value)}
            placeholder="Ex.: Quem tirar a carta do girassol escolhe a próxima música calma..."
            className="flex-1 rounded-xl border border-[#D8D0C4] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2B2830] focus:border-[#6A4FA3] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6A4FA3] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5A4190] cursor-pointer whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>Guardar Regra</span>
          </button>
        </form>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#5C5763]">Ideias prontas para adotar com 1 clique:</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_RULES.map((sr) => (
              <button
                key={sr}
                type="button"
                onClick={() => {
                  soundEngine.playMatch();
                  onAddRule(sr);
                  onComplete();
                }}
                className="rounded-xl border border-[#E5DFD5] bg-[#FAF7F2] px-3 py-2 text-left text-xs font-medium text-[#2B2830] hover:bg-[#ECE5F8] cursor-pointer"
              >
                + {sr}
              </button>
            ))}
          </div>
        </div>

        {savedRules.length > 0 && (
          <div className="border-t border-[#EFEAE1] pt-3">
            <p className="text-xs font-semibold text-[#37784C]">Regras combinadas por vocês:</p>
            <ul className="mt-2 space-y-1.5">
              {savedRules.map((r, i) => (
                <li
                  key={`${r}_${i}`}
                  className="rounded-xl bg-[#E1EFE4] px-3.5 py-2 text-sm text-[#225232]"
                >
                  {r}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
