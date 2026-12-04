export type HyperfocusThemeId =
  | 'animais'
  | 'dinossauros'
  | 'numeros'
  | 'trem'
  | 'espaco'
  | 'floresta'
  | 'planetas'
  | 'carros'
  | 'musicas'
  | 'plantas'
  | 'flores'
  | 'personalizado';

export type ProfileConditionId =
  | 'tea'
  | 'tdah'
  | 'tod'
  | 'tps'
  | 'sindrome_down'
  | 'toc'
  | 'tourette'
  | 'dislexia'
  | 'dispraxia'
  | 'borderline_desregulacao'
  | 'investigacao';

export type SensorySensitivityId =
  | 'som'
  | 'luz'
  | 'texturas'
  | 'toque'
  | 'rotina'
  | 'leitura'
  | 'motor'
  | 'emocional'
  | 'movimento';

export type FrustrationTolerance = 'curto' | 'moderado' | 'longo';

export type ParentGoalId =
  | 'autorregulacao'
  | 'comunicacao'
  | 'foco'
  | 'motor'
  | 'esportes';

export type AppScreen = 'welcome' | 'login' | 'anamnesis' | 'workspace';

export type SidebarSection =
  | 'inicio'
  | 'jogos'
  | 'progresso'
  | 'musica'
  | 'esportes'
  | 'guia'
  | 'questionario'
  | 'config';

export type GameCategoryId = 'atencao' | 'emocoes' | 'sensorial' | 'motor';

export type GameId =
  | 'memoria'
  | 'quebra-cabeca'
  | 'sequencia'
  | 'emocoes'
  | 'historia'
  | 'regras'
  | 'ritmos'
  | 'colorir'
  | 'tatil'
  | 'estatua'
  | 'circuito'
  | 'percepcao';

export interface ResponsibleAccount {
  email: string;
  password: string;
  loggedIn: boolean;
  createdAt: string;
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number; // 3 to 12
  conditions: ProfileConditionId[];
  sensitivities: SensorySensitivityId[];
  frustrationTolerance: FrustrationTolerance;
  hyperfocusThemes: HyperfocusThemeId[];
  customThemeName: string;
  goals: ParentGoalId[];
  forestBadge?: string;
  updatedAt: string;
}

export interface ActivityHistoryItem {
  id: string;
  gameId: GameId;
  title: string;
  categoryLabel: string;
  ageLevel: number;
  themeName: string;
  timestamp: string;
}

export interface ProgressState {
  completedGames: Record<string, number>;
  tactileChecked: string[];
  customRulesCreated: string[];
  storiesSaved: number;
  recentHistory: ActivityHistoryItem[];
}

export interface AudioSettings {
  ambientPlaying: boolean;
  volume: number; // 0 to 1
  sfxMuted: boolean;
}

export type QuestionnaireAgeBracket = '3_5' | '6_8' | '9_10' | '11_12';

export type ObservationAnswerValue =
  | 'nunca'
  | 'raramente'
  | 'as_vezes'
  | 'frequentemente'
  | 'sempre'
  | 'nao_sei';

export interface ObservationIdentification {
  childAge: number;
  ageBracket: QuestionnaireAgeBracket;
  existingDiagnosis: string;
  specialists: string[];
  otherSpecialist: string;
  mainConcerns: string;
}

export interface ObservationEntry {
  id: string;
  profileId: string;
  childName: string;
  createdAt: string;
  updatedAt: string;
  identification: ObservationIdentification;
  answers: Record<string, ObservationAnswerValue>;
  domainNotes: Record<string, string>;
}
