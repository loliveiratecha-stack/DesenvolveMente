import { useEffect, useState } from 'react';
import {
  ActivityHistoryItem,
  AppScreen,
  AudioSettings,
  ChildProfile,
  GameId,
  HyperfocusThemeId,
  ObservationEntry,
  ProgressState,
  ResponsibleAccount,
  SidebarSection,
} from './types/app';
import { getActiveThemeMeta } from './data/themes';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ParentLoginScreen } from './components/ParentLoginScreen';
import { AnamnesisWizard } from './components/AnamnesisWizard';
import { AppShell } from './components/AppShell';
import { HomeDashboard } from './components/HomeDashboard';
import { GamesHub } from './components/GamesHub';
import { ProgressView } from './components/ProgressView';
import { MusicWorld } from './components/MusicWorld';
import { SportsHub } from './components/SportsHub';
import { DevelopmentQuestionnaire } from './components/DevelopmentQuestionnaire';
import { FamilyGuide } from './components/FamilyGuide';
import { AdjustProfileModal } from './components/AdjustProfileModal';
import { soundEngine } from './utils/soundEngine';

const ACCOUNT_STORAGE_KEY = 'desenvolvemente_account_v1';
const PROFILE_STORAGE_KEY = 'desenvolvemente_profile_v1';
const PROFILES_LIST_STORAGE_KEY = 'desenvolvemente_profiles_v1';
const PROGRESS_STORAGE_KEY = 'desenvolvemente_progress_v1';
const OBSERVATIONS_STORAGE_KEY = 'desenvolvemente_observations_v1';

const DEFAULT_PROGRESS: ProgressState = {
  completedGames: {},
  tactileChecked: [],
  customRulesCreated: [],
  storiesSaved: 0,
  recentHistory: [],
};

const GAME_META_FOR_HISTORY: Record<GameId, { title: string; categoryLabel: string }> = {
  memoria: { title: 'Memória Visual', categoryLabel: 'Atenção e Memória' },
  'quebra-cabeca': { title: 'Quebra-Cabeça', categoryLabel: 'Atenção e Memória' },
  sequencia: { title: 'Sequência e Padrões', categoryLabel: 'Atenção e Memória' },
  emocoes: { title: 'Jogo das Emoções', categoryLabel: 'Emoções e Social' },
  historia: { title: 'Histórias com Figuras', categoryLabel: 'Emoções e Social' },
  regras: { title: 'Regras e Cooperação', categoryLabel: 'Emoções e Social' },
  ritmos: { title: 'Ritmos e Sons Suaves', categoryLabel: 'Sensoriais e Calma' },
  colorir: { title: 'Pintura Digital', categoryLabel: 'Sensoriais e Calma' },
  tatil: { title: 'Exploração Tátil', categoryLabel: 'Sensoriais e Calma' },
  estatua: { title: 'Estátua e Pausa', categoryLabel: 'Controle Motor' },
  circuito: { title: 'Circuito Motor', categoryLabel: 'Controle Motor' },
  percepcao: { title: 'Percepção Visual', categoryLabel: 'Controle Motor' },
};

function loadSavedAccount(): ResponsibleAccount | null {
  try {
    const raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ResponsibleAccount;
  } catch {
    return null;
  }
}

function loadSavedProfile(): ChildProfile | null {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ChildProfile;
  } catch {
    return null;
  }
}

