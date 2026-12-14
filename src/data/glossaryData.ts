export interface GlossaryEntry {
  id: string;
  category:
    | 'Maksim Grice'
    | 'Pelanggaran Maksim'
    | 'Jenis Implikatur'
    | 'Relevance Theory'
    | 'Prinsip Kesantunan'
    | 'Neo-Gricean';
  title: string;
  scholar: string;
  summary: string;
  example: string;
}

export interface AcademicReference {
  id: string;
  authorYear: string;
  title: string;
  publication: string;
  focus: string;
}

export const GLOSSARY_DATA: GlossaryEntry[] = [
  {
    id: 'grice-quantity',
    category: 'Maksim Grice',
    title: 'Maksim Kuantitas (Maxim of Quantity)',
    scholar: 'H.P. Grice (1975)',
    summary:
      'Memberikan kontribusi informasi seinformatif mungkin sesuai kebutuhan percakapan saat itu—tidak kurang dan tidak berlebihan.',
    example:
      'Menjawab "Sebagian sudah lulus" ketika tahu semuanya lulus memicu implikatur menyesatkan jika tidak jujur, atau menandakan tidak semua lulus.',
  },
  {
    id: 'grice-quality',
    category: 'Maksim Grice',
    title: 'Maksim Kualitas (Maxim of Quality)',
    scholar: 'H.P. Grice (1975)',
    summary:
      'Mengupayakan kontribusi tuturan yang benar: jangan mengatakan hal yang Anda yakini salah, dan jangan mengatakan hal tanpa bukti memadai.',
    example:
      'Pernyataan hiperbola atau ironi ("Tengah malam waktu ideal untuk tata letak") sengaja menabrak maksim ini untuk menyindir.',
  },
  {
    id: 'grice-relation',
    category: 'Maksim Grice',
    title: 'Maksim Relevansi (Maxim of Relation)',
    scholar: 'H.P. Grice (1975)',
    summary:
      'Menjaga agar kontribusi tuturan relevan dan bertautan dengan topik atau tujuan percakapan yang sedang berlangsung.',
    example:
      'Mengalihkan pertanyaan tentang kualitas esai dengan topik kedai kopi baru agar mitra tutur menangkap keengganan memberi kritik.',
  },
  {
    id: 'grice-manner',
    category: 'Maksim Grice',
    title: 'Maksim Cara (Maxim of Manner)',
    scholar: 'H.P. Grice (1975)',
    summary:
      'Menghindari ketidakjelasan (obscurity) dan ambiguitas, serta berbicara secara ringkas (brief) dan runtut (orderly).',
    example:
      'Menyebut "menghasilkan rangkaian bunyi menyerupai nada" alih-alih "bernyanyi" menyiratkan kualitas vokal yang buruk.',
  },
  {
    id: 'non-flouting',
    category: 'Pelanggaran Maksim',
    title: 'Flouting (Mengapungkan Maksim)',
    scholar: 'H.P. Grice (1975)',
    summary:
      'Melanggar maksim secara mencolok dan disengaja agar mitra tutur menangkap adanya maksud terselubung (implikatur percakapan).',
    example:
      'Ironi, metafora, tautologi ("bisnis ya bisnis"), atau pengalihan topik yang disadari kedua belah pihak.',
  },
  {
    id: 'non-violating',
    category: 'Pelanggaran Maksim',
    title: 'Violating (Melanggar Diam-diam)',
    scholar: 'H.P. Grice (1975)',
    summary:
      'Melanggar maksim secara tersembunyi dengan tujuan mengecoh atau menyesatkan mitra tutur agar ia tidak menyadari adanya pelanggaran.',
    example:
      'Memberikan kesaksian palsu atau menyembunyikan informasi penting agar lawan bicara percaya pada informasi keliru.',
  },
  {
    id: 'non-opting-out',
    category: 'Pelanggaran Maksim',
    title: 'Opting Out (Menolak Terikat)',
    scholar: 'H.P. Grice (1975)',
    summary:
      'Menyatakan secara eksplisit bahwa penutur tidak bersedia bekerja sama dalam kerangka maksim karena alasan hukum, etika, atau privasi.',
    example:
      '"Sebagai saksi yang terikat kerahasiaan profesi, saya memilih tidak menjawab pertanyaan tersebut."',
  },
  {
    id: 'non-infringing',
    category: 'Pelanggaran Maksim',
    title: 'Infringing (Gagal Tanpa Sengaja)',
    scholar: 'Jenny Thomas (1995) / Gricean',
    summary:
      'Ketidakpatuhan terhadap maksim yang terjadi tanpa niat menipu maupun memicu implikatur, melainkan akibat keterbatasan kognitif, panik, atau penguasaan bahasa.',
    example:
      'Penutur asing yang menjawab melenceng karena salah menangkap kosakata pertanyaan.',
  },
  {
    id: 'imp-scalar',
    category: 'Jenis Implikatur',
    title: 'Implikatur Skalar & Umum (GCI)',
    scholar: 'Grice (1975) / Horn (1984)',
    summary:
      'Generalized Conversational Implicature muncul secara konsisten tanpa konteks khusus, misalnya lewat skala leksikal <semua, sebagian>, <selalu, sering>, <panas, hangat>.',
    example:
      '"Airnya hangat" secara baku mengimplikasikan air tersebut tidak mendidih/panas.',
  },
  {
    id: 'imp-conventional',
    category: 'Jenis Implikatur',
    title: 'Implikatur Konvensional',
    scholar: 'H.P. Grice (1975)',
    summary:
      'Makna tersirat yang melekat langsung pada konjungsi atau ungkapan leksikal tertentu (seperti "tetapi", "bahkan", "padahal") dan tidak bisa dibatalkan oleh konteks.',
    example:
      '"Ia mahasiswa tingkat awal, tetapi sudah menerbitkan artikel jurnal" mengimplikasikan kontras ekspektasi.',
  },
  {
    id: 'rt-core',
    category: 'Relevance Theory',
    title: 'Cognitive Effect vs Processing Effort',
    scholar: 'Dan Sperber & Deirdre Wilson (1995)',
    summary:
      'Suatu tuturan semakin relevan apabila menghasilkan efek kognitif (perubahan pemahaman/keyakinan) yang besar dengan usaha pemrosesan mental (processing effort) sekecil mungkin.',
    example:
      'Mendengar "Payungku dipinjam teman" saat hujan deras langsung memicu kesimpulan kontekstual tanpa memproses empat maksim terpisah.',
  },
  {
    id: 'rt-explicature',
    category: 'Relevance Theory',
    title: 'Explicature vs Implicated Conclusion',
    scholar: 'Dan Sperber & Deirdre Wilson (1995)',
    summary:
      'Explicature adalah pengembangan proposisi eksplisit lewat disambiguasi dan pengayaan pragmatik; Implicature terdiri dari Implicated Premise (asumsi latar) dan Implicated Conclusion.',
    example:
      'Dari "Kajian penyesuaian tarif rampung", pendengar memperkaya eksplikaturnya menjadi "tarif akan naik".',
  },
  {
    id: 'leech-politeness',
    category: 'Prinsip Kesantunan',
    title: 'Prinsip Kesantunan (6 Maksim Leech)',
    scholar: 'Geoffrey Leech (1983)',
    summary:
      'Menjelaskan mengapa penutur rela mengorbankan efisiensi Gricean melalui 6 maksim: Kebijaksanaan (Tact), Kedermawanan (Generosity), Pujian (Approbation), Kerendahan Hati (Modesty), Kesepakatan (Agreement), dan Simpati.',
    example:
      'Menolak berkas tidak lengkap dengan kalimat bersyarat positif demi menjaga muka dan martabat pemohon.',
  },
  {
    id: 'neo-horn-levinson',
    category: 'Neo-Gricean',
    title: 'Heuristik Horn & Levinson (Q, I, M)',
    scholar: 'Laurence Horn (1984) & Stephen Levinson (2000)',
    summary:
      'Menyederhanakan maksim Grice menjadi prinsip ekonomis: Q-Heuristic ("apa yang tak terucap, tak terjadi"), I-Heuristic (ekspresi ringkas -> situasi lazim/stereotip), dan M-Heuristic (ekspresi bermarkah/rumit -> situasi abnormal).',
    example:
      'Mengatakan "tampak tidak gagal total" (M-Heuristic) menyiratkan performa yang bermasalah dibanding "berjalan lancar" (I-Heuristic).',
  },
];

