import { useState } from 'react';
import { ArrowRight, Award, BookOpen, FolderOpen, RotateCcw } from 'lucide-react';
import {
  CareerStats,
  PlayMode,
  TheoryFilter,
} from '../types/pragmatics';
import { getRankForScore, RANK_TIERS } from '../utils/storage';

interface LobbyViewProps {
  careerStats: CareerStats;
  playMode: PlayMode;
  theoryFilter: TheoryFilter;
  matchingCasesCount: number;
  totalCasesCount: number;
  onSelectPlayMode: (mode: PlayMode) => void;
  onSelectTheoryFilter: (theory: TheoryFilter) => void;
  onStartInvestigation: () => void;
  onOpenGlossary: () => void;
  onResetFilters: () => void;
  onResetCareer: () => void;
}

const PLAY_MODES: Array<{ mode: PlayMode; hint: string }> = [
  { mode: 'Semua Berkas (Berjenjang)', hint: 'Urutan Pemula hingga Lanjutan' },
  { mode: 'Level Pemula', hint: 'Dasar maksim & skalar' },
  { mode: 'Level Menengah', hint: 'Ironi, kesantunan & relevansi' },
  { mode: 'Level Lanjutan', hint: 'Heuristik Neo-Gricean & opting out' },
];

const THEORY_FILTERS: TheoryFilter[] = [
  'Semua Teori',
  'Grice',
  'Sperber & Wilson',
  'Leech',
  'Neo-Gricean',
];