function loadSavedProfilesList(active: ChildProfile | null): ChildProfile[] {
  try {
    const raw = localStorage.getItem(PROFILES_LIST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ChildProfile[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore
  }
  return active ? [active] : [];
}

function loadSavedProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      recentHistory: Array.isArray(parsed.recentHistory) ? parsed.recentHistory : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function loadSavedObservations(): ObservationEntry[] {
  try {
    const raw = localStorage.getItem(OBSERVATIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ObservationEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [account, setAccount] = useState<ResponsibleAccount | null>(() => loadSavedAccount());
  const [profile, setProfile] = useState<ChildProfile | null>(() => loadSavedProfile());
  const [profilesList, setProfilesList] = useState<ChildProfile[]>(() =>
    loadSavedProfilesList(loadSavedProfile())
  );
  const [progress, setProgress] = useState<ProgressState>(() => loadSavedProgress());
  const [observations, setObservations] = useState<ObservationEntry[]>(() => loadSavedObservations());

  const [screen, setScreen] = useState<AppScreen>(() => {
    const acc = loadSavedAccount();
    const prof = loadSavedProfile();
    if (acc && acc.loggedIn && prof) return 'workspace';
    return 'welcome';
  });

  const [section, setSection] = useState<SidebarSection>('inicio');
  const [pendingGame, setPendingGame] = useState<GameId | null>(null);
  const [adjustModalMode, setAdjustModalMode] = useState<'closed' | 'edit' | 'add'>('closed');

  const [audio, setAudio] = useState<AudioSettings>({
    ambientPlaying: false,
    volume: 0.35,
    sfxMuted: false,
  });

  useEffect(() => {
    if (account) {
      try {
        localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(account));
      } catch {
        // Ignore
      }
    }
  }, [account]);

  useEffect(() => {
    if (profile) {
      try {
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
      } catch {
        // Ignore
      }
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILES_LIST_STORAGE_KEY, JSON.stringify(profilesList));
    } catch {
      // Ignore
    }
  }, [profilesList]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(OBSERVATIONS_STORAGE_KEY, JSON.stringify(observations));
    } catch {
      // Ignore
    }
  }, [observations]);

  useEffect(() => {
    soundEngine.setVolume(audio.volume);
    soundEngine.setSfxMuted(audio.sfxMuted || Boolean(profile?.sensitivities.includes('som')));
  }, [audio.volume, audio.sfxMuted, profile]);

  const upsertProfile = (nextProfile: ChildProfile) => {
    setProfile(nextProfile);
    setProfilesList((prev) => {
      const exists = prev.some((p) => p.id === nextProfile.id);
      if (exists) return prev.map((p) => (p.id === nextProfile.id ? nextProfile : p));
      return [...prev, nextProfile];
    });
  };

  const handleToggleAmbient = () => {
    setAudio((prev) => {
      const nextPlaying = !prev.ambientPlaying;
      if (nextPlaying) soundEngine.startAmbientMusic();
      else soundEngine.stopAmbientMusic();
      return { ...prev, ambientPlaying: nextPlaying };
    });
  };

  const handleChangeVolume = (vol: number) => {
    setAudio((prev) => ({ ...prev, volume: vol }));
  };

  const handleToggleSfxMute = () => {
    setAudio((prev) => ({ ...prev, sfxMuted: !prev.sfxMuted }));
  };

  const handleSaveRegistration = (newAccount: ResponsibleAccount, newProfile: ChildProfile) => {
    setAccount(newAccount);
    upsertProfile(newProfile);
    setScreen('workspace');
    setSection('inicio');
  };

  const handleLogout = () => {
    setAccount((prev) => (prev ? { ...prev, loggedIn: false } : null));
    setScreen('welcome');
  };

  const handleOverrideAge = (newAge: number) => {
    if (!profile) return;
    upsertProfile({ ...profile, age: newAge, updatedAt: new Date().toISOString() });
  };

  const handleChangeTheme = (nextTheme: HyperfocusThemeId) => {
    if (!profile) return;
    const rest = profile.hyperfocusThemes.filter((t) => t !== nextTheme);
    upsertProfile({
      ...profile,
      hyperfocusThemes: [nextTheme, ...rest],
      updatedAt: new Date().toISOString(),
    });
  };

  const handleChangeForestBadge = (badgeId: string) => {
    if (!profile) return;
    upsertProfile({
      ...profile,
      forestBadge: badgeId,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSwitchProfile = (profileId: string) => {
    const found = profilesList.find((p) => p.id === profileId);
    if (found) setProfile(found);
  };

  const handleRecordGameComplete = (gameId: GameId) => {
    if (!profile) return;
    const meta = GAME_META_FOR_HISTORY[gameId];
    const themeMeta = getActiveThemeMeta(profile.hyperfocusThemes, profile.customThemeName);
    const historyItem: ActivityHistoryItem = {
      id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      gameId,
      title: meta.title,
      categoryLabel: meta.categoryLabel,
      ageLevel: profile.age,
      themeName: themeMeta.name,
      timestamp: new Date().toISOString(),
    };

    setProgress((prev) => ({
      ...prev,
      completedGames: {
        ...prev.completedGames,
        [gameId]: (prev.completedGames[gameId] || 0) + 1,
      },
      recentHistory: [historyItem, ...prev.recentHistory].slice(0, 30),
    }));
  };

  const handleToggleTactile = (id: string) => {
    setProgress((prev) => {
      const exists = prev.tactileChecked.includes(id);
      return {
        ...prev,
        tactileChecked: exists
          ? prev.tactileChecked.filter((x) => x !== id)
          : [...prev.tactileChecked, id],
      };
    });
  };

  const handleAddCustomRule = (rule: string) => {
    setProgress((prev) => ({
      ...prev,
      customRulesCreated: prev.customRulesCreated.includes(rule)
        ? prev.customRulesCreated
        : [...prev.customRulesCreated, rule],
    }));
  };

  const handleSaveObservation = (entry: ObservationEntry) => {
    setObservations((prev) => {
      const exists = prev.some((o) => o.id === entry.id);
      if (exists) {
        return prev.map((o) => (o.id === entry.id ? entry : o));
      }
      return [entry, ...prev];
    });
  };

  if (screen === 'welcome') {
    return (
      <WelcomeScreen
        existingProfile={profile}
        existingAccount={account}
        onEnter={() => {
          if (account && profile) {
            if (account.loggedIn) {
              setSection('inicio');
              setScreen('workspace');
            } else {
              setScreen('login');
            }
          } else {
            setScreen('anamnesis');
          }
        }}
        onCreateAccount={() => setScreen('anamnesis')}
      />
    );
  }

  if (screen === 'login') {
    return (
      <ParentLoginScreen
        savedAccount={account}
        onLoginSuccess={() => {
          setAccount((prev) => (prev ? { ...prev, loggedIn: true } : null));
          if (profile) {
            setSection('inicio');
            setScreen('workspace');
          } else {
            setScreen('anamnesis');
          }
        }}
        onGoToCreateAccount={() => setScreen('anamnesis')}
        onBack={() => setScreen('welcome')}
      />
    );
  }

  if (screen === 'anamnesis' || !profile) {
    return (
      <AnamnesisWizard
        existingProfile={profile}
        existingAccount={account}
        onSaveRegistration={handleSaveRegistration}
        onLogout={account ? handleLogout : undefined}
        onCancel={() => {
          if (profile && account?.loggedIn) setScreen('workspace');
          else setScreen('welcome');
        }}
      />
    );
  }

  return (
    <AppShell
      profile={profile}
      activeSection={section}
      onSelectSection={(sec) => {
        setPendingGame(null);
        if (sec === 'config') {
          setScreen('anamnesis');
        } else {
          setSection(sec);
        }
      }}
      onOpenAdjustProfile={() => setAdjustModalMode('edit')}
      onReturnWelcome={() => setScreen('welcome')}
    >
      {section === 'inicio' && (
        <HomeDashboard
          profile={profile}
          allProfiles={profilesList.length > 0 ? profilesList : [profile]}
          onNavigate={(sec) => {
            if (sec === 'config') setScreen('anamnesis');
            else setSection(sec);
          }}
          onLaunchGame={(gameId) => {
            setPendingGame(gameId);
            setSection('jogos');
          }}
          onOverrideAge={handleOverrideAge}
          onChangeTheme={handleChangeTheme}
          onChangeForestBadge={handleChangeForestBadge}
          onSwitchProfile={handleSwitchProfile}
          onOpenAddProfile={() => setAdjustModalMode('add')}
          onOpenAdjustProfile={() => setAdjustModalMode('edit')}
          onRecordChallengeComplete={() => handleRecordGameComplete('percepcao')}
          observationCount={observations.filter((o) => o.profileId === profile.id).length}
        />
      )}

      {section === 'jogos' && (
        <GamesHub
          profile={profile}
          progress={progress}
          initialGame={pendingGame}
          onBackHome={() => {
            setPendingGame(null);
            setSection('inicio');
          }}
          onRecordGameComplete={handleRecordGameComplete}
          onToggleTactile={handleToggleTactile}
          onAddCustomRule={handleAddCustomRule}
          onOverrideAge={handleOverrideAge}
        />
      )}

      {section === 'progresso' && (
        <ProgressView
          profile={profile}
          progress={progress}
          onGoToGames={() => setSection('jogos')}
        />
      )}

      {section === 'musica' && (
        <MusicWorld
          profile={profile}
          audio={audio}
          onToggleAmbient={handleToggleAmbient}
          onChangeVolume={handleChangeVolume}
          onToggleSfxMute={handleToggleSfxMute}
          onBack={() => setSection('inicio')}
          onCompleteRhythm={() => handleRecordGameComplete('ritmos')}
        />
      )}

      {section === 'esportes' && (
        <SportsHub
          profile={profile}
          allProfiles={profilesList.length > 0 ? profilesList : [profile]}
          onSwitchProfile={handleSwitchProfile}
          onEditProfile={() => setAdjustModalMode('edit')}
          onBack={() => setSection('inicio')}
          onLaunchMotorGame={(gameId) => {
            setPendingGame(gameId);
            setSection('jogos');
          }}
        />
      )}

      {section === 'questionario' && (
        <DevelopmentQuestionnaire
          profile={profile}
          savedObservations={observations}
          onSaveObservation={handleSaveObservation}
          onNavigateSection={(sec) => {
            if (sec === 'config') setScreen('anamnesis');
            else setSection(sec);
          }}
          onBackHome={() => setSection('inicio')}
        />
      )}

      {section === 'guia' && (
        <FamilyGuide
          profile={profile}
          onEditProfile={() => setScreen('anamnesis')}
          onOpenSports={() => setSection('esportes')}
        />
      )}

      {adjustModalMode !== 'closed' && (
        <AdjustProfileModal
          profile={profile}
          allProfiles={profilesList.length > 0 ? profilesList : [profile]}
          initialAddMode={adjustModalMode === 'add'}
          onClose={() => setAdjustModalMode('closed')}
          onSaveProfile={upsertProfile}
          onCreateProfile={(created) => {
            upsertProfile(created);
            setSection('inicio');
          }}
          onSwitchProfile={handleSwitchProfile}
          onOpenFullAnamnesis={() => setScreen('anamnesis')}
        />
      )}
    </AppShell>
  );
}
