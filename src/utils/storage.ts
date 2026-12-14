import { CareerStats, DetectiveRankInfo } from '../types/pragmatics';

const STORAGE_KEY = 'detektif_implikatur_career_v1';

export const RANK_TIERS: DetectiveRankInfo[] = [
  {
    title: 'Magang Linguistik',
    minScore: 0,
    nextMinScore: 200,
    nextTitle: 'Asisten Peneliti',
    description: 'Mengenal dasar Prinsip Kerja Sama dan mulai membedakan makna harfiah dengan maksud tersirat.',
  },
  {
    title: 'Asisten Peneliti',
    minScore: 200,
    nextMinScore: 450,
    nextTitle: 'Detektif Pragmatik',
    description: 'Mampu mengidentifikasi mekanisme flouting maksim dan strategi ketidaklangsungan santun.',
  },
  {
    title: 'Detektif Pragmatik',
    minScore: 450,
    nextMinScore: 700,
    nextTitle: 'Profesor Wacana',
    description: 'Terampil memetakan inferensi ostensif, skala leksikal, dan perbandingan lintas kerangka teori.',
  },
  {
    title: 'Profesor Wacana',
    minScore: 700,
    nextMinScore: null,
    nextTitle: null,
    description: 'Otoritas tertinggi analisis pragmatik: menguasai nuansa Gricean, Neo-Gricean, Leech, hingga Relevance Theory.',
  },
];

export function getRankForScore(score: number): DetectiveRankInfo {
  for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
    if (score >= RANK_TIERS[i].minScore) {
      return RANK_TIERS[i];
    }
  }
  return RANK_TIERS[0];
}

export function loadCareerStats(): CareerStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        highScore: 0,
        totalCareerScore: 0,
        sessionsCompleted: 0,
        casesAnalyzed: 0,
        perfectCases: 0,
      };
    }
    const parsed = JSON.parse(raw) as Partial<CareerStats>;
    return {
      highScore: typeof parsed.highScore === 'number' ? parsed.highScore : 0,
      totalCareerScore: typeof parsed.totalCareerScore === 'number' ? parsed.totalCareerScore : 0,
      sessionsCompleted: typeof parsed.sessionsCompleted === 'number' ? parsed.sessionsCompleted : 0,
      casesAnalyzed: typeof parsed.casesAnalyzed === 'number' ? parsed.casesAnalyzed : 0,
      perfectCases: typeof parsed.perfectCases === 'number' ? parsed.perfectCases : 0,
    };
  } catch {
    return {
      highScore: 0,
      totalCareerScore: 0,
      sessionsCompleted: 0,
      casesAnalyzed: 0,
      perfectCases: 0,
    };
  }
}

export function saveSessionToCareer(
  sessionScore: number,
  casesAnalyzedInSession: number,
  perfectCasesInSession: number
): CareerStats {
  const prev = loadCareerStats();
  const next: CareerStats = {
    highScore: Math.max(prev.highScore, sessionScore),
    totalCareerScore: prev.totalCareerScore + sessionScore,
    sessionsCompleted: prev.sessionsCompleted + 1,
    casesAnalyzed: prev.casesAnalyzed + casesAnalyzedInSession,
    perfectCases: prev.perfectCases + perfectCasesInSession,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
  return next;
}

export function resetCareerStats(): CareerStats {
  const empty: CareerStats = {
    highScore: 0,
    totalCareerScore: 0,
    sessionsCompleted: 0,
    casesAnalyzed: 0,
    perfectCases: 0,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(empty));
  } catch {
    // Ignore storage quota errors
  }
  return empty;
}