export default function LobbyView({
  careerStats,
  playMode,
  theoryFilter,
  matchingCasesCount,
  totalCasesCount,
  onSelectPlayMode,
  onSelectTheoryFilter,
  onStartInvestigation,
  onOpenGlossary,
  onResetFilters,
  onResetCareer,
}: LobbyViewProps) {
  const [imageError, setImageError] = useState(false);
  const [confirmResetCareer, setConfirmResetCareer] = useState(false);

  const effectiveCareerScore = Math.max(careerStats.highScore, careerStats.totalCareerScore);
  const currentRank = getRankForScore(effectiveCareerScore);

  const progressPercent = currentRank.nextMinScore
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(
            ((effectiveCareerScore - currentRank.minScore) /
              (currentRank.nextMinScore - currentRank.minScore)) *
              100
          )
        )
      )
    : 100;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-7 bg-[#131D33] border border-[#24324D] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <p className="text-xs sm:text-sm font-medium text-[#D4A359] tracking-wide">
              Laboratorium Analisis Pragmatik · Arsip Kasus Tuturan
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#FAF6EC] leading-tight text-balance">
              UNSAID
            </h1>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
              Bedah maksud tersembunyi di balik percakapan nyata melalui dua tahap deduksi
              pragmatik: dekode implikatur tuturan dan diagnosis mekanisme teoretis menurut
              Grice, Sperber &amp; Wilson, Leech, serta tradisi Neo-Gricean.
            </p>
          </div>

          <div className="flex flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onStartInvestigation}
              disabled={matchingCasesCount === 0}
              className="w-full sm:w-auto min-h-[48px] px-4 sm:px-5 py-3 rounded-xl bg-[#D4A359] text-[#0B1120] font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:bg-[#E1B56E] active:scale-[0.99] transition-all disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Mulai Investigasi ({matchingCasesCount} Berkas)</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenGlossary}
              className="w-full sm:w-auto min-h-[48px] px-4 sm:px-5 py-3 rounded-xl bg-[#1A2640] text-[#FAF6EC] border border-[#2D3E5E] font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:border-[#D4A359]/60 hover:bg-[#21304F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#D4A359] shrink-0" aria-hidden="true" />
              <span>Kamus Saku Teori Pragmatik</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#24324D] bg-[#131D33] min-h-[220px] flex">
          {!imageError ? (
            <img
              src="/src/assets/images/noir_pragmatics_archive_1797168856277.jpg"
              alt="Meja kerja arsip detektif linguistik dengan lampu kuningan, kaca pembesar, dan transkrip tuturan"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-full p-6 flex flex-col justify-center items-center text-center bg-gradient-to-br from-[#162033] to-[#0B1120] space-y-2">
              <FolderOpen className="w-10 h-10 text-[#D4A359]" aria-hidden="true" />
              <p className="font-display text-lg font-semibold text-[#FAF6EC]">
                Arsip Kasus Pragmatik
              </p>
              <p className="text-xs text-[#94A3B8]">
                {totalCasesCount} berkas percakapan siap dianalisis secara luring
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Detective Rank & LocalStorage Stats Strip */}
      <section className="bg-[#FAF6EC] text-[#1C1917] border border-[#E5DEC9] rounded-2xl p-5 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6 space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-[#6B5B3E]">
              <Award className="w-4 h-4 text-[#A17228]" aria-hidden="true" />
              <span>Pangkat Detektif Saat Ini</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-bold text-[#111827]">
                {currentRank.title}
              </h2>
              <span className="font-mono-tabular text-xs font-medium text-[#6B5B3E]">
                {currentRank.nextMinScore
                  ? `Menuju ${currentRank.nextTitle}: ${effectiveCareerScore} / ${currentRank.nextMinScore} poin`
                  : 'Pangkat Tertinggi Tercapai'}
              </span>
            </div>
            <p className="text-sm text-[#4B5563] leading-relaxed">{currentRank.description}</p>
            <div className="w-full h-2 bg-[#E5DEC9] rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-[#B7822E] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-3 gap-4 pt-4 md:pt-0 md:pl-6 border-t md:border-t-0 md:border-l border-[#E5DEC9]">
            <div>
              <p className="text-xs text-[#6B5B3E]">Skor Tertinggi</p>
              <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#111827] mt-1">
                {careerStats.highScore}
              </p>
              <p className="text-xs text-[#6B7280] mt-0.5">Rekor per sesi</p>
            </div>
            <div>
              <p className="text-xs text-[#6B5B3E]">Poin Karier</p>
              <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#111827] mt-1">
                {careerStats.totalCareerScore}
              </p>
              <p className="text-xs text-[#6B7280] mt-0.5">Akumulasi lokal</p>
            </div>
            <div>
              <p className="text-xs text-[#6B5B3E]">Berkas Tuntas</p>
              <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#111827] mt-1">
                {careerStats.casesAnalyzed}
              </p>
              <p className="text-xs text-[#6B7280] mt-0.5">
                {careerStats.sessionsCompleted} sesi selesai
              </p>
            </div>
          </div>
        </div>

        {/* Rank Ladder Reference + Reset Option */}
        <div className="mt-5 pt-4 border-t border-[#E5DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#57534E]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold text-[#1C1917]">Jenjang Pangkat:</span>
            {RANK_TIERS.map((tier, idx) => (
              <span key={tier.title} className="inline-flex items-center gap-1.5">
                <span
                  className={
                    tier.title === currentRank.title
                      ? 'font-semibold text-[#92621A]'
                      : 'text-[#57534E]'
                  }
                >
                  {tier.title} ({tier.minScore}+)
                </span>
                {idx < RANK_TIERS.length - 1 && <span aria-hidden="true">→</span>}
              </span>
            ))}
          </div>

          {careerStats.sessionsCompleted > 0 && (
            <div className="shrink-0">
              {!confirmResetCareer ? (
                <button
                  type="button"
                  onClick={() => setConfirmResetCareer(true)}
                  className="min-h-[48px] px-3 py-2 text-xs font-medium text-[#6B5B3E] hover:text-[#B91C1C] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset Rekor Lokal</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetCareer();
                      setConfirmResetCareer(false);
                    }}
                    className="min-h-[48px] px-3 py-2 rounded-lg bg-[#B91C1C] text-white text-xs font-medium cursor-pointer"
                  >
                    Ya, Hapus Rekor
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetCareer(false)}
                    className="min-h-[48px] px-3 py-2 rounded-lg bg-[#E5DEC9] text-[#1C1917] text-xs font-medium cursor-pointer"
                  >
                    Batal
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Play Mode & Theory Selection Deck */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-7 bg-[#131D33] border border-[#24324D] rounded-2xl p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-[#FAF6EC]">
              Pilih Mode &amp; Tingkat Kesulitan
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Sesuaikan rangkaian berkas berdasarkan tingkat penguasaan teori pragmatik.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PLAY_MODES.map(({ mode, hint }) => {
              const isSelected = playMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onSelectPlayMode(mode)}
                  className={`min-h-[48px] text-left px-4 py-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-center ${
                    isSelected
                      ? 'bg-[#D4A359]/15 border-[#D4A359] text-[#FAF6EC]'
                      : 'bg-[#162033] border-[#2A3954] text-[#CBD5E1] hover:border-[#D4A359]/50 hover:text-[#FAF6EC]'
                  }`}
                >
                  <span className="text-sm font-semibold leading-snug">{mode}</span>
                  <span className="text-xs text-[#94A3B8] mt-0.5">{hint}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#131D33] border border-[#24324D] rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-semibold text-[#FAF6EC]">
                Filter Tokoh &amp; Kerangka Teori
              </h2>
              <p className="text-sm text-[#94A3B8]">
                Fokuskan investigasi pada perspektif pakar tertentu atau latih semua tokoh.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {THEORY_FILTERS.map((theory) => {
                const isSelected = theoryFilter === theory;
                return (
                  <button
                    key={theory}
                    type="button"
                    onClick={() => onSelectTheoryFilter(theory)}
                    className={`min-h-[48px] px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#D4A359] border-[#D4A359] text-[#0B1120] font-semibold'
                        : 'bg-[#162033] border-[#2A3954] text-[#CBD5E1] hover:border-[#D4A359]/50 hover:text-[#FAF6EC]'
                    }`}
                  >
                    {theory}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-[#24324D] flex items-center justify-between gap-4">
            {matchingCasesCount > 0 ? (
              <p className="text-sm text-[#CBD5E1]">
                <span className="font-mono-tabular font-semibold text-[#D4A359]">
                  {matchingCasesCount}
                </span>{' '}
                dari {totalCasesCount} berkas kasus siap dibuka.
              </p>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 w-full">
                <p className="text-xs sm:text-sm text-[#FCA5A5]">
                  Belum ada berkas untuk kombinasi level &amp; tokoh ini.
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="min-h-[48px] px-4 py-2 rounded-lg bg-[#1A2640] border border-[#2D3E5E] text-xs font-semibold text-[#D4A359] hover:bg-[#21304F] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Reset Filter
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
