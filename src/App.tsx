import { useState, useEffect, useCallback } from 'react';
import {
  BookOpen,
  Compass,
  HelpCircle,
  Home,
  ShieldAlert,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ClueReward,
  GAME_CHAPTERS,
  RoomHotspot,
} from './data/gameChapters';
import { RoomStage } from './components/RoomStage';
import { NotebookPanel, NotebookTab } from './components/NotebookPanel';
import { InspectionModal } from './components/InspectionModal';
import {
  GameOverScreen,
  TitleScreen,
  VictoryScreen,
} from './components/ReportScreens';
import { TimeAttackView } from './components/TimeAttackView';
import { soundFx } from './utils/soundFx';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'TIME_ATTACK' | 'GAME_OVER' | 'VICTORY';
type MobileView = 'stage' | 'notebook';

interface SavedProgress {
  chapterIndex: number;
  trustScore: number;
  mistakesCount: number;
  elapsedSeconds: number;
  solvedHotspots: string[];
  clues: ClueReward[];
  revealedHintLevel: number;
}

const STORAGE_KEY = 'zeroroom_digital_ethics_save_v1';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [chapterIndex, setChapterIndex] = useState<number>(0);
  const [trustScore, setTrustScore] = useState<number>(100);
  const [mistakesCount, setMistakesCount] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [solvedHotspots, setSolvedHotspots] = useState<string[]>([]);
  const [clues, setClues] = useState<ClueReward[]>([]);
  const [revealedHintLevel, setRevealedHintLevel] = useState<number>(0);
  const [activeHotspot, setActiveHotspot] = useState<RoomHotspot | null>(null);
  const [notebookTab, setNotebookTab] = useState<NotebookTab>('clues');
  const [mobileView, setMobileView] = useState<MobileView>('stage');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [stageShake, setStageShake] = useState<boolean>(false);
  const [lastErrorReason, setLastErrorReason] = useState<string>('');
  const [savedProgress, setSavedProgress] = useState<SavedProgress | null>(null);
  const [timeAttackBestScore, setTimeAttackBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('zeroroom_timeattack_best_v1');
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  // Load saved progress on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedProgress;
        if (
          typeof parsed.chapterIndex === 'number' &&
          parsed.chapterIndex >= 0 &&
          parsed.chapterIndex < GAME_CHAPTERS.length
        ) {
          setSavedProgress(parsed);
        }
      }
    } catch {
      // ignore corrupted storage
    }
  }, []);

  // Persist progress while playing
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const payload: SavedProgress = {
      chapterIndex,
      trustScore,
      mistakesCount,
      elapsedSeconds,
      solvedHotspots,
      clues,
      revealedHintLevel,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setSavedProgress(payload);
    } catch {
      // ignore storage errors
    }
  }, [
    gameState,
    chapterIndex,
    trustScore,
    mistakesCount,
    elapsedSeconds,
    solvedHotspots,
    clues,
    revealedHintLevel,
  ]);

  // Escape timer
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameState]);

  const currentChapter = GAME_CHAPTERS[chapterIndex] ?? GAME_CHAPTERS[0];

  const handleToggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    soundFx.muted = next;
    if (!next) soundFx.playClick();
  };

  const startNewGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSavedProgress(null);
    setChapterIndex(0);
    setTrustScore(100);
    setMistakesCount(0);
    setElapsedSeconds(0);
    setSolvedHotspots([]);
    setClues([]);
    setRevealedHintLevel(0);
    setActiveHotspot(null);
    setNotebookTab('clues');
    setMobileView('stage');
    setLastErrorReason('');
    setGameState('PLAYING');
  };

  const startFromChapter = (idx: number) => {
    setChapterIndex(idx);
    setTrustScore(100);
    setMistakesCount(0);
    setElapsedSeconds(0);
    setSolvedHotspots([]);
    setClues([]);
    setRevealedHintLevel(0);
    setActiveHotspot(null);
    setNotebookTab('clues');
    setMobileView('stage');
    setLastErrorReason('');
    setGameState('PLAYING');
  };

  const continueSavedGame = () => {
    if (!savedProgress) {
      startNewGame();
      return;
    }
    setChapterIndex(savedProgress.chapterIndex);
    setTrustScore(savedProgress.trustScore);
    setMistakesCount(savedProgress.mistakesCount);
    setElapsedSeconds(savedProgress.elapsedSeconds);
    setSolvedHotspots(savedProgress.solvedHotspots);
    setClues(savedProgress.clues);
    setRevealedHintLevel(savedProgress.revealedHintLevel);
    setActiveHotspot(null);
    setNotebookTab('clues');
    setMobileView('stage');
    setGameState('PLAYING');
  };

  const handleSolveHotspot = useCallback((hotspot: RoomHotspot) => {
    setSolvedHotspots((prev) =>
      prev.includes(hotspot.id) ? prev : [...prev, hotspot.id]
    );
    if (hotspot.clueReward) {
      const reward = hotspot.clueReward;
      setClues((prev) =>
        prev.some((c) => c.id === reward.id) ? prev : [...prev, reward]
      );
    }
  }, []);

  const handleMistake = useCallback((penalty: number, reason: string) => {
    setMistakesCount((prev) => prev + 1);
    setLastErrorReason(reason);
    setStageShake(true);
    setTimeout(() => setStageShake(false), 400);

    setTrustScore((prev) => {
      const next = Math.max(0, prev - penalty);
      if (next <= 0) {
        setActiveHotspot(null);
        setGameState('GAME_OVER');
      }
      return next;
    });
  }, []);

  const handleUnlockChapter = () => {
    setActiveHotspot(null);
    if (chapterIndex < GAME_CHAPTERS.length - 1) {
      setChapterIndex((prev) => prev + 1);
      setRevealedHintLevel(0);
      setNotebookTab('clues');
      setMobileView('stage');
    } else {
      localStorage.removeItem(STORAGE_KEY);
      setSavedProgress(null);
      setGameState('VICTORY');
    }
  };

  const handleRetryChapter = () => {
    const currentHotspotIds = currentChapter.hotspots.map((h) => h.id);
    const currentClueIds = currentChapter.hotspots
      .map((h) => h.clueReward?.id)
      .filter((id): id is string => Boolean(id));

    setTrustScore(100);
    setSolvedHotspots((prev) =>
      prev.filter((id) => !currentHotspotIds.includes(id))
    );
    setClues((prev) => prev.filter((c) => !currentClueIds.includes(c.id)));
    setRevealedHintLevel(0);
    setLastErrorReason('');
    setActiveHotspot(null);
    setMobileView('stage');
    setGameState('PLAYING');
  };

  if (gameState === 'TITLE_MENU') {
    const savedChapter = savedProgress
      ? GAME_CHAPTERS[savedProgress.chapterIndex]?.location
      : undefined;
    return (
      <TitleScreen
        hasSavedProgress={Boolean(savedProgress)}
        savedChapterTitle={savedChapter}
        timeAttackBestScore={timeAttackBestScore}
        onStartNew={startNewGame}
        onContinue={continueSavedGame}
        onStartTimeAttack={() => setGameState('TIME_ATTACK')}
        onStartChapter={startFromChapter}
      />
    );
  }

  if (gameState === 'TIME_ATTACK') {
    return (
      <TimeAttackView
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onExitToMenu={() => {
          try {
            const saved = localStorage.getItem('zeroroom_timeattack_best_v1');
            if (saved) setTimeAttackBestScore(parseInt(saved, 10) || 0);
          } catch {
            // ignore
          }
          setGameState('TITLE_MENU');
        }}
      />
    );
  }

  if (gameState === 'VICTORY') {
    return (
      <VictoryScreen
        trustScore={trustScore}
        mistakesCount={mistakesCount}
        elapsedSeconds={elapsedSeconds}
        onRestart={startNewGame}
      />
    );
  }

  if (gameState === 'GAME_OVER') {
    return (
      <GameOverScreen
        chapterTitle={`${currentChapter.title} (${currentChapter.location})`}
        lastErrorReason={lastErrorReason}
        onRetryChapter={handleRetryChapter}
        onRestartAll={startNewGame}
      />
    );
  }

  // Filter clues belonging to current chapter first (or show all with current chapter highlighted)
  const currentChapterClueIds = currentChapter.hotspots
    .map((h) => h.clueReward?.id)
    .filter((id): id is string => Boolean(id));
  const chapterClues = clues.filter((c) => currentChapterClueIds.includes(c.id));
  const chapterCodeFragments = chapterClues
    .map((c) => c.codeFragment)
    .filter((frag): frag is string => Boolean(frag));

  const trustLow = trustScore <= 40;

  return (
    <div
      className={`min-h-screen bg-[#090B0E] text-slate-100 flex flex-col ${
        stageShake ? 'animate-shake' : ''
      }`}
    >
      {/* Compact 3-Zone Top Bar (h-14 = 56px, <= 8% of mobile viewport) */}
      <header className="sticky top-0 z-30 h-14 bg-[#0D1117]/95 backdrop-blur-md border-b border-slate-800 px-3 sm:px-6 flex items-center justify-between gap-4">
        {/* Zone 1: Brand / Chapter */}
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-display font-bold text-base sm:text-lg text-white whitespace-nowrap shrink-0">
            제로룸
          </span>
          <span className="hidden sm:inline text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="text-xs sm:text-sm text-slate-300 truncate">
            0{currentChapter.chapterNumber}구역 {currentChapter.location}
          </span>
        </div>

        {/* Zone 2: Digital Trust Meter (Icon + Label + Numeric Value) */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold whitespace-nowrap ${
              trustLow
                ? 'bg-red-950/60 border-red-700 text-red-200'
                : 'bg-slate-900 border-slate-700 text-slate-200'
            }`}
          >
            {trustLow ? (
              <ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            )}
            <span>신뢰도</span>
            <span className="font-mono-num">{trustScore}%</span>
          </div>
        </div>

        {/* Zone 3: Sound & Home Actions */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? '효과음 켜기' : '효과음 끄기'}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-slate-500" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              setGameState('TITLE_MENU');
            }}
            aria-label="처음 화면으로"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <Home className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Responsive Workspace (Mobile single view + Desktop 2-column split) */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-4 pb-24 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Center Interactive Stage */}
        <section
          className={`lg:col-span-7 space-y-4 ${
            mobileView === 'stage' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* Chapter Intro & Topic Metadata */}
          <div className="bg-[#12161F] border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-amber-400 font-medium">
              <span>{currentChapter.title}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-400">{currentChapter.topic}</span>
            </div>
            <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
              {currentChapter.introStory}
            </p>
          </div>

          {/* Interactive 4:3 Room Scene + Quick Object Strip */}
          <RoomStage
            chapter={currentChapter}
            solvedHotspots={solvedHotspots}
            onSelectHotspot={setActiveHotspot}
          />
        </section>

        {/* Right Investigation Notebook Panel */}
        <aside
          className={`lg:col-span-5 lg:sticky lg:top-20 ${
            mobileView === 'notebook' ? 'block' : 'hidden lg:block'
          }`}
        >
          <NotebookPanel
            chapter={currentChapter}
            activeTab={notebookTab}
            onChangeTab={setNotebookTab}
            clues={chapterClues}
            solvedHotspots={solvedHotspots}
            revealedHintLevel={revealedHintLevel}
            onRevealHint={() =>
              setRevealedHintLevel((prev) => Math.min(2, prev + 1))
            }
            onSelectHotspot={(spot) => setActiveHotspot(spot)}
          />
        </aside>
      </main>

      {/* Mobile Bottom Thumb-Zone Navigation Bar (h-16 = 64px, hidden on desktop lg:) */}
      <nav
        aria-label="모바일 탐색 메뉴"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-16 bg-[#0D1117]/95 backdrop-blur-md border-t border-slate-800 grid grid-cols-3 items-center px-2"
      >
        <button
          type="button"
          onClick={() => {
            soundFx.playClick();
            setMobileView('stage');
          }}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors ${
            mobileView === 'stage' ? 'text-amber-400' : 'text-slate-400'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[11px] font-medium">현장 탐색</span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundFx.playClick();
            setNotebookTab('clues');
            setMobileView('notebook');
          }}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors ${
            mobileView === 'notebook' && notebookTab !== 'hints'
              ? 'text-emerald-400'
              : 'text-slate-400'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[11px] font-medium">
            단서 ({chapterClues.length})
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            soundFx.playClick();
            setNotebookTab('hints');
            setMobileView('notebook');
          }}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors ${
            mobileView === 'notebook' && notebookTab === 'hints'
              ? 'text-sky-400'
              : 'text-slate-400'
          }`}
        >
          <HelpCircle className="w-5 h-5" />
          <span className="text-[11px] font-medium">힌트</span>
        </button>
      </nav>

      {/* Hotspot Inspection / Puzzle / Keypad Modal */}
      {activeHotspot && (
        <InspectionModal
          hotspot={activeHotspot}
          isSolved={solvedHotspots.includes(activeHotspot.id)}
          isFinalChapter={chapterIndex === GAME_CHAPTERS.length - 1}
          collectedCodeFragments={chapterCodeFragments}
          onClose={() => setActiveHotspot(null)}
          onSolveHotspot={handleSolveHotspot}
          onMistake={handleMistake}
          onUnlockChapter={handleUnlockChapter}
        />
      )}
    </div>
  );
}
