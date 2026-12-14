export type CaseLevel = 'Pemula' | 'Menengah' | 'Lanjutan';

export type TheoryGroup = 'Grice' | 'Sperber & Wilson' | 'Leech' | 'Neo-Gricean';

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type OptionMap = Record<OptionKey, string>;

export type CaseOptions = string[] | OptionMap;

export interface CaseItem {
  case_id: string;
  level: CaseLevel;
  domain: string;
  teori_utama: string;
  mekanisme: string;
  jenis_implikatur: string;
  situasi: string;
  pembicara_a: string;
  pembicara_b: string;
  opsi_implikatur: CaseOptions;
  jawaban_implikatur: OptionKey;
  opsi_mekanisme: CaseOptions;
  jawaban_mekanisme: OptionKey;
  analisis_akademik: string;
  perbandingan_tokoh: string;
}

export type PlayMode =
  | 'Semua Berkas (Berjenjang)'
  | 'Level Pemula'
  | 'Level Menengah'
  | 'Level Lanjutan';

export type TheoryFilter = 'Semua Teori' | TheoryGroup;

export type DetectiveRankTitle =
  | 'Magang Linguistik'
  | 'Asisten Peneliti'
  | 'Detektif Pragmatik'
  | 'Profesor Wacana';

export interface DetectiveRankInfo {
  title: DetectiveRankTitle;
  minScore: number;
  nextMinScore: number | null;
  nextTitle: DetectiveRankTitle | null;
  description: string;
}

export interface CaseAttemptRecord {
  caseItem: CaseItem;
  selectedImplicature: OptionKey;
  selectedMechanism: OptionKey;
  isImplicatureCorrect: boolean;
  isMechanismCorrect: boolean;
  pointsEarned: number;
  streakBonusEarned: number;
}

export interface CareerStats {
  highScore: number;
  totalCareerScore: number;
  sessionsCompleted: number;
  casesAnalyzed: number;
  perfectCases: number;
}
