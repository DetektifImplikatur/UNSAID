import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Scale,
  XCircle,
} from 'lucide-react';
import {
  CaseAttemptRecord,
  CaseItem,
  CaseOptions,
  OptionKey,
  OptionMap,
} from '../types/pragmatics';
import { getRankForScore } from '../utils/storage';

interface InvestigationViewProps {
  cases: CaseItem[];
  currentIndex: number;
  sessionScore: number;
  streak: number;
  onRecordAttempt: (record: CaseAttemptRecord) => void;
  onNextCase: () => void;
  onExitToLobby: () => void;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

function parseSpeakerLine(raw: string, fallbackRole: string): { speaker: string; quote: string } {
  const colonIdx = raw.indexOf(':');
  if (colonIdx > 0 && colonIdx < 40) {
    const speaker = raw.slice(0, colonIdx).trim();
    const quote = raw.slice(colonIdx + 1).trim();
    return { speaker, quote };
  }
  return { speaker: fallbackRole, quote: raw };
}

function stripOptionPrefix(text: string): string {
  return text.replace(/^[A-D]\.\s*/, '').trim();
}

function prepareShuffledOptions(
  rawOptions: CaseOptions,
  correctOriginalKey: OptionKey
): { optionMap: OptionMap; correctKey: OptionKey } {
  const entries: Array<{ originalKey: OptionKey; text: string }> = Array.isArray(rawOptions)
    ? rawOptions.map((item, idx) => {
        const prefixMatch = item.match(/^([A-D])\.\s*/);
        const originalKey = (prefixMatch ? prefixMatch[1] : OPTION_KEYS[idx]) as OptionKey;
        return {
          originalKey,
          text: stripOptionPrefix(item),
        };
      })
    : OPTION_KEYS.map((key) => ({
        originalKey: key,
        text: stripOptionPrefix(rawOptions[key]),
      }));

  // Fisher-Yates shuffle so correct answer isn't predictably at A
  const shuffled = [...entries];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const optionMap = {} as OptionMap;
  let remappedCorrectKey: OptionKey = 'A';

  shuffled.forEach((entry, idx) => {
    const displayKey = OPTION_KEYS[idx];
    optionMap[displayKey] = entry.text;
    if (entry.originalKey === correctOriginalKey) {
      remappedCorrectKey = displayKey;
    }
  });

  return { optionMap, correctKey: remappedCorrectKey };
}

export default function InvestigationView({
  cases,
  currentIndex,
  sessionScore,
  streak,
  onRecordAttempt,
  onNextCase,
  onExitToLobby,
}: InvestigationViewProps) {
  const currentCase = cases[currentIndex];
  const [selectedStage1, setSelectedStage1] = useState<OptionKey | null>(null);
  const [selectedStage2, setSelectedStage2] = useState<OptionKey | null>(null);
  const [lastAttempt, setLastAttempt] = useState<CaseAttemptRecord | null>(null);

  const stage2Ref = useRef<HTMLDivElement | null>(null);
  const analysisRef = useRef<HTMLDivElement | null>(null);

  const stage1Data = useMemo(() => {
    if (!currentCase) return null;
    return prepareShuffledOptions(
      currentCase.opsi_implikatur,
      currentCase.jawaban_implikatur
    );
  }, [currentIndex, currentCase]);

  const stage2Data = useMemo(() => {
    if (!currentCase) return null;
    return prepareShuffledOptions(
      currentCase.opsi_mekanisme,
      currentCase.jawaban_mekanisme
    );
  }, [currentIndex, currentCase]);

  useEffect(() => {
    setSelectedStage1(null);
    setSelectedStage2(null);
    setLastAttempt(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentIndex, currentCase?.case_id]);

  if (!currentCase || !stage1Data || !stage2Data) {
    return (
      <div className="bg-[#131D33] border border-[#24324D] rounded-2xl p-8 text-center space-y-4">
        <p className="text-base text-[#CBD5E1]">Berkas kasus tidak ditemukan.</p>
        <button
          type="button"
          onClick={onExitToLobby}
          className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#D4A359] text-[#0B1120] font-semibold text-sm cursor-pointer"
        >
          Kembali ke Lobi
        </button>
      </div>
    );
  }

  const isCompleted = selectedStage1 !== null && selectedStage2 !== null;
  const currentRank = getRankForScore(sessionScore);
  const speakerA = parseSpeakerLine(currentCase.pembicara_a, 'Pembicara A');
  const speakerB = parseSpeakerLine(currentCase.pembicara_b, 'Pembicara B');
  const isLastCase = currentIndex === cases.length - 1;

  const handleSelectStage1 = (option: OptionKey) => {
    if (selectedStage1 !== null) return;
    setSelectedStage1(option);
    setTimeout(() => {
      stage2Ref.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
  };

  const handleSelectStage2 = (option: OptionKey) => {
    if (selectedStage1 === null || selectedStage2 !== null) return;
    setSelectedStage2(option);

    const isImplicatureCorrect = selectedStage1 === stage1Data.correctKey;
    const isMechanismCorrect = option === stage2Data.correctKey;

    const basePoints = (isImplicatureCorrect ? 50 : 0) + (isMechanismCorrect ? 50 : 0);
    const nextStreak = isImplicatureCorrect && isMechanismCorrect ? streak + 1 : 0;
    const streakBonusEarned =
      isImplicatureCorrect && isMechanismCorrect && nextStreak >= 2 ? 20 : 0;

    const record: CaseAttemptRecord = {
      caseItem: currentCase,
      selectedImplicature: selectedStage1,
      selectedMechanism: option,
      isImplicatureCorrect,
      isMechanismCorrect,
      pointsEarned: basePoints + streakBonusEarned,
      streakBonusEarned,
    };

    setLastAttempt(record);
    onRecordAttempt(record);

    setTimeout(() => {
      analysisRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  };

  return (
    <div className="space-y-6">
      {/* Investigation HUD Header */}
      <section className="bg-[#131D33] border border-[#24324D] rounded-2xl px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#CBD5E1]">
            <span className="font-mono-tabular font-semibold text-[#D4A359]">
              Berkas {currentIndex + 1} / {cases.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular text-[#FAF6EC]">{currentCase.case_id}</span>
            <span aria-hidden="true">·</span>
            <span>Level {currentCase.level}</span>
            <span aria-hidden="true">·</span>
            <span>{currentCase.domain}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8]">
            Rujukan Teori: <span className="text-[#FAF6EC] font-medium">{currentCase.teori_utama}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#24324D]">
          <div>
            <p className="text-xs text-[#94A3B8]">Skor Sesi</p>
            <p className="font-mono-tabular text-lg font-bold text-[#D4A359]">{sessionScore}</p>
          </div>
          <div>
            <p className="text-xs text-[#94A3B8]">Pangkat</p>
            <p className="text-sm font-semibold text-[#FAF6EC]">{currentRank.title}</p>
          </div>
          <div>
            <p className="text-xs text-[#94A3B8]">Streak Sempurna</p>
            <p className="font-mono-tabular text-sm font-semibold text-[#FAF6EC] inline-flex items-center gap-1.5">
              <Flame
                className={`w-4 h-4 ${streak >= 2 ? 'text-[#D4A359]' : 'text-[#64748B]'}`}
                aria-hidden="true"
              />
              <span>
                {streak}
                {streak >= 2 ? ' · Bonus +20 aktif' : ''}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Investigation Bench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: TKP & Transkrip Tuturan (Archival Cream Card) */}
        <aside className="lg:col-span-5 lg:sticky lg:top-20 bg-[#FAF6EC] text-[#1C1917] border border-[#E5DEC9] rounded-2xl p-5 sm:p-6 space-y-5 shadow-lg">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5DEC9]">
            <h2 className="font-display text-xl font-bold text-[#111827]">
              TKP &amp; Transkrip Tuturan
            </h2>
            <span className="font-mono-tabular text-xs font-medium text-[#6B5B3E]">
              {currentCase.case_id}
            </span>
          </div>

          {/* Situasi Konteks */}
          <div className="bg-[#F0E9D6] border border-[#DED5C1] rounded-xl p-4 space-y-1.5">
            <p className="text-xs font-semibold text-[#6B5B3E]">Konteks Situasi</p>
            <p className="text-sm text-[#1F2937] leading-relaxed">{currentCase.situasi}</p>
          </div>

          {/* Contrasting Dialogue Bubbles */}
          <div className="space-y-3.5">
            <div className="bg-white border border-[#DED5C1] rounded-xl p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#57534E]">
                Pembicara A · {speakerA.speaker}
              </p>
              <p className="text-sm sm:text-[15px] text-[#111827] leading-relaxed">
                {speakerA.quote}
              </p>
            </div>

            <div className="bg-[#131D33] text-[#FAF6EC] border border-[#24324D] rounded-xl p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#D4A359]">
                Pembicara B (Tuturan Target) · {speakerB.speaker}
              </p>
              <p className="text-sm sm:text-[15px] text-[#FAF6EC] leading-relaxed font-medium">
                {speakerB.quote}
              </p>
            </div>
          </div>
        </aside>

        {/* Right Column: 2-Stage Deduction & Academic Analysis */}
        <div className="lg:col-span-7 space-y-6">
          {/* Tahap 1: Dekode Implikatur */}
          <section className="bg-[#131D33] border border-[#24324D] rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#D4A359]">
                Tahap 1 dari 2 · Dekode Implikatur (50 poin)
              </span>
              {selectedStage1 && !isCompleted && (
                <span className="text-xs text-[#94A3B8]">
                  Pilihan {selectedStage1} dikunci · Lanjutkan ke Tahap 2
                </span>
              )}
              {isCompleted && lastAttempt && (
                <span
                  className={`text-xs font-semibold inline-flex items-center gap-1.5 ${
                    lastAttempt.isImplicatureCorrect ? 'text-[#34D399]' : 'text-[#FCA5A5]'
                  }`}
                >
                  {lastAttempt.isImplicatureCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Benar (+50 poin)</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Kurang Tepat (Kunci: {stage1Data.correctKey})</span>
                    </>
                  )}
                </span>
              )}
            </div>

            <h3 className="font-display text-lg sm:text-xl font-semibold text-[#FAF6EC] leading-snug">
              Apa maksud tersembunyi (implikatur) utama di balik tuturan Pembicara B?
            </h3>

            <div className="space-y-2.5">
              {OPTION_KEYS.map((key) => {
                const isSelected = selectedStage1 === key;
                const isCorrectKey = key === stage1Data.correctKey;

                let cardStyle =
                  'bg-[#162033] border-[#2A3954] text-[#E2E8F0] hover:border-[#D4A359]/60 hover:bg-[#1B2840]';
                let keyBadgeStyle = 'bg-[#0F172A] text-[#D4A359] border-[#2A3954]';

                if (!isCompleted && isSelected) {
                  cardStyle = 'bg-[#D4A359]/15 border-[#D4A359] text-[#FAF6EC]';
                  keyBadgeStyle = 'bg-[#D4A359] text-[#0B1120] border-[#D4A359]';
                } else if (isCompleted) {
                  if (isCorrectKey) {
                    cardStyle = 'bg-[#064E3B]/45 border-[#10B981] text-[#ECFDF5]';
                    keyBadgeStyle = 'bg-[#10B981] text-[#052E16] border-[#10B981]';
                  } else if (isSelected && !isCorrectKey) {
                    cardStyle = 'bg-[#7F1D1D]/40 border-[#F87171] text-[#FEF2F2]';
                    keyBadgeStyle = 'bg-[#F87171] text-[#450A0A] border-[#F87171]';
                  } else {
                    cardStyle = 'bg-[#162033]/60 border-[#24324D] text-[#94A3B8]';
                  }
                }

                return (
                  <button
                    key={key}
                    type="button"
                    disabled={selectedStage1 !== null}
                    onClick={() => handleSelectStage1(key)}
                    className={`w-full min-h-[48px] text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3.5 ${
                      selectedStage1 === null ? 'cursor-pointer active:scale-[0.995]' : 'cursor-default'
                    } ${cardStyle}`}
                  >
                    <span
                      className={`font-mono-tabular w-7 h-7 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${keyBadgeStyle}`}
                    >
                      {key}
                    </span>
                    <span className="text-sm sm:text-[15px] leading-relaxed flex-1">
                      {stage1Data.optionMap[key]}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Tahap 2: Diagnosis Mekanisme */}
          {selectedStage1 !== null && (
            <section
              ref={stage2Ref}
              className="bg-[#131D33] border border-[#24324D] rounded-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#D4A359]">
                  Tahap 2 dari 2 · Diagnosis Mekanisme (50 poin)
                </span>
                {isCompleted && lastAttempt && (
                  <span
                    className={`text-xs font-semibold inline-flex items-center gap-1.5 ${
                      lastAttempt.isMechanismCorrect ? 'text-[#34D399]' : 'text-[#FCA5A5]'
                    }`}
                  >
                    {lastAttempt.isMechanismCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Benar (+50 poin)</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Kurang Tepat (Kunci: {stage2Data.correctKey})</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#FAF6EC] leading-snug">
                Mekanisme pragmatik apa yang mendasari tuturan tersebut?
              </h3>

              <div className="space-y-2.5">
                {OPTION_KEYS.map((key) => {
                  const isSelected = selectedStage2 === key;
                  const isCorrectKey = key === stage2Data.correctKey;

                  let cardStyle =
                    'bg-[#162033] border-[#2A3954] text-[#E2E8F0] hover:border-[#D4A359]/60 hover:bg-[#1B2840]';
                  let keyBadgeStyle = 'bg-[#0F172A] text-[#D4A359] border-[#2A3954]';

                  if (isCompleted) {
                    if (isCorrectKey) {
                      cardStyle = 'bg-[#064E3B]/45 border-[#10B981] text-[#ECFDF5]';
                      keyBadgeStyle = 'bg-[#10B981] text-[#052E16] border-[#10B981]';
                    } else if (isSelected && !isCorrectKey) {
                      cardStyle = 'bg-[#7F1D1D]/40 border-[#F87171] text-[#FEF2F2]';
                      keyBadgeStyle = 'bg-[#F87171] text-[#450A0A] border-[#F87171]';
                    } else {
                      cardStyle = 'bg-[#162033]/60 border-[#24324D] text-[#94A3B8]';
                    }
                  }

                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={selectedStage2 !== null}
                      onClick={() => handleSelectStage2(key)}
                      className={`w-full min-h-[48px] text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3.5 ${
                        selectedStage2 === null ? 'cursor-pointer active:scale-[0.995]' : 'cursor-default'
                      } ${cardStyle}`}
                    >
                      <span
                        className={`font-mono-tabular w-7 h-7 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${keyBadgeStyle}`}
                      >
                        {key}
                      </span>
                      <span className="text-sm sm:text-[15px] leading-relaxed flex-1">
                        {stage2Data.optionMap[key]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Kartu Pembahasan Akademik & Komparasi Lintas Tokoh */}
          {isCompleted && lastAttempt && (
            <section
              ref={analysisRef}
              className="bg-[#FAF6EC] text-[#1C1917] border border-[#E5DEC9] rounded-2xl p-5 sm:p-6 space-y-5 shadow-lg"
            >
              {/* Dual Verdict Summary */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E5DEC9]">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#6B5B3E]">
                    Verifikasi Hasil Deduksi
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold">
                    <span
                      className={`inline-flex items-center gap-1 ${
                        lastAttempt.isImplicatureCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {lastAttempt.isImplicatureCorrect ? (
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        Tahap 1: {lastAttempt.isImplicatureCorrect ? 'Benar' : 'Kurang Tepat'}
                      </span>
                    </span>
                    <span className="text-[#9CA3AF]" aria-hidden="true">
                      ·
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 ${
                        lastAttempt.isMechanismCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {lastAttempt.isMechanismCorrect ? (
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        Tahap 2: {lastAttempt.isMechanismCorrect ? 'Benar' : 'Kurang Tepat'}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="sm:text-right">
                  <p className="font-mono-tabular text-xl font-bold text-[#92621A]">
                    +{lastAttempt.pointsEarned} poin
                  </p>
                  {lastAttempt.streakBonusEarned > 0 && (
                    <p className="text-xs font-medium text-[#15803D]">
                      Termasuk +{lastAttempt.streakBonusEarned} bonus streak
                    </p>
                  )}
                </div>
              </div>

              {/* Taxonomic Classification Summary */}
              <div className="text-xs sm:text-sm text-[#4B5563] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>
                  <strong className="text-[#111827]">Jenis:</strong> {currentCase.jenis_implikatur}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-[#111827]">Mekanisme:</strong> {currentCase.mekanisme}
                </span>
              </div>

              {/* Analisis Pragmatik Mendalam */}
              <div className="space-y-2">
                <h4 className="font-display text-lg font-bold text-[#111827]">
                  Analisis Pragmatik Mendalam
                </h4>
                <p className="text-sm sm:text-[15px] text-[#374151] leading-relaxed">
                  {currentCase.analisis_akademik}
                </p>
              </div>

              {/* Perspektif Tokoh Pembanding */}
              <div className="bg-[#F0E9D6] border border-[#D7CCB4] rounded-xl p-4 sm:p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#7A5114]">
                  <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Perspektif Tokoh Pembanding</span>
                </div>
                <p className="text-sm text-[#1F2937] leading-relaxed">
                  {currentCase.perbandingan_tokoh}
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={onNextCase}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#131D33] text-[#FAF6EC] font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:bg-[#1E2B45] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {isLastCase ? 'Lihat Laporan Audit Akhir' : 'Lanjut ke Berkas Berikutnya'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