export const ACADEMIC_REFERENCES: AcademicReference[] = [
  {
    id: 'ref-grice',
    authorYear: 'Grice, H. P. (1975)',
    title: 'Logic and Conversation',
    publication: 'Dalam P. Cole & J. L. Morgan (Eds.), Syntax and Semantics Vol. 3: Speech Acts (hlm. 41–58). New York: Academic Press.',
    focus: 'Prinsip Kerja Sama, empat maksim percakapan, kategori pelanggaran (flouting, violating, opting out), serta implikatur percakapan dan konvensional.',
  },
  {
    id: 'ref-leech',
    authorYear: 'Leech, G. N. (1983)',
    title: 'Principles of Pragmatics',
    publication: 'London & New York: Longman.',
    focus: 'Politeness Principle (enam maksim kesantunan) dan peran retorika interpersonal dalam menjelaskan tuturan tidak langsung.',
  },
  {
    id: 'ref-sw',
    authorYear: 'Sperber, D., & Wilson, D. (1995)',
    title: 'Relevance: Communication and Cognition (2nd ed.)',
    publication: 'Oxford: Blackwell.',
    focus: 'Komunikasi ostensif-inferensial, keseimbangan cognitive effect dan processing effort, explicature, serta analisis echoic irony.',
  },
  {
    id: 'ref-levinson',
    authorYear: 'Levinson, S. C. (2000)',
    title: 'Presumptive Meanings: The Theory of Generalized Conversational Implicature',
    publication: 'Cambridge, MA: MIT Press.',
    focus: 'Tiga heuristik Neo-Gricean (Q-Heuristic, I-Heuristic, M-Heuristic) untuk memodelkan implikatur percakapan umum dan kebermarkahan.',
  },
];
