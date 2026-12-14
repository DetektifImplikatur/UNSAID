import { useMemo, useState } from 'react';
import {
  Award,
  BookMarked,
  Check,
  CheckCircle2,
  Copy,
  Home,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { matchesTheoryFilter } from '../data/casesData';
import { ACADEMIC_REFERENCES } from '../data/glossaryData';
import {
  CaseAttemptRecord,
  PlayMode,
  TheoryFilter,
  TheoryGroup,
} from '../types/pragmatics';
import { getRankForScore } from '../utils/storage';

interface AuditReportViewProps {
  attempts: CaseAttemptRecord[];
  sessionScore: number;
  bestStreak: number;
  isNewHighScore: boolean;
  playMode: PlayMode;
  theoryFilter: TheoryFilter;
  onReplay: () => void;
  onBackToLobby: () => void;
}

const THEORY_GROUPS: TheoryGroup[] = [
  'Grice',
  'Sperber & Wilson',
  'Leech',
  'Neo-Gricean',
];

export default function AuditReportView({
  attempts,
  sessionScore,
  bestStreak,
  isNewHighScore,
  playMode,
  theoryFilter,
  onReplay,
  onBackToLobby,
}: AuditReportViewProps) {
  const [copied, setCopied] = useState(false);

  const totalCases = attempts.length;
  const stage1CorrectCount = attempts.filter((a) => a.isImplicatureCorrect).length;
  const stage2CorrectCount = attempts.filter((a) => a.isMechanismCorrect).length;
  const perfectCount = attempts.filter(
    (a) => a.isImplicatureCorrect && a.isMechanismCorrect
  ).length;

  const stage1Accuracy = totalCases > 0 ? Math.round((stage1CorrectCount / totalCases) * 100) : 0;
  const stage2Accuracy = totalCases > 0 ? Math.round((stage2CorrectCount / totalCases) * 100) : 0;
  const rankAchieved = getRankForScore(sessionScore);

  const theoryBreakdown = useMemo(() => {
    return THEORY_GROUPS.map((group) => {
      const groupAttempts = attempts.filter((a) =>
        matchesTheoryFilter(a.caseItem, group)
      );
      const count = groupAttempts.length;
      const totalSubStages = count * 2;
      const correctSubStages = groupAttempts.reduce(
        (sum, a) =>
          sum + (a.isImplicatureCorrect ? 1 : 0) + (a.isMechanismCorrect ? 1 : 0),
        0
      );
      const accuracy =
        totalSubStages > 0 ? Math.round((correctSubStages / totalSubStages) * 100) : null;
      return {
        group,
        count,
        correctSubStages,
        totalSubStages,
        accuracy,
      };
    });
  }, [attempts]);

  const handleCopySummary = async () => {
    const breakdownLines = theoryBreakdown
      .filter((t) => t.count > 0)
      .map(
        (t) =>
          `- ${t.group}: ${t.correctSubStages}/${t.totalSubStages} tahapan tepat (${t.accuracy}%)`
      )
      .join('\n');

    const caseLines = attempts
      .map(
        (a) =>
          `  • ${a.caseItem.case_id} (${a.caseItem.teori_utama}): Tahap 1 [${
            a.isImplicatureCorrect ? 'Benar' : 'Kurang Tepat'
          }], Tahap 2 [${a.isMechanismCorrect ? 'Benar' : 'Kurang Tepat'}] -> +${
            a.pointsEarned
          } poin`
      )
      .join('\n');

    const reportText = [
      '=== LAPORAN AUDIT KOMPETENSI: DETEKTIF IMPLIKATUR ===',
      `Mode Bermain: ${playMode} | Filter Teori: ${theoryFilter}`,
      `Skor Akhir Sesi: ${sessionScore} poin`,
      `Pangkat Dicapai: ${rankAchieved.title}`,
      `Kasus Sempurna: ${perfectCount}/${totalCases} | Streak Terbaik: ${bestStreak}`,
      `Akurasi Tahap 1 (Dekode Implikatur): ${stage1Accuracy}% (${stage1CorrectCount}/${totalCases})`,
      `Akurasi Tahap 2 (Diagnosis Mekanisme): ${stage2Accuracy}% (${stage2CorrectCount}/${totalCases})`,
      '',
      'Performa per Kerangka Teori:',
      breakdownLines || '- Tidak ada data teori',
      '',
      'Rincian Berkas:',
      caseLines,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback copy via temporary textarea if clipboard permission is restricted
      const textarea = document.createElement('textarea');
      textarea.value = reportText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Final Score & Rank Banner */}
      <section className="bg-[#FAF6EC] text-[#1C1917] border border-[#E5DEC9] rounded-2xl p-6 sm:p-8 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6B5B3E]">
              <Award className="w-4 h-4 text-[#A17228]" aria-hidden="true" />
              <span>Audit Kompetensi Sesi Selesai</span>
              {isNewHighScore && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#15803D]">Rekor Skor Tertinggi Baru</span>
                </>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] text-balance">
              Pangkat Sesi: {rankAchieved.title}
            </h1>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              {rankAchieved.description}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-5 pt-4 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-[#E5DEC9] shrink-0">
            <div>
              <p className="text-xs text-[#6B5B3E]">Skor Akhir</p>
              <p className="font-mono-tabular text-3xl font-bold text-[#111827] mt-1">
                {sessionScore}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B5B3E]">Sempurna</p>
              <p className="font-mono-tabular text-3xl font-bold text-[#111827] mt-1">
                {perfectCount}/{totalCases}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6B5B3E]">Streak Terbaik</p>
              <p className="font-mono-tabular text-3xl font-bold text-[#111827] mt-1">
                {bestStreak}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-5 border-t border-[#E5DEC9] flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={onReplay}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-[#131D33] text-[#FAF6EC] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#1E2B45] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Main Ulang</span>
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-[#D4A359] text-[#0B1120] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#E1B56E] transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Ringkasan Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Salin Ringkasan Hasil</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onBackToLobby}
            className="min-h-[48px] px-5 py-3 rounded-xl bg-transparent border border-[#C7BDA4] text-[#1C1917] font-medium text-sm inline-flex items-center justify-center gap-2 hover:bg-[#EFE8D5] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Lobi</span>
          </button>
        </div>
      </section>

      {/* Stage 1 vs Stage 2 Accuracy + Theory Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <section className="lg:col-span-5 bg-[#131D33] border border-[#24324D] rounded-2xl p-6 space-y-5">
          <h2 className="font-display text-xl font-semibold text-[#FAF6EC]">
            Akurasi Tahap 1 vs Tahap 2
          </h2>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium text-[#E2E8F0]">
                  Tahap 1 · Dekode Implikatur
                </span>
                <span className="font-mono-tabular font-bold text-[#D4A359]">
                  {stage1Accuracy}% ({stage1CorrectCount}/{totalCases})
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#0B1120] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#D4A359] transition-all duration-300"
                  style={{ width: `${stage1Accuracy}%` }}
                />
              </div>
              <p className="text-xs text-[#94A3B8]">
                Kemampuan menangkap maksud tersirat di balik tuturan literal.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium text-[#E2E8F0]">
                  Tahap 2 · Diagnosis Mekanisme
                </span>
                <span className="font-mono-tabular font-bold text-[#34D399]">
                  {stage2Accuracy}% ({stage2CorrectCount}/{totalCases})
                </span>
              </div>
              <div className="w-full h-2.5 bg-[#0B1120] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#10B981] transition-all duration-300"
                  style={{ width: `${stage2Accuracy}%` }}
                />
              </div>
              <p className="text-xs text-[#94A3B8]">
                Ketepatan memetakan fenomena ke maksim, prinsip kesantunan, atau heuristik.
              </p>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 bg-[#131D33] border border-[#24324D] rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#FAF6EC]">
            Performa per Kerangka Teori &amp; Tokoh
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {theoryBreakdown.map((item) => (
              <div
                key={item.group}
                className="bg-[#162033] border border-[#2A3954] rounded-xl p-4 space-y-2"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#FAF6EC]">{item.group}</h3>
                  {item.accuracy !== null ? (
                    <span className="font-mono-tabular text-sm font-bold text-[#D4A359]">
                      {item.accuracy}%
                    </span>
                  ) : (
                    <span className="text-xs text-[#64748B]">Tidak diuji</span>
                  )}
                </div>
                {item.count > 0 ? (
                  <p className="font-mono-tabular text-xs text-[#CBD5E1]">
                    {item.correctSubStages} dari {item.totalSubStages} tahapan benar ({item.count} berkas)
                  </p>
                ) : (
                  <p className="text-xs text-[#64748B]">
                    Tidak termasuk dalam filter sesi ini.
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Case-by-case Audit Log */}
      <section className="bg-[#131D33] border border-[#24324D] rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-xl font-semibold text-[#FAF6EC]">
          Rincian Berkas yang Telah Dianalisis
        </h2>

        <div className="divide-y divide-[#24324D]">
          {attempts.map((attempt) => (
            <div
              key={attempt.caseItem.case_id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#94A3B8]">
                  <span className="font-mono-tabular font-semibold text-[#D4A359]">
                    {attempt.caseItem.case_id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Level {attempt.caseItem.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{attempt.caseItem.teori_utama}</span>
                </div>
                <p className="text-sm font-medium text-[#FAF6EC]">
                  {attempt.caseItem.mekanisme}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium shrink-0">
                <span
                  className={`inline-flex items-center gap-1 ${
                    attempt.isImplicatureCorrect ? 'text-[#34D399]' : 'text-[#FCA5A5]'
                  }`}
                >
                  {attempt.isImplicatureCorrect ? (
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>Tahap 1</span>
                </span>

                <span
                  className={`inline-flex items-center gap-1 ${
                    attempt.isMechanismCorrect ? 'text-[#34D399]' : 'text-[#FCA5A5]'
                  }`}
                >
                  {attempt.isMechanismCorrect ? (
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>Tahap 2</span>
                </span>

                <span className="font-mono-tabular text-sm font-bold text-[#D4A359] min-w-[68px] text-right">
                  +{attempt.pointsEarned} poin
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Bibliography */}
      <section className="bg-[#FAF6EC] text-[#1C1917] border border-[#E5DEC9] rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-[#A17228]" aria-hidden="true" />
          <h2 className="font-display text-xl font-bold text-[#111827]">
            Daftar Rujukan Pustaka Akademik
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACADEMIC_REFERENCES.map((ref) => (
            <article
              key={ref.id}
              className="bg-[#F0E9D6] border border-[#DED5C1] rounded-xl p-4 space-y-1.5"
            >
              <p className="text-sm font-bold text-[#111827]">
                {ref.authorYear}. <span className="italic font-semibold">{ref.title}</span>.
              </p>
              <p className="text-xs text-[#4B5563] leading-relaxed">{ref.publication}</p>
              <p className="text-xs text-[#374151] pt-1 leading-relaxed">
                <strong className="text-[#111827]">Fokus:</strong> {ref.focus}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
