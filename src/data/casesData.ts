import { CaseItem, CaseLevel, TheoryGroup } from '../types/pragmatics';

/**
 * CASES_DATA: Sumber kebenaran tunggal (Single Source of Truth) sisi klien.
 * Berisi 20 kasus lengkap dari korpus pragmatik (Grice, Sperber & Wilson, Leech, Neo-Gricean).
 */
export const CASES_DATA: CaseItem[] = [
  {
    case_id: 'CASE-01',
    level: 'Pemula',
    domain: 'Kehidupan Kampus',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Flouting Maksim Relevansi (Relation)',
    jenis_implikatur: 'Implikatur Percakapan Khusus (Particularized)',
    situasi:
      'Di kantin kampus menjelang jam kuliah Pragmatik. Raka bertanya kepada Dimas yang sedang menatap layar ponsel dengan wajah tegang.',
    pembicara_a: "Raka: 'Dim, tugas analisis wacana kamu sudah selesai diketik semua?'",
    pembicara_b: "Dimas: 'Eh, warung kopi seberang gerbang masih buka jam segini, kan?'",
    opsi_implikatur: [
      'A. Tugas Dimas belum selesai dan ia ingin mengalihkan pembicaraan sekaligus mencari tempat untuk segera mengerjakannya.',
      'B. Dimas sudah menyelesaikan seluruh tugasnya dan ingin mentraktir Raka minum kopi.',
      'C. Dimas tidak mendengar pertanyaan Raka karena sedang fokus membaca berita tentang warung kopi.',
      'D. Dimas menyarankan Raka agar tidak masuk kelas dan nongkrong saja.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Flouting Maksim Relevansi (Relation)',
      'B. Flouting Maksim Kualitas (Quality)',
      'C. Violating Maksim Kuantitas (Quantity)',
      'D. Flouting Maksim Cara (Manner)',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Secara harfiah, jawaban Dimas tentang jam buka warung kopi tidak nyambung dengan pertanyaan mengenai status tugas. Dimas sengaja melanggar (flouting) Maksim Relevansi untuk mengimplikasikan bahwa tugasnya belum beres, ia enggan membahasnya secara langsung, dan butuh suasana kafe untuk mengebut pengerjaan.",
    perbandingan_tokoh:
      "Dalam Relevance Theory (Sperber & Wilson), Raka harus mengeluarkan processing effort ekstra untuk menghubungkan 'warung kopi' dengan 'tugas belum selesai', tetapi menghasilkan contextual effect berupa pemahaman bahwa Dimas sedang panik mengejar tenggat.",
  },
  {
    case_id: 'CASE-02',
    level: 'Pemula',
    domain: 'Dunia Kerja',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Flouting Maksim Kuantitas (Quantity)',
    jenis_implikatur: 'Implikatur Percakapan Khusus (Particularized)',
    situasi:
      'Seorang dosen diminta menuliskan surat rekomendasi akademik untuk mantan mahasiswanya yang melamar posisi asisten peneliti senior.',
    pembicara_a:
      "Panitia Seleksi (via telepon): 'Bagaimana kompetensi metodologi dan ketelitian riset Saudara Andi menurut Bapak?'",
    pembicara_b:
      "Dosen: 'Andi selalu hadir tepat waktu di kelas dan tulisan tangannya sangat rapi.'",
    opsi_implikatur: [
      'A. Dosen menilai Andi tidak kompeten dalam metodologi dan riset, tetapi enggan menjelekkannya secara eksplisit.',
      'B. Dosen sangat merekomendasikan Andi karena kedisiplinan dan kerapian adalah syarat utama peneliti.',
      'C. Dosen lupa siapa Andi sehingga hanya menyebutkan hal yang ia ingat.',
      'D. Andi adalah mahasiswa terbaik di angkatannya dalam bidang penulisan laporan.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Flouting Maksim Kuantitas (Quantity)',
      'B. Flouting Maksim Cara (Manner)',
      'C. Infringing Maksim Kualitas (Quality)',
      'D. Flouting Maksim Relevansi (Relation)',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      'Ini adalah contoh klasik Grice (surat rekomendasi). Dosen memberikan informasi yang jauh lebih sedikit daripada yang dibutuhkan panitia seleksi (tidak menyinggung kemampuan riset sama sekali). Pelanggaran Maksim Kuantitas secara terang-terangan ini mengimplikasikan bahwa kandidat tidak memiliki keunggulan akademik yang layak direkomendasikan.',
    perbandingan_tokoh:
      'Menurut Prinsip Kesantunan Leech (Tact & Approbation Maxim), dosen meminimalkan celaan langsung kepada Andi demi menjaga muka, sehingga memilih strategi penyampaian implisit.',
  },
  {
    case_id: 'CASE-03',
    level: 'Pemula',
    domain: 'Keluarga & Rumah Tangga',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Flouting Maksim Kualitas (Quality) - Ironi',
    jenis_implikatur: 'Implikatur Percakapan Khusus (Particularized)',
    situasi:
      'Nadia baru saja menumpahkan segelas jus mangga kental tepat di atas berkas skripsi yang baru dicetak adiknya, Fajar.',
    pembicara_a: "Nadia: 'Aduh, maaf banget Jar, nggak sengaja kesenggol!'",
    pembicara_b:
      "Fajar: 'Wah, hebat banget Kak! Memang kertas putih polos tuh membosankan, lebih estetik kalau dikasih motif oranye.'",
    opsi_implikatur: [
      'A. Fajar merasa kesal dan kecewa karena skripsinya kotor dan harus dicetak ulang.',
      'B. Fajar benar-benar menyukai noda jus mangga tersebut sebagai hiasan sampul.',
      'C. Fajar menganggap Nadia sangat berbakat dalam bidang desain grafis.',
      'D. Fajar tidak peduli karena file skripsinya sudah hilang.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Flouting Maksim Kualitas (Quality) melalui ironi',
      'B. Flouting Maksim Kuantitas (Quantity)',
      'C. Opting Out Maksim Relevansi (Relation)',
      'D. Violating Maksim Cara (Manner)',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      'Fajar mengucapkan sesuatu yang secara faktual salah dan bertentangan dengan keyakinannya (menganggap noda jus sebagai hal estetik yang hebat). Dengan melanggar Maksim Kualitas secara mencolok (ironi), Fajar mengimplikasikan rasa kesal dan sindiran atas kecerobohan kakaknya.',
    perbandingan_tokoh:
      "Dalam Leech (1983), tuturan ini menerapkan Irony Principle (IP): tampak sopan di permukaan ('hebat banget'), tetapi memaksa mitra tutur menyimpulkan makna sebaliknya yang bernada kritik.",
  },
  {
    case_id: 'CASE-04',
    level: 'Pemula',
    domain: 'Pertemanan',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Flouting Maksim Cara (Manner) - Ketidakjelasan/Ejaan',
    jenis_implikatur: 'Implikatur Percakapan Khusus (Particularized)',
    situasi:
      'Ibu dan Ayah sedang mengobrol di ruang tamu sementara anak mereka yang berusia 6 tahun, Bima, duduk bermain di karpet dekat mereka.',
    pembicara_a: "Ayah: 'Pulang kerja nanti kita mampir beli hadiah ulang tahun buat Bima?'",
    pembicara_b:
      "Ibu: 'Jangan dulu, nanti saja kita ke T-O-K-O M-A-I-N-A-N waktu dia sudah tidur.'",
    opsi_implikatur: [
      'A. Ibu ingin merahasiakan rencana pembelian hadiah mainan agar Bima tidak mendengar dan merengek minta ikut.',
      'B. Ibu sedang melatih kemampuan mengeja huruf abjad kepada Ayah.',
      "C. Ibu lupa cara melafalkan kata 'toko mainan' dengan lancar.",
      'D. Ibu menolak membelikan hadiah ulang tahun untuk Bima tahun ini.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Flouting Maksim Cara (Manner) dengan mengeja kata',
      'B. Flouting Maksim Kualitas (Quality)',
      'C. Violating Maksim Relevansi (Relation)',
      'D. Flouting Maksim Kuantitas (Quantity)',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      'Ibu sengaja tidak berbicara secara ringkas dan lugas (melanggar sub-maksim perspicuity/ketidakjelasan pada Maksim Cara) dengan mengeja kata huruf demi huruf. Tujuannya adalah membangun saluran komunikasi eksklusif dengan Ayah agar Bima tidak memahami isi pesan.',
    perbandingan_tokoh:
      'Sperber & Wilson melihat pengejaan ini sebagai upaya menaikkan processing effort secara selektif: mudah diproses oleh orang dewasa (Ayah), tetapi melampaui kapasitas pemrosesan anak kecil (Bima).',
  },
  {
    case_id: 'CASE-05',
    level: 'Pemula',
    domain: 'Transaksi & Belanja',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Implikatur Skalar (Generalized Conversational Implicature - Kuantitas)',
    jenis_implikatur: 'Implikatur Percakapan Umum (Generalized)',
    situasi:
      'Di ruang panitia seminar, ketua pelaksana mengecek logistik konsumsi bersama koordinator konsumsi.',
    pembicara_a:
      "Ketua Pelaksana: 'Semua peserta seminar sudah dapat kotak makan siang?'",
    pembicara_b:
      "Koordinator Konsumsi: 'Sebagian peserta sudah mengambil kotak makan siangnya.'",
    opsi_implikatur: [
      'A. Belum semua peserta mendapatkan kotak makan siang; masih ada peserta yang belum kebagian.',
      'B. Seluruh peserta sudah makan siang dan acara siap ditutup.',
      'C. Kotak makan siang habis total dan tidak ada cadangan lagi.',
      'D. Hanya panitia yang diperbolehkan mengambil konsumsi.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      "A. Implikatur Skalar pada Maksim Kuantitas ('sebagian' -> 'tidak semua')",
      'B. Flouting Maksim Kualitas (Quality) berupa metafora',
      'C. Flouting Maksim Relevansi (Relation)',
      'D. Opting Out Maksim Cara (Manner)',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Kata 'sebagian' berada di bawah 'semua' pada skala kuantitas Horn (<semua, sebagian>). Berdasarkan Maksim Kuantitas, jika 'semua' benar, penutur wajib mengatakannya. Karena penutur memilih 'sebagian', muncul implikatur umum bahwa 'tidak semua' peserta sudah mendapat makanan.",
    perbandingan_tokoh:
      "Levinson (2000) mengklasifikasikan fenomena ini sebagai Q-heuristic ('apa yang tidak dikatakan tidak terjadi'), yang bekerja secara default tanpa memerlukan konteks khusus.",
  },
  {
    case_id: 'CASE-06',
    level: 'Menengah',
    domain: 'Dunia Kerja',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Flouting Maksim Kualitas (Quality) - Metafora',
    jenis_implikatur: 'Implikatur Percakapan Khusus (Particularized)',
    situasi:
      'Dua rekan kerja baru saja keluar dari ruang rapat evaluasi proyek bersama manajer mereka, Pak Hendra.',
    pembicara_a:
      "Sinta: 'Gimana menurutmu sikap Pak Hendra waktu kita presentasi anggaran tadi?'",
    pembicara_b: "Budi: 'Pak Hendra itu gunung es di tengah samudra.'",
    opsi_implikatur: [
      'A. Pak Hendra bersikap sangat dingin, kaku, tidak ekspresif, dan sulit ditembus emosinya.',
      'B. Pak Hendra menyukai wisata alam ke daerah kutub utara.',
      'C. Anggaran proyek mereka akan segera dicairkan dalam jumlah besar.',
      'D. Pak Hendra merasa kedinginan karena suhu AC ruang rapat terlalu rendah.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Flouting Maksim Kualitas (Quality) melalui metafora',
      'B. Violating Maksim Kuantitas (Quantity)',
      'C. Flouting Maksim Cara (Manner)',
      'D. Infringing Maksim Relevansi (Relation)',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      'Secara harfiah, pernyataan Budi salah karena manusia bukan gunung es (melanggar Maksim Kualitas). Pelanggaran kategoris ini memicu mitra tutur mencari ciri semantis yang relevan (dingin, keras, tidak bergeming) untuk memahami karakter Pak Hendra saat rapat.',
    perbandingan_tokoh:
      "Dalam Relevance Theory (Sperber & Wilson), metafora bukanlah penyimpangan aturan, melainkan 'loose use of language' yang menghasilkan array of weak implicatures (dingin, kaku, tak tergoyahkan, menyimpan sesuatu di bawah permukaan).",
  },
  {
    case_id: 'CASE-07',
    level: 'Menengah',
    domain: 'Hubungan Sosial',
    teori_utama: 'Geoffrey Leech (1983) & Grice',
    mekanisme: 'Konflik Prinsip Kerja Sama (Grice) vs Prinsip Kesantunan (Leech)',
    jenis_implikatur: 'Implikatur Percakapan Khusus (Particularized)',
    situasi:
      'Laras baru saja memotong rambutnya sendiri di rumah dengan hasil yang agak miring, lalu bertanya kepada sahabatnya, Tari.',
    pembicara_a:
      "Laras: 'Jujur ya Tar, potongan rambut baruku cocok nggak di wajahku?'",
    pembicara_b:
      "Tari: 'Hmm, modelnya unik banget, kelihatan berani dan beda dari gaya kamu biasanya!'",
    opsi_implikatur: [
      'A. Tari menganggap potongan rambut Laras kurang rapi/kurang cocok, tetapi memperhalusnya agar tidak melukai perasaan Laras.',
      'B. Tari sangat kagum dan berencana meniru gaya rambut Laras besok.',
      'C. Tari menyarankan Laras untuk segera mencukur habis rambutnya.',
      'D. Tari tidak memperhatikan perubahan penampilan Laras sama sekali.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Flouting Maksim Kuantitas & Cara demi menjaga Maksim Penerimaan/Pujian (Leech)',
      'B. Violating Maksim Kualitas untuk menipu secara jahat',
      'C. Opting Out dari Prinsip Kerja Sama sepenuhnya',
      "D. Implikatur Konvensional dari kata 'unik'",
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Grice mencatat bahwa Prinsip Kerja Sama sering berbenturan dengan prinsip sosial seperti kesantunan. Tari menghindari jawaban lugas ('kurang cocok') dengan memilih adjektiva netral-positif ('unik', 'beda'), sehingga menghasilkan implikatur penghindaran kritik.",
    perbandingan_tokoh:
      'Leech menjelaskan fenomena ini sebagai penyelamatan Prinsip Kerja Sama melalui Politeness Principle (Approbation Maxim: maksimalkan pujian, minimalkan kecaman pada orang lain).',
  },
  {
    case_id: 'CASE-08',
    level: 'Menengah',
    domain: 'Media & Politik',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Opting Out (Menolak Bekerja Sama Secara Terang-terangan)',
    jenis_implikatur: 'Implikatur Non-standar / Penolakan Kontribusi',
    situasi:
      'Konferensi pers di gedung kementerian terkait dugaan kebocoran data anggaran proyek infrastruktur.',
    pembicara_a:
      "Wartawan: 'Pak, apakah benar ada aliran dana ke vendor yang belum lolos audit administratif?'",
    pembicara_b:
      "Juru Bicara: 'Mohon maaf, untuk materi yang sedang dalam proses pemeriksaan inspektorat, saya tidak dapat memberikan komentar apa pun.'",
    opsi_implikatur: [
      'A. Juru bicara secara sadar menarik diri dari tuntutan Maksim Kuantitas karena alasan hukum/etika prosedural, bukan karena tidak tahu.',
      'B. Juru bicara membenarkan seluruh tuduhan wartawan secara eksplisit.',
      'C. Juru bicara tidak memahami pertanyaan yang diajukan wartawan.',
      'D. Kasus tersebut sudah selesai dan tidak pernah ada pemeriksaan inspektorat.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Opting Out (menarik diri dari Prinsip Kerja Sama secara terbuka)',
      'B. Flouting Maksim Kualitas melalui hiperbola',
      'C. Infringing karena keterbatasan bahasa',
      'D. Implikatur Skalar',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      'Grice membedakan antara melanggar maksim secara diam-diam (violating), mengeksploitasi (flouting), dan menolak bekerja sama secara eksplisit (opting out). Juru bicara menyatakan ketidakmampuannya memberi informasi demi menjaga kerahasiaan penyidikan.',
    perbandingan_tokoh:
      'Dalam analisis wacana kritis dan pragmatik institusional, opting out menandai batas otoritas wacana sekaligus memicu audiens menyimpulkan sensitivitas informasi tersebut.',
  },
  {
    case_id: 'CASE-09',
    level: 'Menengah',
    domain: 'Kehidupan Kampus',
    teori_utama: 'Dan Sperber & Deirdre Wilson (1986/1995)',
    mekanisme: 'Relevance Theory: Contextual Implicature & Optimal Relevance',
    jenis_implikatur: 'Implikatur Kontekstual (Relevance-Theoretic)',
    situasi:
      'Pukul 20.45 malam di kosan. Bagas mengajak Reza makan nasi goreng di ujung gang, sementara Reza memegangi perutnya.',
    pembicara_a: "Bagas: 'Za, keluar yuk beli nasi goreng pedas di depan gang!'",
    pembicara_b: "Reza: 'Tadi sore asam lambungku kumat lagi.'",
    opsi_implikatur: [
      'A. Reza menolak ajakan makan nasi goreng pedas karena kondisi kesehatannya tidak memungkinkan.',
      'B. Reza mengajak Bagas pergi ke apotek untuk membeli obat maag.',
      'C. Reza ingin makan nasi goreng pedas agar asam lambungnya sembuh.',
      'D. Reza sudah makan nasi goreng sejak sore hari.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Contextual Implicature melalui penggabungan premis ensiklopedis (Relevance Theory)',
      'B. Flouting Maksim Cara (Manner) karena berbelit-belit',
      "C. Implikatur Konvensional dari kata 'tadi sore'",
      'D. Violating Maksim Kualitas',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Menurut Sperber & Wilson, tuturan Reza mencapai relevansi optimal tanpa perlu menjawab 'tidak'. Otak Bagas menggabungkan premis baru ('asam lambung Reza kumat') dengan pengetahuan ensiklopedis ('makanan pedas memicu asam lambung') untuk menurunkan kesimpulan penolakan.",
    perbandingan_tokoh:
      'Grice akan menyebut ini sebagai flouting Maksim Relevansi, sedangkan Sperber & Wilson menyederhanakan seluruh mekanismenya ke dalam satu prinsip kognitif tunggal: Principle of Relevance.',
  },
  {
    case_id: 'CASE-10',
    level: 'Menengah',
    domain: 'Sastra & Budaya Populer',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Implikatur Konvensional (Conventional Implicature)',
    jenis_implikatur: 'Implikatur Konvensional (Melekat pada Butir Leksikal)',
    situasi:
      'Dua mahasiswa sastra sedang mendiskusikan ulasan novel baru yang baru saja terbit minggu ini.',
    pembicara_a: "Dina: 'Gimana pendapatmu soal novel setebal 600 halaman itu?'",
    pembicara_b:
      "Arif: 'Alurnya sangat lambat di awal, tetapi bab terakhirnya luar biasa menyentuh.'",
    opsi_implikatur: [
      'A. Terdapat pertentangan/kontras antara kelambatan alur di awal dan kualitas emosional di akhir novel.',
      'B. Bab terakhirnya menyentuh justru karena alurnya lambat di awal.',
      'C. Arif tidak menyukai keseluruhan isi novel tersebut.',
      'D. Novel tersebut tidak memiliki alur cerita yang jelas.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      "A. Implikatur Konvensional yang dipicu oleh konjungsi 'tetapi'",
      'B. Flouting Maksim Kuantitas',
      'C. Flouting Maksim Relevansi',
      'D. Implikatur Percakapan Khusus berbasis konteks lokal',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Grice membedakan implikatur percakapan dari implikatur konvensional. Kata 'tetapi' tidak mengubah nilai kebenaran kedua klausa (keduanya tetap benar), namun secara konvensional menambahkan makna kontras antara klausa pertama dan kedua.",
    perbandingan_tokoh:
      "Berbeda dari implikatur percakapan yang bisa dibatalkan (cancellable), implikatur konvensional pada kata 'tetapi' tidak dapat dibatalkan tanpa menimbulkan kejanggalan semantis.",
  },
  {
    case_id: 'CASE-11',
    level: 'Menengah',
    domain: 'Dunia Kerja',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Flouting Maksim Cara (Manner) - Proliksitas / Bertele-tele',
    jenis_implikatur: 'Implikatur Percakapan Khusus (Particularized)',
    situasi:
      'Kritikus musik sedang mengulas penampilan seorang penyanyi dalam acara pencarian bakat di televisi.',
    pembicara_a:
      "Pembawa Acara: 'Bagaimana penilaian Mas terhadap vokal peserta nomor urut tiga tadi?'",
    pembicara_b:
      "Juri: 'Ia berhasil memproduksi rangkaian gelombang bunyi melalui pita suaranya yang secara teknis menyerupai nada-nada lagu aslinya.'",
    opsi_implikatur: [
      'A. Penampilan peserta tersebut datar, kaku, dan tidak memiliki penghayatan/jiwa musikal sama sekali.',
      'B. Juri sangat terkesan dengan kemampuan teknik vokal peserta tersebut.',
      'C. Juri sedang memberikan kuliah fisika akustik kepada penonton.',
      'D. Peserta tersebut menyanyikan lagu ciptaannya sendiri dengan sempurna.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Flouting Maksim Cara (Manner) melalui deskripsi bertele-tele (prolixity)',
      'B. Flouting Maksim Kualitas berupa litotes',
      'C. Violating Maksim Relevansi',
      'D. Infringing Maksim Kuantitas',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Ini adalah variasi contoh terkenal Grice ('Miss X produced a series of sounds...'). Alih-alih mengatakan 'ia bernyanyi', juri memakai uraian teknis yang panjang lebar dan dingin, mengimplikasikan bahwa penampilan itu hanya bunyi mekanis tanpa kualitas seni menyanyi.",
    perbandingan_tokoh:
      'Dalam Relevance Theory, biaya pemrosesan (processing effort) yang tinggi akibat kalimat berbelit-belit ini terbayar oleh efek kognitif berupa penilaian kritis yang halus.',
  },
  {
    case_id: 'CASE-12',
    level: 'Menengah',
    domain: 'Keluarga & Rumah Tangga',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Flouting Maksim Kuantitas (Quantity) - Tautologi',
    jenis_implikatur: 'Implikatur Percakapan Khusus (Particularized)',
    situasi:
      'Ibu mengeluh karena anak-anak kecil di kompleks bermain hujan-hujanan hingga baju mereka penuh lumpur.',
    pembicara_a:
      "Ibu: 'Lihat tuh kelakuan anak-anak, baju baru dicuci sudah kotor semua lagi!'",
    pembicara_b: "Ayah: 'Sudahlah Bu, anak-anak ya tetap anak-anak.'",
    opsi_implikatur: [
      'A. Sikap bermain kotor adalah sifat alami anak-anak yang wajar dan tidak perlu dibesar-besarkan.',
      'B. Ayah sedang menjelaskan definisi biologis tentang usia anak-anak.',
      'C. Ayah setuju bahwa anak-anak harus dihukum berat hari ini.',
      'D. Anak-anak tersebut sebenarnya bukan warga kompleks mereka.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Flouting Maksim Kuantitas (Quantity) melalui tautologi',
      'B. Flouting Maksim Kualitas (Quality)',
      'C. Opting Out Maksim Relevansi',
      'D. Violating Maksim Cara (Manner)',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Secara logika proposisional, 'anak-anak ya anak-anak' (P = P) adalah tautologi yang sama sekali tidak informatif (melanggar Maksim Kuantitas). Namun dalam percakapan, penutur memanfaatkannya untuk meminta mitra tutur menerima kenyataan yang sudah sewajarnya terjadi.",
    perbandingan_tokoh:
      'Levinson mengaitkan tautologi dengan I-principle (Informativeness): pendengar memperkaya makna minimal menjadi stereotip kultural tentang sifat dasar subjek.',
  },
  {
    case_id: 'CASE-13',
    level: 'Lanjutan',
    domain: 'Hukum & Investigasi',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Violating (Melanggar Secara Terselubung / Menyesatkan)',
    jenis_implikatur: 'Implikatur Menyesatkan (Deceptive Implicature)',
    situasi:
      'Seorang saksi dimintai keterangan mengenai keberadaan tersangka pada malam kejadian pencurian.',
    pembicara_a:
      "Penyidik: 'Apakah Saudara melihat tersangka keluar dari gedung kantor pada pukul 22.00?'",
    pembicara_b:
      "Saksi (yang bersekongkol): 'Saya berada di rumah menonton televisi sepanjang malam itu.' (Padahal ia menonton TV di pos satpam gedung kantor).",
    opsi_implikatur: [
      'A. Saksi melanggar Maksim Cara dan Kuantitas secara diam-diam (violating) untuk menyesatkan penyidik agar menyimpulkan ia berada di rumahnya sendiri.',
      'B. Saksi melakukan flouting agar penyidik menebak lokasi sebenarnya secara humoris.',
      'C. Saksi memberikan informasi yang sepenuhnya transparan dan kooperatif.',
      'D. Saksi mengalami infringing karena gangguan pendengaran.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Violating (pelanggaran terselubung untuk menyesatkan pendengar)',
      'B. Flouting (pelanggaran terang-terangan untuk menciptakan humor)',
      'C. Opting Out (penolakan eksplisit)',
      'D. Implikatur Konvensional',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Perbedaan krusial dalam teori Grice adalah antara flouting (terang-terangan, pendengar sadar maksim dilanggar) dan violating (diam-diam, pendengar diarahkan menarik kesimpulan keliru). Frasa 'di rumah' dimanfaatkan untuk memicu asumsi lokasi kediaman pribadi saksi.",
    perbandingan_tokoh:
      'Dalam pragmatik forensik (Solan & Tiersma), strategi half-truth atau misleading implicature sering dipakai saksi untuk menghindari sumpah palsu literal sambil tetap menyesatkan.',
  },
  {
    case_id: 'CASE-14',
    level: 'Lanjutan',
    domain: 'Akademik & Diskusi Ilmiah',
    teori_utama: 'Laurence Horn (1984) & Stephen Levinson (2000) - Neo-Gricean',
    mekanisme: 'Heuristik-I (Informativeness Principle / R-Principle)',
    jenis_implikatur: 'Implikatur Percakapan Umum (Generalized - I-Implicature)',
    situasi:
      'Dua rekan dosen mendiskusikan kronologi kejadian saat listrik padam di gedung fakultas.',
    pembicara_a:
      "Dosen A: 'Kenapa dokumen laporan di komputer ruang sidang bisa hilang?'",
    pembicara_b:
      "Dosen B: 'Listrik mendadak padam dan layar komputer langsung mati.'",
    opsi_implikatur: [
      'A. Padamnya listrik merupakan penyebab langsung (sebab-akibat) matinya komputer dan hilangnya dokumen yang belum tersimpan.',
      'B. Listrik padam dan matinya komputer adalah dua peristiwa yang terjadi secara kebetulan pada hari berbeda.',
      'C. Komputer tersebut mati terlebih dahulu sebelum listrik padam.',
      'D. Dosen B menyangkal adanya pemadaman listrik di fakultas.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      "A. Levinson's I-Heuristic (Conjunction Buttressing: 'p dan q' -> 'p menyebabkan q')",
      'B. Flouting Maksim Kualitas (Hiperbola)',
      'C. Implikatur Skalar Negatif',
      'D. Opting Out Maksim Cara',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Konjungsi logis 'dan' secara semantis bersifat simetris, tetapi berdasarkan I-Heuristic Levinson ('apa yang diungkapkan secara sederhana memiliki interpretasi stereotipikal'), pendengar memperkaya urutan 'p dan q' menjadi hubungan temporal dan kausal ('p lalu/karena itu q').",
    perbandingan_tokoh:
      "Grice menaruh fenomena urutan waktu ini di bawah sub-maksim Cara ('be orderly'), sedangkan Neo-Gricean (Horn & Levinson) merumuskannya ulang menjadi prinsip ekonomi informasi.",
  },
  {
    case_id: 'CASE-15',
    level: 'Lanjutan',
    domain: 'Negosiasi Bisnis',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Cancellability (Sifat Dapat Dibatalkan pada Implikatur Percakapan)',
    jenis_implikatur: 'Uji Diagnostik Implikatur Percakapan',
    situasi:
      'Negosiasi kontrak pengadaan perangkat lunak antara manajer TI dan vendor aplikasi.',
    pembicara_a:
      "Manajer TI: 'Apakah tim Anda sudah menguji semua modul keamanan sistem ini?'",
    pembicara_b:
      "Vendor: 'Kami sudah menguji sebagian modulnya—bahkan sebenarnya semua modul sudah selesai diuji pagi tadi oleh tim QA.'",
    opsi_implikatur: [
      "A. Implikatur skalar 'tidak semua' yang muncul dari kata 'sebagian' berhasil dibatalkan (cancelled) oleh klausa berikutnya tanpa kontradiksi logis.",
      'B. Tuturan Vendor mengalami kontradiksi semantis yang mustahil diperbaiki.',
      'C. Implikatur konvensional selalu bisa dibatalkan dengan cara yang sama.',
      'D. Vendor melakukan kebohongan eksplisit pada klausa pertama.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Cancellability / Defeasibility (ciri khas implikatur percakapan Grice)',
      'B. Non-detachability (ketidaklepasan)',
      'C. Implikatur Konvensional permanen',
      'D. Presuposisi semantis tak terbantahkan',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Grice menetapkan bahwa salah satu ciri utama implikatur percakapan adalah dapat dibatalkan (cancellable) secara eksplisit maupun kontekstual. Klausa tambahan Vendor membatalkan implikatur 'tidak semua' tanpa membuat kalimatnya kontradiktif secara logis (karena secara logika, jika 'semua' benar, 'sebagian' juga benar).",
    perbandingan_tokoh:
      'Sifat cancellability inilah yang membedakan implikatur percakapan dari implikatur konvensional dan entailment (ikutan logis) dalam semantik formal.',
  },
  {
    case_id: 'CASE-16',
    level: 'Lanjutan',
    domain: 'Komunikasi Digital / Chat',
    teori_utama: 'Dan Sperber & Deirdre Wilson (1995)',
    mekanisme: 'Explicature vs Implicature dalam Pesan Singkat',
    jenis_implikatur: 'Pengayaan Pragmatik (Pragmatic Enrichment)',
    situasi:
      'Percakapan WhatsApp antara dua panitia lomba renang tingkat kabupaten menjelang hari perlombaan.',
    pembicara_a:
      "Panitia 1: 'Berkas revisi daftar atlet dari klub BRC sudah masuk?'",
    pembicara_b: "Panitia 2: 'Sudah beres. Nggak ada yang telat.'",
    opsi_implikatur: [
      "A. Penutur melakukan pengayaan pragmatik (explicature) pada domain pembicaraan ('berkas revisi atlet BRC sudah diterima sesuai tenggat') dan mengimplikasikan bahwa proses verifikasi bisa langsung dilanjutkan.",
      'B. Tidak ada satu pun atlet yang pernah datang terlambat latihan sepanjang tahun.',
      'C. Berkas revisi ditolak karena melewati batas waktu pendaftaran.',
      'D. Panitia 2 meminta Panitia 1 mengirim ulang formulir pendaftaran.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Pragmatic Enrichment (Explicature) + Implicature dalam Relevance Theory',
      'B. Flouting Maksim Kualitas melalui metafora',
      'C. Violating Maksim Kuantitas',
      'D. Implikatur Konvensional',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Sperber & Wilson menunjukkan bahwa pragmatik tidak hanya bekerja pada makna tersirat (implicature), tetapi juga melengkapi bentuk logis tuturan agar menjadi proposisi utuh (explicature)—seperti membatasi cakupan 'nggak ada yang telat' hanya pada berkas atlet yang dimaksud.",
    perbandingan_tokoh:
      "Grice cenderung memisahkan 'what is said' (semantik) dan 'what is implicated' (pragmatik) secara tajam, sedangkan Sperber & Wilson membuktikan bahwa aspek pragmatik sudah masuk sejak tahap penentuan proposisi eksplisit.",
  },
  {
    case_id: 'CASE-17',
    level: 'Menengah',
    domain: 'Olahraga & Kepelatihan',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Flouting Maksim Kualitas (Quality) - Hiperbola',
    jenis_implikatur: 'Implikatur Percakapan Khusus (Particularized)',
    situasi:
      'Di pinggir kolam renang setelah sesi latihan interval 100 meter gaya bebas sebanyak 10 set selesai.',
    pembicara_a: "Pelatih: 'Gimana rasanya set terakhir tadi?'",
    pembicara_b:
      "Atlet: 'Rasanya paru-paru saya sudah meledak dan kaki saya jadi batu bata, Coach!'",
    opsi_implikatur: [
      'A. Atlet merasa sangat kelelahan secara fisik dan otot kakinya terasa berat setelah latihan intensif.',
      'B. Atlet mengalami cedera ledakan organ dalam dan harus segera dibawa ke UGD.',
      'C. Atlet mengeluh bahwa sesi latihannya terlalu ringan dan membosankan.',
      'D. Atlet tidak menyelesaikan satu set pun dari program latihan hari itu.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Flouting Maksim Kualitas (Quality) melalui hiperbola',
      'B. Violating Maksim Relevansi',
      'C. Opting Out Maksim Kuantitas',
      'D. Flouting Maksim Cara (Manner)',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      'Pernyataan atlet secara literal mustahil secara medis (melanggar Maksim Kualitas). Melalui pelebih-lebihan (hiperbola), atlet mengekspresikan intensitas kelelahan ekstrem dengan cara yang ekspresif dan akrab di lingkungan olahraga.',
    perbandingan_tokoh:
      'Dalam Relevance Theory, hiperbola dipahami sebagai perluasan kategori (broadening) makna sensasi fisik ekstrem untuk menghasilkan efek afektif yang kuat.',
  },
  {
    case_id: 'CASE-18',
    level: 'Lanjutan',
    domain: 'Lintas Budaya & Kesantunan',
    teori_utama: 'Geoffrey Leech (1983) & Grice',
    mekanisme: 'Maksim Kerendahan Hati (Modesty Maxim) vs Maksim Kualitas',
    jenis_implikatur: 'Implikatur Percakapan Khusus (Particularized)',
    situasi:
      'Setelah seminar nasional selesai, seorang peserta memuji makalah yang baru saja dipresentasikan oleh pemakalah.',
    pembicara_a:
      "Peserta: 'Presentasi Bapak tadi sangat komprehensif dan analisis datanya tajam sekali!'",
    pembicara_b:
      "Pemakalah: 'Ah, tidak juga, ini masih tulisan kasar saja, banyak kekurangannya di sana-sini.'",
    opsi_implikatur: [
      'A. Pemakalah merendahkan diri sesuai norma kesantunan budaya untuk menerima pujian tanpa terkesan sombong.',
      'B. Pemakalah mengakui bahwa makalahnya plagiat dan tidak layak dipublikasikan.',
      'C. Pemakalah marah karena merasa disindir oleh peserta seminar.',
      'D. Makalah tersebut belum pernah dibaca oleh pemakalah sendiri.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Pengutamaan Modesty Maxim (Leech) di atas Maksim Kualitas (Grice)',
      'B. Violating Maksim Relevansi',
      'C. Implikatur Konvensional',
      'D. Infringing karena gugup di panggung',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Dalam interaksi sosial (terutama budaya ketimuran/Indonesia), mematuhi Maksim Kualitas secara kaku dengan menjawab 'Ya, betul, makalah saya memang sangat tajam' dianggap tidak sopan. Penutur melanggar Maksim Kualitas demi memenuhi Modesty Maxim Leech (minimalkan pujian pada diri sendiri).",
    perbandingan_tokoh:
      'Kasus ini menjadi bukti penting mengapa Leech mengusulkan Politeness Principle sebagai pelengkap yang menjelaskan mengapa penutur sering menghindari kebenaran literal.',
  },
  {
    case_id: 'CASE-19',
    level: 'Pemula',
    domain: 'Transportasi & Perjalanan',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Flouting Maksim Kuantitas (Quantity) - Kekurangan Informasi',
    jenis_implikatur: 'Implikatur Percakapan Khusus (Particularized)',
    situasi:
      'Pukul 06.15 pagi di Soreang. Suami dan istri bersiap berangkat menuju kampus di Bandung utara.',
    pembicara_a: "Istri: 'Lewat tol arah Pasteur lancar nggak pagi ini?'",
    pembicara_b:
      "Suami: 'Tadi di grup warga ada foto truk mogok melintang di gerbang keluar.'",
    opsi_implikatur: [
      'A. Jalur tol tersebut kemungkinan besar macet parah sehingga sebaiknya mencari rute alternatif atau berangkat lebih cepat.',
      'B. Jalan tol kosong melompong dan mereka bisa santai berangkat agak siang.',
      'C. Suami ingin membeli truk bekas yang diunggah di grup warga.',
      'D. Gerbang tol ditutup permanen untuk umum selamanya.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Flouting Maksim Relevansi & Kuantitas (menjawab tidak langsung dengan bukti situasi)',
      'B. Flouting Maksim Kualitas (Ironi)',
      'C. Opting Out dari percakapan',
      'D. Implikatur Konvensional',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      "Suami tidak menjawab 'macet' secara langsung, melainkan memberikan fakta penyebab kemacetan. Berdasarkan pengetahuan bersama tentang lalu lintas, mitra tutur langsung menarik implikatur bahwa rute tersebut terhambat.",
    perbandingan_tokoh:
      "Sperber & Wilson menyebut fakta 'truk mogok di gerbang keluar' memiliki relevansi kontekstual tinggi karena langsung memicu penyesuaian rencana perjalanan.",
  },
  {
    case_id: 'CASE-20',
    level: 'Lanjutan',
    domain: 'Pemerolehan & Gangguan Bahasa',
    teori_utama: 'Paul Grice (1975)',
    mekanisme: 'Infringing (Pelanggaran Tak Disengaja akibat Keterbatasan Kompetensi)',
    jenis_implikatur: 'Non-Implikatur (Kegagalan Memenuhi Maksim Tanpa Niat Menyiratkan)',
    situasi:
      'Seorang siswa kelas 1 SD diminta menceritakan kembali isi dongeng yang baru saja dibacakan gurunya.',
    pembicara_a:
      "Guru: 'Coba ceritakan, kenapa kelinci akhirnya kalah lomba lari dari kura-kura?'",
    pembicara_b:
      "Siswa: 'Itu Bu... kelincinya... anu... tidur di bawah pohon terus... eh... kura-kuranya jalan pelan... terus sampai... gitu Bu.'",
    opsi_implikatur: [
      'A. Siswa mengalami infringing pada Maksim Cara karena perkembangan kefasihan bertuturnya masih tahap awal, bukan sedang menyembunyikan makna tersirat.',
      'B. Siswa sedang melakukan flouting Maksim Cara untuk menyindir gurunya.',
      'C. Siswa melakukan opting out agar tidak ditanya lagi.',
      'D. Siswa berbohong untuk melindungi kelinci.',
    ],
    jawaban_implikatur: 'A',
    opsi_mekanisme: [
      'A. Infringing (pelanggaran tanpa niat menciptakan implikatur)',
      'B. Flouting (eksploitasi maksim secara sadar)',
      'C. Violating (penyesatan terencana)',
      'D. Implikatur Skalar',
    ],
    jawaban_mekanisme: 'A',
    analisis_akademik:
      'Dalam taksonomi kegagalan pemenuhan maksim (Grice / Thomas 1995), infringing terjadi ketika penutur gagal memenuhi maksim karena keterbatasan penguasaan bahasa, usia, kegugupan, atau kondisi kognitif—sehingga tidak menghasilkan implikatur yang disengaja.',
    perbandingan_tokoh:
      'Membedakan flouting vs infringing sangat penting bagi calon pendidik dan peneliti pragmatik anak agar tidak salah menafsirkan keterbatasan verbal sebagai ketidaksopanan atau sindiran.',
  },
];

export function matchesTheoryFilter(item: CaseItem, filter: TheoryGroup): boolean {
  const source = item.teori_utama.toLowerCase();
  if (filter === 'Grice') {
    return source.includes('grice') && !source.includes('neo-gricean');
  }
  if (filter === 'Sperber & Wilson') {
    return source.includes('sperber') || source.includes('wilson');
  }
  if (filter === 'Leech') {
    return source.includes('leech');
  }
  if (filter === 'Neo-Gricean') {
    return (
      source.includes('neo-gricean') ||
      source.includes('levinson') ||
      source.includes('horn')
    );
  }
  return true;
}

export function getLevelOrder(level: CaseLevel): number {
  switch (level) {
    case 'Pemula':
      return 1;
    case 'Menengah':
      return 2;
    case 'Lanjutan':
      return 3;
  }
}
