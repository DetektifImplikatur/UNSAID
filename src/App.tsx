import { useMemo, useState } from 'react';
import { BookOpen } from 'lucide-react';
import AuditReportView from './components/AuditReportView';
import GlossaryModal from './components/GlossaryModal';
import InvestigationView from './components/InvestigationView';
import LobbyView from './components/LobbyView';
import { CASES_DATA, getLevelOrder, matchesTheoryFilter } from './data/casesData';
import {
  CareerStats,
  CaseAttemptRecord,
  PlayMode,
  TheoryFilter,
} from './types/pragmatics';
import {
  loadCareerStats,
  resetCareerStats,
  saveSessionToCareer,
} from './utils/storage';

type GameScreen = 'LOBBY' | 'INVESTIGATION' | 'AUDIT_REPORT';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('LOBBY');
  const [playMode, setPlayMode] = useState<PlayMode>('Semua Berkas (Berjenjang)');
  const [theoryFilter, setTheoryFilter] = useState<TheoryFilter>('Semua Teori');
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);

  const [careerStats, setCareerStats] = useState<CareerStats>(() => loadCareerStats());

  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionScore, setSessionScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [attempts, setAttempts] = useState<CaseAttemptRecord[]>([]);
  const [isNewHighScore, setIsNewHighScore] = useState(false);

  const activeDeck = useMemo(() => {
    const filtered = CASES_DATA.filter((item) => {
      const matchesLevel =
        playMode === 'Semua Berkas (Berjenjang)' ||
        (playMode === 'Level Pemula' && item.level === 'Pemula') ||
        (playMode === 'Level Menengah' && item.level === 'Menengah') ||
        (playMode === 'Level Lanjutan' && item.level === 'Lanjutan');

      const matchesTheory =
        theoryFilter === 'Semua Teori' || matchesTheoryFilter(item, theoryFilter);

      return matchesLevel && matchesTheory;
    });

    if (playMode === 'Semua Berkas (Berjenjang)') {
      return [...filtered].sort(
        (a, b) => getLevelOrder(a.level) - getLevelOrder(b.level)
      );
    }

    return filtered;
  }, [playMode, theoryFilter]);

  const startNewSession = () => {
    if (activeDeck.length === 0) return;
    setCurrentIndex(0);
    setSessionScore(0);
    setStreak(0);
    setBestStreak(0);
    setAttempts([]);
    setIsNewHighScore(false);
    setScreen('INVESTIGATION');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordAttempt = (record: CaseAttemptRecord) => {
    setAttempts((prev) => [...prev, record]);
    setSessionScore((prev) => prev + record.pointsEarned);

    if (record.isImplicatureCorrect && record.isMechanismCorrect) {
      setStreak((prev) => {
        const next = prev + 1;
        setBestStreak((best) => Math.max(best, next));
        return next;
      });
    } else {
      setStreak(0);
    }
  };

  const handleNextCase = () => {
    if (currentIndex + 1 < activeDeck.length) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    // Complete session & persist to localStorage
    const perfectCount = attempts.filter(
      (a) => a.isImplicatureCorrect && a.isMechanismCorrect
    ).length;
    const prevHigh = careerStats.highScore;
    const updatedStats = saveSessionToCareer(
      sessionScore,
      attempts.length,
      perfectCount
    );
    setCareerStats(updatedStats);
    setIsNewHighScore(sessionScore > prevHigh && sessionScore > 0);
    setScreen('AUDIT_REPORT');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnToLobby = () => {
    setScreen('LOBBY');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setPlayMode('Semua Berkas (Berjenjang)');
    setTheoryFilter('Semua Teori');
  };

  const handleResetCareer = () => {
    const cleared = resetCareerStats();
    setCareerStats(cleared);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-[#F1ECE1]">
      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-30 bg-[#0B1120]/95 backdrop-blur-md border-b border-[#1E293B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={handleReturnToLobby}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#FAF6EC] hover:text-[#D4A359] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            UNSAID
          </button>

          {/* Zone 2: Concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#CBD5E1]">
            <button
              type="button"
              onClick={handleReturnToLobby}
              className={`hover:text-[#FAF6EC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                screen === 'LOBBY' ? 'text-[#D4A359]' : ''
              }`}
            >
              Lobi Berkas
            </button>
            <button
              type="button"
              onClick={() => setIsGlossaryOpen(true)}
              className="hover:text-[#FAF6EC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Kamus Teori
            </button>
            {screen === 'INVESTIGATION' && (
              <button
                type="button"
                onClick={handleReturnToLobby}
                className="hover:text-[#FAF6EC] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Akhiri Sesi
              </button>
            )}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsGlossaryOpen(true)}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[#162033] border border-[#2A3954] text-xs sm:text-sm font-medium text-[#FAF6EC] hover:border-[#D4A359] hover:text-[#D4A359] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#D4A359]" aria-hidden="true" />
              <span>Kamus Saku</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {screen === 'LOBBY' && (
          <LobbyView
            careerStats={careerStats}
            playMode={playMode}
            theoryFilter={theoryFilter}
            matchingCasesCount={activeDeck.length}
            totalCasesCount={CASES_DATA.length}
            onSelectPlayMode={setPlayMode}
            onSelectTheoryFilter={setTheoryFilter}
            onStartInvestigation={startNewSession}
            onOpenGlossary={() => setIsGlossaryOpen(true)}
            onResetFilters={handleResetFilters}
            onResetCareer={handleResetCareer}
          />
        )}

        {screen === 'INVESTIGATION' && (
          <InvestigationView
            cases={activeDeck}
            currentIndex={currentIndex}
            sessionScore={sessionScore}
            streak={streak}
            onRecordAttempt={handleRecordAttempt}
            onNextCase={handleNextCase}
            onExitToLobby={handleReturnToLobby}
          />
        )}

        {screen === 'AUDIT_REPORT' && (
          <AuditReportView
            attempts={attempts}
            sessionScore={sessionScore}
            bestStreak={bestStreak}
            isNewHighScore={isNewHighScore}
            playMode={playMode}
            theoryFilter={theoryFilter}
            onReplay={startNewSession}
            onBackToLobby={handleReturnToLobby}
          />
        )}
      </main>

      {/* Minimal Quiet Footer */}
      <footer className="border-t border-[#1E293B] py-5 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#94A3B8]">
          <p>Detektif Implikatur · Lab Analisis Pragmatik (Berjalan 100% Luring)</p>
          <p>Rujukan Utama: Grice (1975) · Leech (1983) · Sperber &amp; Wilson (1995) · Levinson (2000)</p>
        </div>
      </footer>

      {/* Pocket Pragmatics Glossary Modal */}
      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
      />
    </div>
  );
}
