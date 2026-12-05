// RPP AI - Generator Modul Ajar Kurikulum Merdeka.
// Draf otomatis dari basis pengetahuan terstruktur (tanpa API key): guru meninjau
// dan mengedit sebelum dipakai. Semua bagian hasil bisa diedit langsung di halaman.

const JP_MINUTES = { "1": 35, "2": 35, "3": 35, "4": 35, "5": 35, "6": 35, "7": 40, "8": 40, "9": 40, "10": 45, "11": 45, "12": 45 };
const PHASE_OF = k => (k <= 2 ? "A" : k <= 4 ? "B" : k <= 6 ? "C" : k <= 9 ? "D" : k === 10 ? "E" : "F");
const PHASE_NAME = { A: "Fase A (Kelas 1-2)", B: "Fase B (Kelas 3-4)", C: "Fase C (Kelas 5-6)", D: "Fase D (Kelas 7-9)", E: "Fase E (Kelas 10)", F: "Fase F (Kelas 11-12)" };

const SUBJECTS_ID = {
  "Bahasa Indonesia": {
    cp: {
      SD: "Peserta didik mampu membaca dan memahami teks sederhana, menyampaikan gagasan secara lisan dan tulis dengan bahasa yang santun, serta menulis teks pendek dengan ejaan yang tepat.",
      SMP: "Peserta didik mampu memahami, menganalisis, dan mengevaluasi teks deskripsi, narasi, dan eksposisi; menyampaikan gagasan secara kritis; serta menulis teks dengan struktur dan kaidah bahasa yang tepat.",
      SMA: "Peserta didik mampu menganalisis dan mengevaluasi berbagai jenis teks secara kritis, mengapresiasi karya sastra, serta menghasilkan teks akademis dan kreatif yang komunikatif."
    },
    inti: [
      "Siswa membaca contoh teks tentang {topik}, lalu mengidentifikasi gagasan pokok dan gagasan pendukung pada setiap paragraf.",
      "Siswa berdiskusi kelompok: membandingkan dua contoh teks tentang {topik} dan menilai mana yang lebih efektif serta alasannya.",
      "Siswa menyusun kerangka tulisan tentang {topik} (pembuka, isi, penutup), lalu mengembangkan satu paragraf dengan kalimat topik yang jelas.",
      "Siswa mempresentasikan hasil tulisannya tentang {topik} di depan kelas; teman memberi tanggapan dengan kalimat santun dan spesifik."
    ],
    asesmen: "Formatif: observasi partisipasi diskusi dan draf paragraf tentang {topik}. Sumatif: teks tulis utuh tentang {topik} beserta rubrik penilaian."
  },
  "Matematika": {
    cp: {
      SD: "Peserta didik mampu memahami bilangan, operasi hitung, pengukuran, dan geometri dasar, serta menyelesaikan masalah sehari-hari dengan penalaran sederhana.",
      SMP: "Peserta didik mampu memahami bilangan, aljabar, geometri, dan statistika; memodelkan masalah nyata ke dalam bentuk matematika; serta menalar dan mengomunikasikan solusi.",
      SMA: "Peserta didik mampu memahami konsep matematika tingkat lanjut, memodelkan fenomena nyata, serta bernalar dan mengambil keputusan berbasis data."
    },
    inti: [
      "Siswa mengamati masalah kontekstual tentang {topik}, lalu menuliskan apa yang diketahui dan apa yang ditanyakan.",
      "Siswa bekerja berpasangan memodelkan masalah {topik} ke dalam bentuk matematika dan menyelesaikan dengan dua cara berbeda.",
      "Siswa mempresentasikan strategi penyelesaian {topik}; kelas membandingkan cara yang paling efisien dan alasannya.",
      "Siswa mengerjakan latihan bertingkat tentang {topik} (mudah, sedang, menantang) dan memeriksa jawabannya dengan teman sebangku."
    ],
    asesmen: "Formatif: kuis singkat dan observasi proses pemecahan masalah {topik}. Sumatif: tes tertulis berisi soal penerapan {topik} dalam konteks nyata."
  },
  "IPA": {
    cp: {
      SD: "Peserta didik mampu mengamati fenomena alam di sekitarnya, mengajukan pertanyaan, melakukan percobaan sederhana, dan menyimpulkan hasil pengamatan.",
      SMP: "Peserta didik mampu memahami konsep sains (makhluk hidup, zat, energi, bumi-antariksa), melakukan penyelidikan ilmiah, serta mengomunikasikan hasil secara sistematis.",
      SMA: "Peserta didik mampu memahami konsep sains secara mendalam, merancang dan melaksanakan penyelidikan, menganalisis data, serta mengevaluasi dampak sains-teknologi bagi masyarakat."
    },
    inti: [
      "Siswa mengamati fenomena terkait {topik} (video/gambar/demonstrasi) dan menuliskan pertanyaan penyelidikan.",
      "Siswa merumuskan hipotesis tentang {topik}, lalu merancang percobaan sederhana dengan variabel yang jelas.",
      "Siswa melakukan percobaan/pengamatan tentang {topik}, mencatat data dalam tabel, dan menyusun kesimpulan berbasis bukti.",
      "Siswa mengomunikasikan hasil penyelidikan {topik} dalam bentuk laporan singkat atau poster dan menanggapi pertanyaan teman."
    ],
    asesmen: "Formatif: lembar observasi keterampilan proses sains saat penyelidikan {topik}. Sumatif: laporan penyelidikan dan tes konsep tentang {topik}."
  },
  "IPS": {
    cp: {
      SD: "Peserta didik mampu memahami lingkungan sosial dan budaya di sekitarnya, serta menunjukkan sikap peduli dan tanggung jawab sebagai warga.",
      SMP: "Peserta didik mampu memahami konsep geografi, sejarah, ekonomi, dan sosiologi; menganalisis perubahan sosial; serta bersikap kritis terhadap isu di sekitarnya.",
      SMA: "Peserta didik mampu menganalisis isu sosial, ekonomi, dan politik secara kritis dengan berbagai perspektif, serta mengajukan solusi yang berlandaskan nilai Pancasila."
    },
    inti: [
      "Siswa menganalisis sumber (peta/teks/gambar) tentang {topik} dan menuliskan fakta penting yang ditemukan.",
      "Siswa berdiskusi kelompok: apa penyebab dan dampak dari peristiwa/fenomena {topik} bagi masyarakat?",
      "Siswa menyusun peta konsep tentang {topik} yang menunjukkan hubungan antar-konsep.",
      "Siswa mempresentasikan analisis tentang {topik} dan mengajukan satu solusi nyata yang bisa dilakukan di lingkungan sekolah."
    ],
    asesmen: "Formatif: peta konsep dan partisipasi diskusi tentang {topik}. Sumatif: esai analisis singkat tentang {topik} beserta rubrik penilaian."
  },
  "Bahasa Inggris": {
    cp: {
      SD: "Peserta didik mampu memahami dan menggunakan ungkapan sederhana dalam bahasa Inggris tentang dirinya dan lingkungan sekitar.",
      SMP: "Peserta didik mampu memahami dan menghasilkan teks lisan dan tulis sederhana dalam bahasa Inggris, serta berinteraksi dengan percaya diri.",
      SMA: "Peserta didik mampu memahami dan menghasilkan berbagai jenis teks dalam bahasa Inggris secara kritis dan komunikatif untuk keperluan akademis dan profesional."
    },
    inti: [
      "Students listen to / read a short text about {topik} and underline the key information.",
      "Students work in pairs: ask and answer questions about {topik} using the target expressions.",
      "Students draft a short text about {topik} (dialogue / description / recount), then revise it with a peer.",
      "Students present their work about {topik}; the class gives feedback using polite English phrases."
    ],
    asesmen: "Formative: observation of pair work and draft text about {topik}. Summative: written text and short oral presentation about {topik}."
  },
  "Informatika": {
    cp: {
      SD: "Peserta didik mampu mengenal perangkat teknologi informasi, menggunakannya dengan aman, dan berpikir komputasional sederhana.",
      SMP: "Peserta didik mampu memahami sistem komputer, jaringan, dan data; menerapkan berpikir komputasional; serta membuat karya digital sederhana.",
      SMA: "Peserta didik mampu menganalisis sistem komputer dan jaringan, mengolah data, serta merancang dan membuat program untuk menyelesaikan masalah nyata."
    },
    inti: [
      "Siswa mengamati contoh nyata {topik} dalam kehidupan sehari-hari dan menuliskan masalah yang bisa diselesaikan teknologi.",
      "Siswa memecah masalah {topik} menjadi langkah-langkah kecil (dekomposisi) dan menyusun algoritma sederhana.",
      "Siswa mempraktikkan {topik} di komputer (membuat/menguji/memperbaiki), mencatat kesalahan yang muncul dan cara mengatasinya.",
      "Siswa mempresentasikan karya/proyek {topik} dan menjelaskan logika di baliknya kepada teman."
    ],
    asesmen: "Formatif: observasi proses kerja dan lembar kerja algoritma {topik}. Sumatif: proyek atau tes praktik tentang {topik} beserta rubrik penilaian."
  },
  "PPKn": {
    cp: {
      SD: "Peserta didik mampu memahami nilai-nilai Pancasila dalam kehidupan sehari-hari dan menunjukkan sikap jujur, peduli, dan tanggung jawab.",
      SMP: "Peserta didik mampu memahami Pancasila, UUD 1945, dan Bhinneka Tunggal Ika; menganalisis isu kewarganegaraan; serta menunjukkan sikap demokratis.",
      SMA: "Peserta didik mampu menganalisis isu kewarganegaraan dan ketatanegaraan secara kritis serta berperan aktif sebagai warga negara yang demokratis."
    },
    inti: [
      "Siswa membaca studi kasus tentang {topik} dan mengidentifikasi nilai Pancasila yang terkait.",
      "Siswa berdiskusi kelompok: bagaimana sikap warga negara yang baik dalam menghadapi situasi {topik}?",
      "Siswa menyusun poster/infografis sederhana tentang {topik} yang mengajak berperilaku sesuai nilai Pancasila.",
      "Siswa mempresentasikan hasil diskusi tentang {topik} dan menyepakati satu aksi nyata di kelas/sekolah."
    ],
    asesmen: "Formatif: observasi sikap dan partisipasi diskusi tentang {topik}. Sumatif: proyek poster dan refleksi tertulis tentang {topik}."
  },
  "PJOK": {
    cp: {
      SD: "Peserta didik mampu melakukan gerak dasar lokomotor, non-lokomotor, dan manipulatif, serta memahami pentingnya hidup aktif dan sehat.",
      SMP: "Peserta didik mampu mempraktikkan gerak spesifik berbagai cabang olahraga dan permainan, menjaga kebugaran, serta menerapkan pola hidup sehat.",
      SMA: "Peserta didik mampu menganalisis dan mempraktikkan aktivitas jasmani dan olahraga secara terampil, serta merancang program kebugaran pribadi."
    },
    inti: [
      "Siswa melakukan pemanasan dan latihan gerak dasar terkait {topik} dengan arahan guru.",
      "Siswa mempraktikkan teknik {topik} secara berpasangan/kelompok dengan umpan balik dari teman.",
      "Siswa memainkan permainan/simulasi yang menerapkan {topik} dan mendiskusikan strategi yang berhasil.",
      "Siswa melakukan pendinginan dan mencatat capaian geraknya tentang {topik} pada lembar refleksi."
    ],
    asesmen: "Formatif: observasi keterampilan gerak {topik} selama praktik. Sumatif: tes praktik {topik} beserta rubrik penilaian gerak."
  },
  "Seni Budaya": {
    cp: {
      SD: "Peserta didik mampu mengeksplorasi dan mengekspresikan diri melalui seni rupa, musik, tari, atau teater, serta mengapresiasi karya seni di sekitarnya.",
      SMP: "Peserta didik mampu memahami unsur dan prinsip seni, berkarya dengan berbagai media, serta mengapresiasi seni nusantara dan mancanegara.",
      SMA: "Peserta didik mampu menganalisis karya seni, berkarya secara kreatif dengan konsep yang jelas, serta memamerkan dan mempertanggungjawabkan karyanya."
    },
    inti: [
      "Siswa mengamati contoh karya seni terkait {topik} dan mengidentifikasi unsur serta teknik yang digunakan.",
      "Siswa berlatih teknik dasar {topik} dengan bimbingan guru dan bereksperimen dengan media yang tersedia.",
      "Siswa berkarya tentang {topik} secara mandiri/kelompok berdasarkan konsep yang telah disusun.",
      "Siswa memamerkan karya {topik} di depan kelas dan memberi apresiasi terhadap karya teman dengan bahasa yang santun."
    ],
    asesmen: "Formatif: observasi proses berkarya {topik} dan sketsa awal. Sumatif: karya akhir {topik} beserta rubrik (ide, teknik, ekspresi, presentasi)."
  }
};

/* ---------- Global (English) knowledge base ---------- */
const SUBJECTS_EN = {
  "English Language Arts": {
    cp: {
      SD: "Students can read and understand simple texts, express ideas orally and in writing with appropriate language, and write short texts with correct spelling.",
      SMP: "Students can understand, analyze, and evaluate descriptive, narrative, and expository texts; express ideas critically; and write texts with proper structure and language conventions.",
      SMA: "Students can analyze and evaluate a wide range of texts critically, appreciate literature, and produce academic and creative texts that communicate clearly."
    },
    inti: [
      "Students read a sample text about {topik} and identify the main idea and supporting details in each paragraph.",
      "Students discuss in groups: compare two texts about {topik} and judge which is more effective, with reasons.",
      "Students outline a piece about {topik} (opening, body, closing), then develop one paragraph with a clear topic sentence.",
      "Students present their writing about {topik}; classmates respond with specific, respectful feedback."
    ],
    asesmen: "Formative: observation of discussion participation and paragraph drafts about {topik}. Summative: a complete written text about {topik} with a scoring rubric."
  },
  "Mathematics": {
    cp: {
      SD: "Students can understand numbers, operations, measurement, and basic geometry, and solve everyday problems with simple reasoning.",
      SMP: "Students can understand numbers, algebra, geometry, and statistics; model real problems mathematically; and reason and communicate solutions.",
      SMA: "Students can understand advanced mathematical concepts, model real phenomena, and reason and make data-based decisions."
    },
    inti: [
      "Students examine a real-world problem about {topik}, then write down what is known and what is asked.",
      "Students work in pairs to model the {topik} problem mathematically and solve it in two different ways.",
      "Students present their solution strategy for {topik}; the class compares which way is most efficient and why.",
      "Students work through tiered practice on {topik} (easy, medium, challenging) and check answers with a partner."
    ],
    asesmen: "Formative: short quiz and observation of problem-solving on {topik}. Summative: written test with applied {topik} problems in real contexts."
  },
  "Science": {
    cp: {
      SD: "Students can observe natural phenomena around them, ask questions, run simple experiments, and draw conclusions from observations.",
      SMP: "Students can understand science concepts (living things, matter, energy, earth and space), carry out scientific investigations, and communicate results systematically.",
      SMA: "Students can understand science concepts in depth, design and run investigations, analyze data, and evaluate the impact of science and technology on society."
    },
    inti: [
      "Students observe a phenomenon related to {topik} (video / picture / demo) and write an investigation question.",
      "Students form a hypothesis about {topik}, then design a simple experiment with clear variables.",
      "Students run the experiment / observation about {topik}, record data in a table, and draw an evidence-based conclusion.",
      "Students communicate their findings about {topik} as a short report or poster and answer classmates' questions."
    ],
    asesmen: "Formative: observation of science-process skills during the {topik} investigation. Summative: investigation report and concept test on {topik}."
  },
  "Social Studies": {
    cp: {
      SD: "Students can understand the social and cultural environment around them and show care and responsibility as community members.",
      SMP: "Students can understand geography, history, economics, and sociology concepts; analyze social change; and think critically about issues around them.",
      SMA: "Students can analyze social, economic, and political issues critically from multiple perspectives and propose solutions grounded in democratic values."
    },
    inti: [
      "Students analyze sources (maps / texts / images) about {topik} and note the key facts they find.",
      "Students discuss in groups: what causes and effects does the {topik} event or phenomenon have on society?",
      "Students build a concept map of {topik} showing how the ideas connect.",
      "Students present their analysis of {topik} and propose one realistic action for the school community."
    ],
    asesmen: "Formative: concept map and discussion participation on {topik}. Summative: short analytical essay on {topik} with a scoring rubric."
  },
  "Computer Science": {
    cp: {
      SD: "Students can recognize information-technology devices, use them safely, and think computationally in simple ways.",
      SMP: "Students can understand computer systems, networks, and data; apply computational thinking; and create simple digital works.",
      SMA: "Students can analyze computer systems and networks, process data, and design and build programs that solve real problems."
    },
    inti: [
      "Students look at real examples of {topik} in daily life and write down a problem technology could solve.",
      "Students break the {topik} problem into small steps (decomposition) and write a simple algorithm.",
      "Students practice {topik} on a computer (build / test / debug), noting errors and how they fixed them.",
      "Students present their {topik} project and explain the logic behind it to classmates."
    ],
    asesmen: "Formative: observation of the work process and algorithm worksheet for {topik}. Summative: project or practical test on {topik} with a scoring rubric."
  },
  "Civics": {
    cp: {
      SD: "Students can understand democratic values in daily life and show honesty, care, and responsibility.",
      SMP: "Students can understand the constitution and democratic principles; analyze citizenship issues; and act democratically.",
      SMA: "Students can analyze citizenship and constitutional issues critically and participate actively as democratic citizens."
    },
    inti: [
      "Students read a case study about {topik} and identify the democratic values involved.",
      "Students discuss in groups: how should a good citizen act in a situation like {topik}?",
      "Students create a simple poster or infographic about {topik} that encourages values-based behavior.",
      "Students present their discussion on {topik} and agree on one real action for the class or school."
    ],
    asesmen: "Formative: observation of attitude and discussion participation on {topik}. Summative: poster project and written reflection on {topik}."
  },
  "Physical Education": {
    cp: {
      SD: "Students can perform basic locomotor, non-locomotor, and manipulative movements and understand the importance of an active, healthy life.",
      SMP: "Students can perform specific movements across sports and games, maintain fitness, and apply healthy lifestyle habits.",
      SMA: "Students can analyze and perform physical activities skillfully and design a personal fitness program."
    },
    inti: [
      "Students warm up and practice basic movements related to {topik} with teacher guidance.",
      "Students practice the {topik} technique in pairs or groups with peer feedback.",
      "Students play a game or simulation applying {topik} and discuss which strategies worked.",
      "Students cool down and record their {topik} performance on a reflection sheet."
    ],
    asesmen: "Formative: observation of movement skills for {topik} during practice. Summative: practical test on {topik} with a movement rubric."
  },
  "Arts": {
    cp: {
      SD: "Students can explore and express themselves through visual art, music, dance, or theatre, and appreciate art around them.",
      SMP: "Students can understand the elements and principles of art, create with various media, and appreciate local and world art.",
      SMA: "Students can analyze artworks, create original work with a clear concept, and exhibit and defend their work."
    },
    inti: [
      "Students observe sample artworks related to {topik} and identify the elements and techniques used.",
      "Students practice the basic technique of {topik} with teacher guidance and experiment with available media.",
      "Students create their own work about {topik}, individually or in groups, based on a concept they planned.",
      "Students exhibit their {topik} work and give respectful appreciation of classmates' work."
    ],
    asesmen: "Formative: observation of the creative process for {topik} and initial sketches. Summative: final {topik} artwork with a rubric (idea, technique, expression, presentation)."
  },
  "World Languages": {
    cp: {
      SD: "Students can understand and use simple expressions in the target language about themselves and their surroundings.",
      SMP: "Students can understand and produce simple spoken and written texts in the target language and interact with confidence.",
      SMA: "Students can understand and produce a range of texts in the target language critically and communicatively for academic and professional purposes."
    },
    inti: [
      "Students listen to / read a short text about {topik} and underline the key information.",
      "Students work in pairs: ask and answer questions about {topik} using the target expressions.",
      "Students draft a short text about {topik} (dialogue / description / recount), then revise it with a peer.",
      "Students present their work about {topik}; the class gives feedback using polite phrases."
    ],
    asesmen: "Formative: observation of pair work and draft text about {topik}. Summative: written text and short oral presentation about {topik}."
  }
};

const PPP_EN = ["Critical thinking", "Creativity", "Collaboration", "Communication", "Character", "Citizenship"];
const PENDAHULUAN_EN = [
  "The teacher opens the lesson with a greeting and attendance, then shares today's learning goals and connects them to students' experience.",
  "The teacher activates prior knowledge: asks a prompting question about {topik} to surface what students already know.",
  "The teacher gives a short motivation: why {topik} matters and how it is useful in everyday life.",
  "The teacher runs a quick diagnostic (Q&A / 3-question quiz) to map students' starting understanding of {topik}."
];
const PENUTUP_EN = [
  "Teacher and students conclude the lesson on {topik} together. Each student shares one new thing learned today.",
  "The teacher gives feedback on the learning process and assigns a follow-up task related to {topik}.",
  "The teacher leads a reflection: what is understood, what is still difficult, and how to improve.",
  "The teacher closes the lesson and previews the next meeting."
];

/* Document strings per mode */
const DOC = {
  id: {
    title: "MODUL AJAR", a: "A. Identitas", b: "B. Capaian Pembelajaran (CP)", c: "C. Tujuan Pembelajaran (TP)",
    d: "D. Alur Tujuan Pembelajaran (ATP)", e: "E. Profil Pelajar Pancasila", f: "F. Model & Metode Pembelajaran",
    g: "G. Langkah-Langkah Pembelajaran", h: "H. Asesmen",
    i: "I. KKTP (Kriteria Ketercapaian Tujuan Pembelajaran)", j: "J. Program Semester", k: "K. Jurnal Mengajar",
    l: "L. Lampiran 1: LKPD (Siswa)", m: "M. Lampiran 2: Kunci LKPD (Guru)", n: "N. Lampiran 3: Soal & Kunci Jawaban",
    o: "O. Refleksi", media: "Media & Sumber Belajar:", steps: ["Pendahuluan", "Kegiatan Inti", "Penutup"],
    diag: "Asesmen Diagnostik (awal pembelajaran):", rubrik: "Rubrik Penilaian",
    rubrikHead: ["Aspek", "1. Belum Berkembang", "2. Mulai Berkembang", "3. Berkembang Sesuai Harapan", "4. Sangat Berkembang"],
    foot: "Dibuat dengan RPP AI. Draf otomatis, guru meninjau dan menyesuaikan sebelum digunakan.",
    refGuru: "Refleksi Guru:", refGuruText: "Apa yang berjalan baik dalam pembelajaran hari ini? Bagian mana yang perlu diperbaiki pada pertemuan berikutnya?",
    refSiswa: "Refleksi Siswa:", refSiswaText: "Apa satu hal baru yang kamu pelajari tentang {topik} hari ini? Apa yang masih membuatmu penasaran?",
    kunci: "Kunci:",
    kunciEssay: "Poin kunci:",
    kktpIntro: "Kriteria Ketercapaian Tujuan Pembelajaran (KKTP) untuk topik {topik}. Nilai di bawah 60 mengikuti remedial dan pendampingan.",
    kktpHead: ["Interval Nilai", "Predikat", "Keterangan"],
    progsemHead: ["Minggu", "Materi", "Kegiatan"],
    jurnalHead: ["Tanggal", "Kelas", "Materi", "Kehadiran", "Catatan"],
    signPlace: "...................., ", signLeft: "Mengetahui,<br>Kepala Sekolah", signRight: "Guru Mata Pelajaran", signNip: "NIP."
  },
  en: {
    title: "LESSON PLAN", a: "A. Lesson Information", b: "B. Learning Standards", c: "C. Learning Objectives",
    d: "D. Learning Sequence", e: "E. Learner Profile", f: "F. Model & Methods",
    g: "G. Lesson Procedure", h: "H. Assessment",
    i: "I. Learning Criteria (KKTP)", j: "J. Semester Program", k: "K. Teaching Journal",
    l: "L. Appendix 1: Worksheet (Students)", m: "M. Appendix 2: Worksheet Key (Teacher)", n: "N. Appendix 3: Quiz & Answer Key",
    o: "O. Reflection", media: "Media & Resources:", steps: ["Opening", "Main Activities", "Closing"],
    diag: "Diagnostic Assessment (start of lesson):", rubrik: "Scoring Rubric",
    rubrikHead: ["Aspect", "1. Beginning", "2. Developing", "3. Proficient", "4. Advanced"],
    foot: "Created with RPP AI. An automatic draft; the teacher reviews and adapts it before use.",
    refGuru: "Teacher Reflection:", refGuruText: "What went well in today's lesson? What should be improved next time?",
    refSiswa: "Student Reflection:", refSiswaText: "What is one new thing you learned about {topik} today? What are you still curious about?",
    kunci: "Answer:",
    kunciEssay: "Key points:",
    kktpIntro: "Learning criteria (KKTP) for the topic {topik}. Scores below 60 take remedial work and extra guidance.",
    kktpHead: ["Score Interval", "Predicate", "Description"],
    progsemHead: ["Week", "Material", "Activity"],
    jurnalHead: ["Date", "Class", "Material", "Attendance", "Notes"],
    signPlace: "...................., ", signLeft: "Approved by,<br>Principal", signRight: "Subject Teacher", signNip: "ID No."
  }
};
const ID_LABEL_EN = { "Nama Sekolah": "School", "Mata Pelajaran": "Subject", "Kelas / Fase": "Grade / Stage", "Semester": "Semester", "Alokasi Waktu": "Time Allocation", "Materi / Topik": "Topic", "Guru": "Teacher", "Tanggal": "Date" };

/* UI strings per mode */
const UI = {
  id: {
    hero: "RPP selesai sebelum kopi Anda dingin.",
    heroSub: "Ketik mata pelajaran, kelas, dan topik. Modul Ajar lengkap tersusun dalam hitungan detik.",
    tagline: "Modul Ajar Kurikulum Merdeka, langsung jadi tanpa ribet",
    heroNote: "Gratis, tanpa daftar. Hasilnya bisa langsung diedit, disimpan, dan dicetak.",
    heroAlt: "Ilustrasi lima guru berseragam PNS di halaman sekolah",
    infoTitle: "Deskripsi dan Penggunaan RPP AI",
    infoDesc1: "RPP AI adalah aplikasi web gratis yang membantu guru menyusun Modul Ajar Kurikulum Merdeka dalam hitungan detik. Guru cukup memilih mata pelajaran dan kelas, lalu mengetik topik yang mau diajarkan. Aplikasi akan menyusun dokumen lengkap yang terdiri dari identitas pembelajaran, Capaian Pembelajaran (CP), Tujuan Pembelajaran (TP), Alur Tujuan Pembelajaran (ATP), Profil Pelajar Pancasila, model dan metode pembelajaran, media dan sumber belajar, langkah-langkah pembelajaran (Pendahuluan, Kegiatan Inti, dan Penutup) beserta pembagian waktunya, asesmen diagnostik, formatif, dan sumatif, rubrik penilaian empat level, Lembar Kerja Peserta Didik (LKPD), soal dan kunci jawaban, KKTP, Program Semester, dan Jurnal Mengajar.",
    infoDesc2: "Semua dokumen yang dihasilkan adalah draf otomatis yang disusun dari basis pengetahuan terstruktur Kurikulum Merdeka, tanpa perlu kunci API atau pendaftaran akun. Setiap bagian hasil bisa diklik dan diedit langsung di halaman, sehingga guru dapat menyesuaikan isinya dengan kondisi kelas, karakteristik siswa, dan kebijakan sekolah masing-masing. RPP AI juga tersedia dalam dua bahasa: mode Indonesia untuk Modul Ajar Kurikulum Merdeka, dan mode Global (English) untuk lesson plan berbahasa Inggris. Hasil yang disimpan hanya tersimpan di peramban Anda sendiri dan tidak dikirim ke server mana pun.",
    infoStepsTitle: "Cara Penggunaan",
    infoS1: "Pilih bahasa terlebih dahulu: tekan tombol 🌐 untuk beralih antara Indonesia (Kurikulum Merdeka) dan Global (English). Tekan tombol 🌙 untuk mengganti tampilan gelap atau terang.",
    infoS2: "Isi formulir: pilih mata pelajaran, kelas (1-12), ketik topik atau materi yang mau diajarkan, atur jumlah Jam Pelajaran (JP) dan semester, lalu isi nama guru dan sekolah bila perlu.",
    infoS3: "Tekan tombol “Buatkan RPP-nya”. Dokumen Modul Ajar lengkap akan langsung tersusun di bawah formulir. Periksa setiap bagiannya dari atas ke bawah.",
    infoS4: "Edit bila perlu: klik teks mana pun di dalam dokumen untuk mengubahnya langsung, misalnya menyesuaikan langkah kegiatan atau soal dengan kondisi kelas Anda.",
    infoS5: "Simpan hasilnya: tekan “Simpan” untuk menyimpan ke riwayat di peramban, “Salin” untuk menyalin seluruh dokumen, “Unduh (.md)” untuk mengunduh sebagai berkas teks, atau “Cetak / PDF” untuk mencetak. RPP yang tersimpan bisa dibuka lagi kapan saja dari bagian “RPP tersimpan”.",
    infoNote: "Penting: dokumen yang dihasilkan adalah draf otomatis. Guru wajib meninjau dan menyesuaikannya sebelum digunakan mengajar, karena hanya guru yang memahami kondisi nyata kelasnya. RPP AI tidak menggantikan pertimbangan profesional guru. Ia hanya mempercepat pekerjaan administrasi agar guru punya lebih banyak waktu untuk mengajar.",
    subject: "Mata Pelajaran", grade: "Kelas", topic: "Topik / Materi", topicPh: "misal: Teks Deskripsi",
    country: "Negara",
    time: "Alokasi Waktu", semester: "Semester", teacher: "Nama Guru (opsional)", teacherPh: "misal: Ikbal Septian, S.Pd.",
    school: "Nama Sekolah (opsional)", schoolPh: "misal: SMP Negeri 1 Baturaja",
    gen: "Buatkan RPP-nya", sample: "Coba contoh", hint: "Semua bagian hasil bisa diedit langsung. Klik teksnya, lalu ubah.",
    save: "Simpan", copy: "Salin", dl: "Unduh (.md)", print: "Cetak / PDF",
    saved: "Tersimpan ✓",
    exportTitle: "Pratinjau & Ekspor Dokumen",
    exportSub: "Ini tampilan Modul Ajar seperti yang akan disalin, diunduh, atau dicetak. Periksa dulu, lalu pilih salah satu.",
    exportClose: "Tutup",
    exportCopied: "Disalin ✓. Tempel di mana saja (Ctrl+V).",
    exportDownloaded: "File .md terunduh ✓",
    exportPrintHint: "Tekan Ctrl+P (Windows) atau Cmd+P (Mac), lalu pilih “Save as PDF”.",
    note: "Draf otomatis. Periksa dan sesuaikan sebelum dipakai mengajar.",
    how: "Cara kerja", howSub: "Tiga langkah dari topik ke dokumen siap pakai.",
    hist: "RPP tersimpan", histSub: "Tersimpan di peramban Anda (localStorage).",
    emptyHist: "Belum ada RPP tersimpan. Buat satu, lalu tekan \"Simpan\".",
    sem1: "Ganjil", sem2: "Genap", jp: "JP",
    step1t: "Isi kebutuhan", step1x: "Pilih mata pelajaran dan kelas, ketik topiknya. RPP AI memetakan fase dan Capaian Pembelajaran yang sesuai.",
    step2t: "Draf tersusun", step2x: "Modul Ajar lengkap tersusun: CP, TP, ATP, Profil Pelajar Pancasila, langkah pembelajaran, asesmen, rubrik, KKTP, Program Semester, Jurnal Mengajar, LKPD siswa dan kunci guru, soal + kunci.",
    step3t: "Guru yang memutuskan", step3x: "Edit bagian mana pun langsung di halaman, simpan, salin, unduh, atau cetak ke PDF. AI menyusun draf, guru tetap pemegang kendali.",
    footer: "Dibuat untuk SLAY HACKS 2026. Draf dihasilkan dari basis pengetahuan terstruktur Kurikulum Merdeka (tanpa API key); guru wajib meninjau dan menyesuaikan sebelum digunakan.",
    errTopic: "Tulis topiknya dulu, misal: Teks Deskripsi",
    confirmNew: "Dokumen yang sedang dibuka akan disusun ulang dan editan di halaman akan hilang. Lanjut?",
    confirmMode: "Ganti bahasa akan menyusun ulang dokumen dalam bahasa lain dan editan di halaman akan hilang. Lanjut?",
    confirmDelete: "Hapus RPP ini dari riwayat?",
    copyFailed: "Gagal menyalin otomatis. Tekan lama dokumen, lalu pilih Salin.",
    saveFailed: "Riwayat gagal disimpan. Peramban menolak penyimpanan (mode privat atau ruang penuh). Unduh .md sebagai cadangan.",
    meetings: "Pertemuan",
    model: "Model pembelajaran",
    modelPBL: "PBL - Berbasis Masalah",
    modelPjBL: "PjBL - Berbasis Proyek",
    modelDiscovery: "Discovery Learning",
    modelInquiry: "Inquiry Learning",
    qCount: "Jumlah soal",
    qType: "Jenis soal",
    qMc: "Pilihan ganda",
    qShort: "Isian singkat",
    qEssay: "Uraian",
    qMixed: "Campuran",
    share: "Bagikan",
    docx: "Unduh (.docx)",
    exportDocxDownloaded: "File .docx terunduh ✓",
    sharedOk: "Dibagikan ✓",
    draftRestored: "Draf dipulihkan",
    discardDraft: "Buang draf",
    histSearchPh: "Cari riwayat (topik, mata pelajaran, kelas)...",
    clearHist: "Hapus semua",
    confirmClearHist: "Hapus semua RPP tersimpan? Tindakan ini tidak bisa dibatalkan.",
    histDropped: "Riwayat penuh (maks. 20): RPP terlama dihapus.",
    histEmptySearch: "Tidak ada RPP yang cocok dengan pencarian."
  },
  en: {
    hero: "A lesson plan before your coffee gets cold.",
    heroSub: "Type the subject, grade, and topic. A complete lesson plan, ready in seconds.",
    tagline: "Kurikulum Merdeka lesson plans, made easy",
    heroNote: "Free, no sign-up. Edit, save, and print right away.",
    heroAlt: "Illustration of five teachers in uniform in the school yard",
    infoTitle: "RPP AI Description and Usage",
    infoDesc1: "RPP AI is a free web app that helps teachers draft a complete Kurikulum Merdeka teaching module (Modul Ajar) in seconds. The teacher only needs to pick a subject and grade, then type the topic to be taught. The app then assembles a full document containing the lesson identity, Learning Outcomes (CP), Learning Objectives (TP), Learning Objective Sequence (ATP), Pancasila Student Profile, teaching model and methods, media and learning resources, step-by-step lesson procedures (Opening, Main Activities, and Closing) with time allocations, diagnostic, formative, and summative assessments, a four-level scoring rubric, a Student Worksheet (LKPD), a quiz with an answer key, learning criteria (KKTP), a semester program, and a teaching journal.",
    infoDesc2: "Every generated document is an automatic draft built from a structured Kurikulum Merdeka knowledge base, with no API key or account registration required. Each section of the result can be clicked and edited right on the page, so teachers can adapt the content to their classroom conditions, their students' characteristics, and their school's policies. RPP AI is also available in two languages: Indonesian mode for Kurikulum Merdeka teaching modules, and Global (English) mode for English lesson plans. Anything you save is stored only in your own browser and is never sent to any server.",
    infoStepsTitle: "How to Use",
    infoS1: "First, choose your language: press the 🌐 button to switch between Indonesia (Kurikulum Merdeka) and Global (English). Press the 🌙 button to switch between dark and light appearance.",
    infoS2: "Fill in the form: pick the subject and grade (1-12), type the topic or material you want to teach, set the number of periods and the semester, then fill in the teacher and school names if needed.",
    infoS3: "Press the “Generate My Lesson Plan” button. The complete lesson plan will appear right below the form. Read through every section from top to bottom.",
    infoS4: "Edit if needed: click any text inside the document to change it directly, for example to adapt an activity or a question to your classroom.",
    infoS5: "Save your result: press “Save” to keep it in your browser history, “Copy” to copy the whole document, “Download (.md)” to download it as a text file, or “Print / PDF” to print it. Saved plans can be reopened anytime from the “Saved lesson plans” section.",
    infoNote: "Important: the generated document is an automatic draft. Teachers must review and adapt it before using it in class, because only the teacher truly understands their classroom. RPP AI does not replace a teacher's professional judgment. It only speeds up administrative work so teachers have more time to teach.",
    subject: "Subject", grade: "Grade", topic: "Topic", topicPh: "e.g. Descriptive Text",
    country: "Country",
    time: "Time Allocation", semester: "Semester", teacher: "Teacher Name (optional)", teacherPh: "e.g. Ikbal Septian, M.Pd.",
    school: "School Name (optional)", schoolPh: "e.g. Baturaja Junior High School",
    gen: "Generate My Lesson Plan", sample: "Try an example", hint: "Every section of the result is editable. Click the text and change it.",
    save: "Save", copy: "Copy", dl: "Download (.md)", print: "Print / PDF",
    saved: "Saved ✓",
    exportTitle: "Preview & Export Document",
    exportSub: "This is how the lesson plan will look when copied, downloaded, or printed. Check it first, then pick one.",
    exportClose: "Close",
    exportCopied: "Copied ✓. Paste it anywhere (Ctrl+V).",
    exportDownloaded: "The .md file downloaded ✓",
    exportPrintHint: "Press Ctrl+P (Windows) or Cmd+P (Mac), then choose “Save as PDF”.",
    note: "Automatic draft. Review and adapt before teaching.",
    how: "How it works", howSub: "Three steps from topic to ready document.",
    hist: "Saved lesson plans", histSub: "Saved in your browser (localStorage).",
    emptyHist: "No saved plans yet. Create one, then press \"Save\".",
    sem1: "Semester 1", sem2: "Semester 2", jp: "period",
    step1t: "Fill in the need", step1x: "Pick the subject and grade, type the topic. RPP AI maps the stage and the matching learning standards.",
    step2t: "Draft assembled", step2x: "A complete lesson plan: standards, objectives, sequence, learner profile, procedure, assessment, rubric, learning criteria (KKTP), semester program, teaching journal, student worksheet and teacher key, quiz + key.",
    step3t: "Teacher decides", step3x: "Edit any section right on the page, save, copy, download, or print to PDF. AI drafts, the teacher stays in charge.",
    footer: "Built for SLAY HACKS 2026. Drafts come from a structured curriculum knowledge base (no API key); teachers must review and adapt before use.",
    errTopic: "Type the topic first, e.g. Descriptive Text",
    confirmNew: "The document that is open will be rebuilt and your edits on the page will be lost. Continue?",
    confirmMode: "Switching the language rebuilds the document in the other language and your edits on the page will be lost. Continue?",
    confirmDelete: "Delete this lesson plan from the history?",
    copyFailed: "Could not copy automatically. Press and hold the document, then choose Copy.",
    saveFailed: "Could not save to history. The browser refused storage (private mode or full). Download the .md as a backup.",
    meetings: "Meetings",
    model: "Learning model",
    modelPBL: "PBL - Problem-Based Learning",
    modelPjBL: "PjBL - Project-Based Learning",
    modelDiscovery: "Discovery Learning",
    modelInquiry: "Inquiry Learning",
    qCount: "Number of questions",
    qType: "Question type",
    qMc: "Multiple choice",
    qShort: "Short answer",
    qEssay: "Essay",
    qMixed: "Mixed",
    share: "Share",
    docx: "Download (.docx)",
    exportDocxDownloaded: "The .docx file downloaded ✓",
    sharedOk: "Shared ✓",
    draftRestored: "Draft restored",
    discardDraft: "Discard draft",
    histSearchPh: "Search history (topic, subject, grade)...",
    clearHist: "Delete all",
    confirmClearHist: "Delete all saved lesson plans? This cannot be undone.",
    histDropped: "History full (max 20): the oldest plan was removed.",
    histEmptySearch: "No saved plans match your search."
  }
};

/* ================= LOKALISASI UI PER NEGARA ================= */
/* UIL[code]: seluruh string UI dalam bahasa utama negara itu. id/us/au memakai
   tabel UI.id / UI.en yang sudah ada; bahasa lain diterjemahkan penuh, kecuali
   Khmer (kh): label pendek berbahasa Khmer, teks panjang memakai fallback
   bahasa Inggris yang jujur (ditandai "FALLBACK EN" di bawah) karena
   terjemahan panjang Khmer tidak dapat diverifikasi dengan yakin. */
const UIL = {
  id: { ...UI.id, lang: "id", dir: "ltr", locale: "id-ID",
    title: "RPP AI: Generator Modul Ajar Kurikulum Merdeka",
    schoolWord: "Sekolah", openBtn: "Buka", delBtn: "Hapus",
    confirmOk: "Ya, lanjutkan", confirmCancel: "Batal", modelNone: "—",
    toggleNote: "Bahasa mengikuti negara yang dipilih. Toggle Indonesia–English hanya aktif saat negara = Indonesia.",
    gradeFmt: n => "Kelas " + n, jpFmt: n => n + " JP" },
  us: { ...UI.en, lang: "en", dir: "ltr", locale: "en-US",
    title: "RPP AI: Lesson Plan Generator",
    schoolWord: "School", openBtn: "Open", delBtn: "Delete",
    confirmOk: "Yes, continue", confirmCancel: "Cancel", modelNone: "—",
    toggleNote: "The language follows the selected country. The Indonesia–English toggle is only active when the country is Indonesia.",
    gradeFmt: n => "Grade " + n, jpFmt: n => n + (n === 1 ? " period" : " periods") },
  au: { ...UI.en, lang: "en-AU", dir: "ltr", locale: "en-AU",
    tagline: "Australian Curriculum lesson plans, made easy",
    hero: "A lesson plan before your coffee gets cold.",
    footer: "Built for SLAY HACKS 2026. Drafts come from a structured curriculum knowledge base (no API key); teachers must review and adapt before use.",
    title: "RPP AI: Lesson Plan Generator (Australia)",
    schoolWord: "School", openBtn: "Open", delBtn: "Delete",
    confirmOk: "Yes, continue", confirmCancel: "Cancel", modelNone: "—",
    toggleNote: "The language follows the selected country. The Indonesia–English toggle is only active when the country is Indonesia.",
    gradeFmt: n => "Year " + n, jpFmt: n => n + (n === 1 ? " period" : " periods") },
  de: {
    lang: "de", dir: "ltr", locale: "de-DE",
    title: "RPP AI: Generator für Unterrichtsentwürfe",
    hero: "Der Unterrichtsentwurf ist fertig, bevor Ihr Kaffee kalt wird.",
    heroSub: "Fach, Klasse und Thema eingeben. Ein vollständiger Unterrichtsentwurf entsteht in wenigen Sekunden.",
    tagline: "Unterrichtsentwürfe leicht gemacht",
    heroNote: "Kostenlos, keine Anmeldung. Direkt bearbeiten, speichern und drucken.",
    heroAlt: "Illustration von fünf Lehrkräften in Uniform auf dem Schulhof",
    infoTitle: "Beschreibung und Verwendung von RPP AI",
    infoDesc1: "RPP AI ist eine kostenlose Web-App, die Lehrkräften hilft, in wenigen Sekunden einen vollständigen Unterrichtsentwurf zu erstellen. Fach und Klasse wählen, Thema eingeben — die App erstellt ein vollständiges Dokument mit Angaben zum Unterricht, Lernzielen, Phasen, Methoden, Medien, Bewertung und Aufgaben.",
    infoDesc2: "Alle erstellten Dokumente sind automatische Entwürfe aus einer strukturierten Wissensbasis, ohne API-Schlüssel und ohne Anmeldung. Jeder Abschnitt lässt sich direkt auf der Seite anklicken und bearbeiten. Gespeichertes bleibt nur in Ihrem eigenen Browser und wird an keinen Server gesendet.",
    infoStepsTitle: "Anleitung",
    infoS1: "Wählen Sie zuerst das Land: Die Sprache der App folgt dem gewählten Land. Die Schaltfläche 🌙 wechselt zwischen dunkler und heller Ansicht.",
    infoS2: "Formular ausfüllen: Fach und Klasse (1–12) wählen, Thema eingeben, Stundenanzahl und Halbjahr festlegen, bei Bedarf Name der Lehrkraft und Schule ergänzen.",
    infoS3: "Auf „Unterrichtsentwurf erstellen“ klicken. Der vollständige Entwurf erscheint unter dem Formular. Bitte alle Abschnitte von oben nach unten prüfen.",
    infoS4: "Bei Bedarf bearbeiten: Klicken Sie auf einen beliebigen Text im Dokument, um ihn direkt zu ändern.",
    infoS5: "Ergebnis speichern: „Speichern“ legt den Entwurf im Verlauf des Browsers ab, „Kopieren“ kopiert das ganze Dokument, „Herunterladen (.md)“ lädt es als Textdatei, „Drucken / PDF“ druckt es. Gespeicherte Entwürfe lassen sich jederzeit unter „Gespeicherte Entwürfe“ wieder öffnen.",
    infoNote: "Wichtig: Das erstellte Dokument ist ein automatischer Entwurf. Lehrkräfte müssen ihn vor dem Einsatz im Unterricht prüfen und anpassen, denn nur sie kennen ihre Klasse wirklich. RPP AI ersetzt nicht das professionelle Urteil der Lehrkraft.",
    subject: "Fach", grade: "Klasse", topic: "Thema", topicPh: "z. B.: Beschreibungstexte",
    country: "Land",
    time: "Zeitumfang", semester: "Halbjahr", teacher: "Name der Lehrkraft (optional)", teacherPh: "z. B.: Ikbal Septian",
    school: "Name der Schule (optional)", schoolPh: "z. B.: Musterschule Baturaja",
    gen: "Unterrichtsentwurf erstellen", sample: "Beispiel ausprobieren", hint: "Alle Abschnitte des Ergebnisses lassen sich direkt bearbeiten. Klicken Sie auf den Text.",
    save: "Speichern", copy: "Kopieren", dl: "Herunterladen (.md)", print: "Drucken / PDF",
    saved: "Gespeichert ✓",
    exportTitle: "Vorschau & Export des Dokuments",
    exportSub: "So sieht der Entwurf beim Kopieren, Herunterladen oder Drucken aus. Bitte zuerst prüfen, dann wählen.",
    exportClose: "Schließen",
    exportCopied: "Kopiert ✓. Überall einfügen (Strg+V).",
    exportDownloaded: "Die .md-Datei wurde heruntergeladen ✓",
    exportPrintHint: "Drücken Sie Strg+P (Windows) oder Cmd+P (Mac) und wählen Sie dann „Als PDF speichern“.",
    note: "Automatischer Entwurf. Vor dem Einsatz im Unterricht prüfen und anpassen.",
    how: "So funktioniert es", howSub: "In drei Schritten vom Thema zum fertigen Dokument.",
    hist: "Gespeicherte Entwürfe", histSub: "Im Browser gespeichert (localStorage).",
    emptyHist: "Noch keine Entwürfe gespeichert. Erstellen Sie einen und drücken Sie „Speichern“.",
    sem1: "1. Halbjahr", sem2: "2. Halbjahr", jp: "Std.",
    step1t: "Angaben ausfüllen", step1x: "Fach und Klasse wählen, Thema eingeben. RPP AI ordnet Phasen und Lernstandards zu.",
    step2t: "Entwurf erstellt", step2x: "Vollständiger Unterrichtsentwurf: Standards, Ziele, Ablauf, Bewertung, Rubrik, Arbeitsblätter, Aufgaben und Lösungen.",
    step3t: "Die Lehrkraft entscheidet", step3x: "Jeden Abschnitt direkt auf der Seite bearbeiten, speichern, kopieren, herunterladen oder als PDF drucken. Die KI entwirft, die Lehrkraft behält die Kontrolle.",
    footer: "Erstellt für SLAY HACKS 2026. Entwürfe stammen aus einer strukturierten Wissensbasis (ohne API-Schlüssel); Lehrkräfte müssen sie vor dem Einsatz prüfen und anpassen.",
    errTopic: "Bitte zuerst das Thema eingeben, z. B.: Beschreibungstexte",
    confirmNew: "Das geöffnete Dokument wird neu erstellt und Ihre Bearbeitungen auf der Seite gehen verloren. Fortfahren?",
    confirmMode: "Der Sprachwechsel erstellt das Dokument in der anderen Sprache neu und Ihre Bearbeitungen auf der Seite gehen verloren. Fortfahren?",
    confirmDelete: "Diesen Entwurf aus dem Verlauf löschen?",
    copyFailed: "Automatisches Kopieren fehlgeschlagen. Halten Sie das Dokument gedrückt und wählen Sie Kopieren.",
    saveFailed: "Der Verlauf konnte nicht gespeichert werden. Der Browser hat die Speicherung verweigert (privater Modus oder Speicher voll). Laden Sie die .md-Datei als Sicherung herunter.",
    meetings: "Sitzungen",
    model: "Unterrichtsmodell",
    modelPBL: "Problembasiertes Lernen",
    modelPjBL: "Projektunterricht",
    modelDiscovery: "Entdeckendes Lernen",
    modelInquiry: "Forschendes Lernen",
    qCount: "Anzahl der Aufgaben",
    qType: "Aufgabentyp",
    qMc: "Multiple Choice",
    qShort: "Kurzantwort",
    qEssay: "Aufsatz",
    qMixed: "Gemischt",
    share: "Teilen",
    docx: "Herunterladen (.docx)",
    exportDocxDownloaded: "Die .docx-Datei wurde heruntergeladen ✓",
    sharedOk: "Geteilt ✓",
    draftRestored: "Entwurf wiederhergestellt",
    discardDraft: "Entwurf verwerfen",
    histSearchPh: "Verlauf suchen (Thema, Fach, Klasse)...",
    clearHist: "Alle löschen",
    confirmClearHist: "Alle gespeicherten Entwürfe löschen? Dies kann nicht rückgängig gemacht werden.",
    histDropped: "Verlauf voll (max. 20): Der älteste Entwurf wurde gelöscht.",
    histEmptySearch: "Keine gespeicherten Entwürfe passen zur Suche.",
    toggleNote: "Die Sprache folgt dem gewählten Land. Der Indonesia–English-Schalter ist nur aktiv, wenn das Land Indonesien ist.",
    schoolWord: "Schule", openBtn: "Öffnen", delBtn: "Löschen",
    confirmOk: "Ja, fortfahren", confirmCancel: "Abbrechen", modelNone: "Kein Modell",
    gradeFmt: n => "Klasse " + n, jpFmt: n => n + " Std." },
  fr: {
    lang: "fr", dir: "ltr", locale: "fr-FR",
    title: "RPP AI : Générateur de fiches de préparation",
    hero: "Une fiche de préparation prête avant que votre café refroidisse.",
    heroSub: "Saisissez la discipline, le niveau et le sujet. Une fiche complète est prête en quelques secondes.",
    tagline: "Des fiches de préparation sans complication",
    heroNote: "Gratuit, sans inscription. Modifiez, enregistrez et imprimez directement.",
    heroAlt: "Illustration de cinq enseignants en uniforme dans la cour de l'école",
    infoTitle: "Description et utilisation de RPP AI",
    infoDesc1: "RPP AI est une application web gratuite qui aide les enseignants à rédiger une fiche de préparation complète en quelques secondes. Choisissez la discipline et le niveau, saisissez le sujet — l'application assemble un document complet : objectifs, phases, méthodes, supports, évaluation et exercices.",
    infoDesc2: "Tous les documents générés sont des brouillons automatiques issus d'une base de connaissances structurée, sans clé API ni inscription. Chaque partie peut être cliquée et modifiée directement sur la page. Ce qui est enregistré reste dans votre propre navigateur et n'est envoyé à aucun serveur.",
    infoStepsTitle: "Mode d'emploi",
    infoS1: "Choisissez d'abord le pays : la langue de l'application suit le pays choisi. Le bouton 🌙 bascule entre l'affichage sombre et clair.",
    infoS2: "Remplissez le formulaire : choisissez la discipline et le niveau (1 à 12), saisissez le sujet, réglez le nombre de séances et le semestre, puis ajoutez le nom de l'enseignant et de l'école si besoin.",
    infoS3: "Cliquez sur « Créer ma fiche ». La fiche complète apparaît sous le formulaire. Relisez chaque partie de haut en bas.",
    infoS4: "Modifiez si besoin : cliquez sur n'importe quel texte du document pour le changer directement.",
    infoS5: "Enregistrez le résultat : « Enregistrer » conserve la fiche dans l'historique du navigateur, « Copier » copie tout le document, « Télécharger (.md) » le télécharge en fichier texte, « Imprimer / PDF » l'imprime. Les fiches enregistrées se rouvrent à tout moment dans « Fiches enregistrées ».",
    infoNote: "Important : le document généré est un brouillon automatique. L'enseignant doit le relire et l'adapter avant de l'utiliser en classe, car lui seul connaît vraiment sa classe. RPP AI ne remplace pas le jugement professionnel de l'enseignant.",
    subject: "Discipline", grade: "Niveau", topic: "Sujet", topicPh: "ex. : Texte descriptif",
    country: "Pays",
    time: "Durée", semester: "Semestre", teacher: "Nom de l'enseignant(e) (facultatif)", teacherPh: "ex. : Ikbal Septian",
    school: "Nom de l'école (facultatif)", schoolPh: "ex. : Collège de Baturaja",
    gen: "Créer ma fiche", sample: "Essayer un exemple", hint: "Chaque partie du résultat est modifiable. Cliquez sur le texte pour le changer.",
    save: "Enregistrer", copy: "Copier", dl: "Télécharger (.md)", print: "Imprimer / PDF",
    saved: "Enregistré ✓",
    exportTitle: "Aperçu et export du document",
    exportSub: "Voici à quoi ressemblera la fiche une fois copiée, téléchargée ou imprimée. Vérifiez d'abord, puis choisissez.",
    exportClose: "Fermer",
    exportCopied: "Copié ✓. Collez où vous voulez (Ctrl+V).",
    exportDownloaded: "Le fichier .md a été téléchargé ✓",
    exportPrintHint: "Appuyez sur Ctrl+P (Windows) ou Cmd+P (Mac), puis choisissez « Enregistrer au format PDF ».",
    note: "Brouillon automatique. Relisez et adaptez avant d'enseigner.",
    how: "Comment ça marche", howSub: "Trois étapes du sujet au document prêt à l'emploi.",
    hist: "Fiches enregistrées", histSub: "Enregistrées dans votre navigateur (localStorage).",
    emptyHist: "Aucune fiche enregistrée. Créez-en une, puis appuyez sur « Enregistrer ».",
    sem1: "Semestre 1", sem2: "Semestre 2", jp: "séance",
    step1t: "Renseigner le besoin", step1x: "Choisissez la discipline et le niveau, saisissez le sujet. RPP AI associe les phases et les compétences visées.",
    step2t: "Brouillon assemblé", step2x: "Fiche complète : référentiels, objectifs, déroulement, évaluation, grille, fiche d'activités, exercices et corrigés.",
    step3t: "L'enseignant décide", step3x: "Modifiez n'importe quelle partie directement sur la page, enregistrez, copiez, téléchargez ou imprimez en PDF. L'IA rédige le brouillon, l'enseignant garde le contrôle.",
    footer: "Créé pour SLAY HACKS 2026. Les brouillons proviennent d'une base de connaissances structurée (sans clé API) ; les enseignants doivent les relire et les adapter avant utilisation.",
    errTopic: "Saisissez d'abord le sujet, ex. : Texte descriptif",
    confirmNew: "Le document ouvert sera recréé et vos modifications sur la page seront perdues. Continuer ?",
    confirmMode: "Changer de langue recrée le document dans l'autre langue et vos modifications sur la page seront perdues. Continuer ?",
    confirmDelete: "Supprimer cette fiche de l'historique ?",
    copyFailed: "La copie automatique a échoué. Appuyez longuement sur le document, puis choisissez Copier.",
    saveFailed: "Impossible d'enregistrer dans l'historique. Le navigateur a refusé l'enregistrement (mode privé ou espace plein). Téléchargez le .md en sauvegarde.",
    meetings: "Séances",
    model: "Modèle pédagogique",
    modelPBL: "Apprentissage par problèmes",
    modelPjBL: "Pédagogie de projet",
    modelDiscovery: "Apprentissage par découverte",
    modelInquiry: "Démarche d'investigation",
    qCount: "Nombre d'exercices",
    qType: "Type d'exercice",
    qMc: "Choix multiple",
    qShort: "Réponse courte",
    qEssay: "Rédaction",
    qMixed: "Mixte",
    share: "Partager",
    docx: "Télécharger (.docx)",
    exportDocxDownloaded: "Le fichier .docx a été téléchargé ✓",
    sharedOk: "Partagé ✓",
    draftRestored: "Brouillon restauré",
    discardDraft: "Abandonner le brouillon",
    histSearchPh: "Rechercher dans l'historique (sujet, discipline, niveau)...",
    clearHist: "Tout supprimer",
    confirmClearHist: "Supprimer toutes les fiches enregistrées ? Cette action est irréversible.",
    histDropped: "Historique plein (max. 20) : la fiche la plus ancienne a été supprimée.",
    histEmptySearch: "Aucune fiche enregistrée ne correspond à la recherche.",
    toggleNote: "La langue suit le pays choisi. Le basculeur Indonésie–English n'est actif que lorsque le pays est l'Indonésie.",
    schoolWord: "École", openBtn: "Ouvrir", delBtn: "Supprimer",
    confirmOk: "Oui, continuer", confirmCancel: "Annuler", modelNone: "Aucun modèle",
    gradeFmt: n => n + "e année", jpFmt: n => n + (n === 1 ? " séance" : " séances") },
  ru: {
    lang: "ru", dir: "ltr", locale: "ru-RU",
    title: "RPP AI: Конструктор технологических карт урока",
    hero: "Технологическая карта готова, пока ваш кофе не остыл.",
    heroSub: "Введите предмет, класс и тему. Полная технологическая карта будет готова за секунды.",
    tagline: "Технологические карты урока — легко и быстро",
    heroNote: "Бесплатно, без регистрации. Редактируйте, сохраняйте и печатайте сразу.",
    heroAlt: "Иллюстрация: пятеро учителей в форме во дворе школы",
    infoTitle: "Описание и использование RPP AI",
    infoDesc1: "RPP AI — бесплатное веб-приложение, которое помогает учителю за секунды составить полную технологическую карту урока. Выберите предмет и класс, введите тему — приложение соберёт полный документ: цели, этапы, методы, средства, оценивание и задания.",
    infoDesc2: "Все созданные документы — автоматические черновики из структурированной базы знаний, без ключа API и без регистрации. Каждый раздел можно нажать и отредактировать прямо на странице. Сохранённое хранится только в вашем браузере и никуда не отправляется.",
    infoStepsTitle: "Как пользоваться",
    infoS1: "Сначала выберите страну: язык приложения следует за выбранной страной. Кнопка 🌙 переключает тёмное и светлое оформление.",
    infoS2: "Заполните форму: выберите предмет и класс (1–12), введите тему, задайте число уроков и полугодие, при необходимости — имя учителя и школу.",
    infoS3: "Нажмите «Создать технологическую карту». Полная карта появится под формой. Проверьте каждый раздел сверху вниз.",
    infoS4: "При необходимости правьте: нажмите на любой текст в документе, чтобы изменить его прямо на странице.",
    infoS5: "Сохраните результат: «Сохранить» — в историю браузера, «Копировать» — копирует весь документ, «Скачать (.md)» — скачивает текстовый файл, «Печать / PDF» — печатает. Сохранённые карты можно в любой момент открыть в разделе «Сохранённые карты».",
    infoNote: "Важно: созданный документ — автоматический черновик. Учитель обязан проверить и адаптировать его перед уроком, ведь только он по-настоящему знает свой класс. RPP AI не заменяет профессиональное суждение учителя.",
    subject: "Предмет", grade: "Класс", topic: "Тема", topicPh: "напр.: Текст-описание",
    country: "Страна",
    time: "Время", semester: "Полугодие", teacher: "Имя учителя (необязательно)", teacherPh: "напр.: Икбал Септиан",
    school: "Название школы (необязательно)", schoolPh: "напр.: Школа № 1, Батураджа",
    gen: "Создать технологическую карту", sample: "Попробовать пример", hint: "Все разделы результата можно редактировать. Нажмите на текст и измените его.",
    save: "Сохранить", copy: "Копировать", dl: "Скачать (.md)", print: "Печать / PDF",
    saved: "Сохранено ✓",
    exportTitle: "Предпросмотр и экспорт документа",
    exportSub: "Так будет выглядеть карта при копировании, скачивании или печати. Сначала проверьте, затем выберите.",
    exportClose: "Закрыть",
    exportCopied: "Скопировано ✓. Вставьте куда угодно (Ctrl+V).",
    exportDownloaded: "Файл .md скачан ✓",
    exportPrintHint: "Нажмите Ctrl+P (Windows) или Cmd+P (Mac), затем выберите «Сохранить как PDF».",
    note: "Автоматический черновик. Проверьте и адаптируйте перед уроком.",
    how: "Как это работает", howSub: "Три шага от темы к готовому документу.",
    hist: "Сохранённые карты", histSub: "Хранятся в вашем браузере (localStorage).",
    emptyHist: "Пока нет сохранённых карт. Создайте одну и нажмите «Сохранить».",
    sem1: "1-е полугодие", sem2: "2-е полугодие", jp: "урок",
    step1t: "Заполнить данные", step1x: "Выберите предмет и класс, введите тему. RPP AI подберёт этапы и планируемые результаты.",
    step2t: "Черновик собран", step2x: "Полная технологическая карта: стандарты, цели, этапы, оценивание, критерии, рабочий лист, задания и ответы.",
    step3t: "Решает учитель", step3x: "Правьте любой раздел прямо на странице, сохраняйте, копируйте, скачивайте или печатайте в PDF. ИИ составляет черновик, учитель сохраняет контроль.",
    footer: "Сделано для SLAY HACKS 2026. Черновики — из структурированной базы знаний (без ключа API); учитель обязан проверить и адаптировать их перед использованием.",
    errTopic: "Сначала введите тему, напр.: Текст-описание",
    confirmNew: "Открытый документ будет создан заново, и ваши правки на странице будут потеряны. Продолжить?",
    confirmMode: "Смена языка создаст документ заново на другом языке, и ваши правки на странице будут потеряны. Продолжить?",
    confirmDelete: "Удалить эту карту из истории?",
    copyFailed: "Не удалось скопировать автоматически. Нажмите и удерживайте документ, затем выберите «Копировать».",
    saveFailed: "Не удалось сохранить в историю. Браузер отклонил сохранение (приватный режим или нет места). Скачайте .md как резервную копию.",
    meetings: "Занятия",
    model: "Модель обучения",
    modelPBL: "Проблемное обучение",
    modelPjBL: "Проектное обучение",
    modelDiscovery: "Урок «открытия» нового знания",
    modelInquiry: "Исследовательская деятельность",
    qCount: "Число заданий",
    qType: "Тип заданий",
    qMc: "С выбором ответа",
    qShort: "Краткий ответ",
    qEssay: "Развёрнутый ответ",
    qMixed: "Смешанный",
    share: "Поделиться",
    docx: "Скачать (.docx)",
    exportDocxDownloaded: "Файл .docx скачан ✓",
    sharedOk: "Отправлено ✓",
    draftRestored: "Черновик восстановлен",
    discardDraft: "Отбросить черновик",
    histSearchPh: "Поиск в истории (тема, предмет, класс)...",
    clearHist: "Удалить всё",
    confirmClearHist: "Удалить все сохранённые карты? Это действие нельзя отменить.",
    histDropped: "История полна (макс. 20): самая старая карта удалена.",
    histEmptySearch: "Нет сохранённых карт, подходящих под поиск.",
    toggleNote: "Язык следует за выбранной страной. Переключатель Индонезия–English активен только когда страна — Индонезия.",
    schoolWord: "Школа", openBtn: "Открыть", delBtn: "Удалить",
    confirmOk: "Да, продолжить", confirmCancel: "Отмена", modelNone: "Нет модели",
    gradeFmt: n => n + " класс", jpFmt: n => n + " ур." }
};
/* mode "en" (toggle ID-EN) memakai string Amerika Serikat */
UIL.en = UIL.us;

Object.assign(UIL, {
  ua: {
    lang: "uk", dir: "ltr", locale: "uk-UA",
    title: "RPP AI: Конструктор конспектів уроку",
    hero: "Конспект уроку готовий, поки ваша кава не охолола.",
    heroSub: "Введіть предмет, клас і тему. Повний конспект буде готовий за секунди.",
    tagline: "Конспекти уроків — легко і швидко",
    heroNote: "Безкоштовно, без реєстрації. Редагуйте, зберігайте і друкуйте одразу.",
    heroAlt: "Ілюстрація: п'ятеро вчителів у формі на шкільному подвір'ї",
    infoTitle: "Опис і використання RPP AI",
    infoDesc1: "RPP AI — безкоштовний вебзастосунок, який допомагає вчителю за секунди скласти повний конспект уроку. Оберіть предмет і клас, введіть тему — застосунок збере повний документ: цілі, етапи, методи, засоби, оцінювання та завдання.",
    infoDesc2: "Усі створені документи — автоматичні чернетки зі структурованої бази знань, без ключа API та без реєстрації. Кожен розділ можна натиснути й відредагувати просто на сторінці. Збережене лишається лише у вашому браузері й нікуди не надсилається.",
    infoStepsTitle: "Як користуватися",
    infoS1: "Спершу оберіть країну: мова застосунку слідує за обраною країною. Кнопка 🌙 перемикає темне та світле оформлення.",
    infoS2: "Заповніть форму: оберіть предмет і клас (1–12), введіть тему, задайте кількість уроків і семестр, за потреби — ім'я вчителя та школу.",
    infoS3: "Натисніть «Створити конспект». Повний конспект з'явиться під формою. Перевірте кожен розділ зверху вниз.",
    infoS4: "За потреби правте: натисніть на будь-який текст у документі, щоб змінити його просто на сторінці.",
    infoS5: "Збережіть результат: «Зберегти» — в історію браузера, «Копіювати» — копіює весь документ, «Завантажити (.md)» — завантажує текстовий файл, «Друк / PDF» — друкує. Збережені конспекти можна будь-коли відкрити в розділі «Збережені конспекти».",
    infoNote: "Важливо: створений документ — автоматична чернетка. Учитель має перевірити й адаптувати його перед уроком, адже лише він по-справжньому знає свій клас. RPP AI не замінює професійне судження вчителя.",
    subject: "Предмет", grade: "Клас", topic: "Тема", topicPh: "напр.: Текст-опис",
    country: "Країна",
    time: "Час", semester: "Семестр", teacher: "Ім'я вчителя (необов'язково)", teacherPh: "напр.: Ікбал Септіан",
    school: "Назва школи (необов'язково)", schoolPh: "напр.: Школа № 1, Батураджа",
    gen: "Створити конспект", sample: "Спробувати приклад", hint: "Усі розділи результату можна редагувати. Натисніть на текст і змініть його.",
    save: "Зберегти", copy: "Копіювати", dl: "Завантажити (.md)", print: "Друк / PDF",
    saved: "Збережено ✓",
    exportTitle: "Попередній перегляд та експорт документа",
    exportSub: "Так виглядатиме конспект після копіювання, завантаження чи друку. Спершу перевірте, потім оберіть.",
    exportClose: "Закрити",
    exportCopied: "Скопійовано ✓. Вставте куди завгодно (Ctrl+V).",
    exportDownloaded: "Файл .md завантажено ✓",
    exportPrintHint: "Натисніть Ctrl+P (Windows) або Cmd+P (Mac), потім оберіть «Зберегти як PDF».",
    note: "Автоматична чернетка. Перевірте й адаптуйте перед уроком.",
    how: "Як це працює", howSub: "Три кроки від теми до готового документа.",
    hist: "Збережені конспекти", histSub: "Зберігаються у вашому браузері (localStorage).",
    emptyHist: "Ще немає збережених конспектів. Створіть один і натисніть «Зберегти».",
    sem1: "Семестр 1", sem2: "Семестр 2", jp: "урок",
    step1t: "Заповнити дані", step1x: "Оберіть предмет і клас, введіть тему. RPP AI підбере етапи й очікувані результати.",
    step2t: "Чернетку зібрано", step2x: "Повний конспект: стандарти, цілі, етапи, оцінювання, критерії, робочий аркуш, завдання та відповіді.",
    step3t: "Вирішує вчитель", step3x: "Правте будь-який розділ просто на сторінці, зберігайте, копіюйте, завантажуйте або друкуйте у PDF. ШІ складає чернетку, вчитель зберігає контроль.",
    footer: "Створено для SLAY HACKS 2026. Чернетки — зі структурованої бази знань (без ключа API); учитель має перевірити й адаптувати їх перед використанням.",
    errTopic: "Спершу введіть тему, напр.: Текст-опис",
    confirmNew: "Відкритий документ буде створено заново, і ваші правки на сторінці буде втрачено. Продовжити?",
    confirmMode: "Зміна мови створить документ заново іншою мовою, і ваші правки на сторінці буде втрачено. Продовжити?",
    confirmDelete: "Видалити цей конспект з історії?",
    copyFailed: "Не вдалося скопіювати автоматично. Натисніть і утримуйте документ, потім оберіть «Копіювати».",
    saveFailed: "Не вдалося зберегти в історію. Браузер відхилив збереження (приватний режим або немає місця). Завантажте .md як резервну копію.",
    meetings: "Заняття",
    model: "Модель навчання",
    modelPBL: "Проблемне навчання",
    modelPjBL: "Проєктне навчання",
    modelDiscovery: "Навчання через відкриття",
    modelInquiry: "Дослідницьке навчання",
    qCount: "Кількість завдань",
    qType: "Тип завдань",
    qMc: "З вибором відповіді",
    qShort: "Коротка відповідь",
    qEssay: "Розгорнута відповідь",
    qMixed: "Змішаний",
    share: "Поділитися",
    docx: "Завантажити (.docx)",
    exportDocxDownloaded: "Файл .docx завантажено ✓",
    sharedOk: "Надіслано ✓",
    draftRestored: "Чернетку відновлено",
    discardDraft: "Відкинути чернетку",
    histSearchPh: "Пошук в історії (тема, предмет, клас)...",
    clearHist: "Видалити все",
    confirmClearHist: "Видалити всі збережені конспекти? Цю дію не можна скасувати.",
    histDropped: "Історія повна (макс. 20): найстаріший конспект видалено.",
    histEmptySearch: "Немає збережених конспектів, що відповідають пошуку.",
    toggleNote: "Мова слідує за обраною країною. Перемикач Індонезія–English активний, лише коли країна — Індонезія.",
    schoolWord: "Школа", openBtn: "Відкрити", delBtn: "Видалити",
    confirmOk: "Так, продовжити", confirmCancel: "Скасувати", modelNone: "Немає моделі",
    gradeFmt: n => n + " клас", jpFmt: n => n + " ур." },
  pl: {
    lang: "pl", dir: "ltr", locale: "pl-PL",
    title: "RPP AI: Generator konspektów lekcji",
    hero: "Konspekt gotowy, zanim kawa wystygnie.",
    heroSub: "Wpisz przedmiot, klasę i temat. Pełny konspekt powstaje w kilka sekund.",
    tagline: "Konspekty lekcji bez zbędnego zachodu",
    heroNote: "Za darmo, bez rejestracji. Od razu edytuj, zapisuj i drukuj.",
    heroAlt: "Ilustracja: pięcioro nauczycieli w mundurach na szkolnym dziedzińcu",
    infoTitle: "Opis i korzystanie z RPP AI",
    infoDesc1: "RPP AI to bezpłatna aplikacja internetowa, która pomaga nauczycielowi w kilka sekund ułożyć pełny konspekt lekcji. Wybierz przedmiot i klasę, wpisz temat — aplikacja zbuduje kompletny dokument: cele, przebieg, metody, środki, ocenianie i zadania.",
    infoDesc2: "Wszystkie utworzone dokumenty to automatyczne szkice ze strukturalnej bazy wiedzy, bez klucza API i bez rejestracji. Każdą część można kliknąć i edytować bezpośrednio na stronie. Zapisane treści pozostają tylko w Twojej przeglądarce i nie są wysyłane na żaden serwer.",
    infoStepsTitle: "Jak korzystać",
    infoS1: "Najpierw wybierz kraj: język aplikacji podąża za wybranym krajem. Przycisk 🌙 przełącza wygląd ciemny i jasny.",
    infoS2: "Wypełnij formularz: wybierz przedmiot i klasę (1–12), wpisz temat, ustaw liczbę godzin i semestr, w razie potrzeby dopisz nazwisko nauczyciela i szkołę.",
    infoS3: "Kliknij „Utwórz konspekt”. Pełny konspekt pojawi się pod formularzem. Sprawdź każdą część od góry do dołu.",
    infoS4: "W razie potrzeby popraw: kliknij dowolny tekst w dokumencie, aby zmienić go bezpośrednio.",
    infoS5: "Zapisz wynik: „Zapisz” odkłada konspekt w historii przeglądarki, „Kopiuj” kopiuje cały dokument, „Pobierz (.md)” pobiera plik tekstowy, „Drukuj / PDF” drukuje. Zapisane konspekty można w każdej chwili otworzyć w sekcji „Zapisane konspekty”.",
    infoNote: "Ważne: utworzony dokument to automatyczny szkic. Nauczyciel musi go sprawdzić i dostosować przed lekcją, bo tylko on naprawdę zna swoją klasę. RPP AI nie zastępuje profesjonalnego osądu nauczyciela.",
    subject: "Przedmiot", grade: "Klasa", topic: "Temat", topicPh: "np.: Tekst opisowy",
    country: "Kraj",
    time: "Czas", semester: "Semestr", teacher: "Nauczyciel (opcjonalnie)", teacherPh: "np.: Ikbal Septian",
    school: "Nazwa szkoły (opcjonalnie)", schoolPh: "np.: Szkoła Podstawowa nr 1 w Baturadży",
    gen: "Utwórz konspekt", sample: "Wypróbuj przykład", hint: "Każdą część wyniku można edytować. Kliknij tekst i zmień go.",
    save: "Zapisz", copy: "Kopiuj", dl: "Pobierz (.md)", print: "Drukuj / PDF",
    saved: "Zapisano ✓",
    exportTitle: "Podgląd i eksport dokumentu",
    exportSub: "Tak będzie wyglądał konspekt po skopiowaniu, pobraniu lub wydrukowaniu. Najpierw sprawdź, potem wybierz.",
    exportClose: "Zamknij",
    exportCopied: "Skopiowano ✓. Wklej gdziekolwiek (Ctrl+V).",
    exportDownloaded: "Plik .md został pobrany ✓",
    exportPrintHint: "Naciśnij Ctrl+P (Windows) lub Cmd+P (Mac), a następnie wybierz „Zapisz jako PDF”.",
    note: "Automatyczny szkic. Sprawdź i dostosuj przed lekcją.",
    how: "Jak to działa", howSub: "Trzy kroki od tematu do gotowego dokumentu.",
    hist: "Zapisane konspekty", histSub: "Zapisane w Twojej przeglądarce (localStorage).",
    emptyHist: "Brak zapisanych konspektów. Utwórz jeden i naciśnij „Zapisz”.",
    sem1: "Semestr 1", sem2: "Semestr 2", jp: "lekcja",
    step1t: "Wypełnij dane", step1x: "Wybierz przedmiot i klasę, wpisz temat. RPP AI dobierze przebieg i wymagania.",
    step2t: "Szkic gotowy", step2x: "Pełny konspekt: podstawa programowa, cele, przebieg, ocenianie, kryteria, karta pracy, zadania i odpowiedzi.",
    step3t: "Decyduje nauczyciel", step3x: "Edytuj dowolną część bezpośrednio na stronie, zapisuj, kopiuj, pobieraj lub drukuj do PDF. SI pisze szkic, nauczyciel zachowuje kontrolę.",
    footer: "Utworzono na SLAY HACKS 2026. Szkice pochodzą ze strukturalnej bazy wiedzy (bez klucza API); nauczyciele muszą je sprawdzić i dostosować przed użyciem.",
    errTopic: "Najpierw wpisz temat, np.: Tekst opisowy",
    confirmNew: "Otwarty dokument zostanie utworzony od nowa, a Twoje poprawki na stronie przepadną. Kontynuować?",
    confirmMode: "Zmiana języka utworzy dokument od nowa w innym języku, a Twoje poprawki na stronie przepadną. Kontynuować?",
    confirmDelete: "Usunąć ten konspekt z historii?",
    copyFailed: "Nie udało się skopiować automatycznie. Przytrzymaj dokument i wybierz Kopiuj.",
    saveFailed: "Nie udało się zapisać w historii. Przeglądarka odrzuciła zapis (tryb prywatny lub brak miejsca). Pobierz .md jako kopię zapasową.",
    meetings: "Zajęcia",
    model: "Model nauczania",
    modelPBL: "Nauczanie problemowe",
    modelPjBL: "Metoda projektu",
    modelDiscovery: "Nauczanie przez odkrywanie",
    modelInquiry: "Nauczanie badawcze",
    qCount: "Liczba zadań",
    qType: "Typ zadań",
    qMc: "Wielokrotnego wyboru",
    qShort: "Krótka odpowiedź",
    qEssay: "Wypracowanie",
    qMixed: "Mieszany",
    share: "Udostępnij",
    docx: "Pobierz (.docx)",
    exportDocxDownloaded: "Plik .docx został pobrany ✓",
    sharedOk: "Udostępniono ✓",
    draftRestored: "Szkic przywrócony",
    discardDraft: "Odrzuć szkic",
    histSearchPh: "Szukaj w historii (temat, przedmiot, klasa)...",
    clearHist: "Usuń wszystko",
    confirmClearHist: "Usunąć wszystkie zapisane konspekty? Tej czynności nie można cofnąć.",
    histDropped: "Historia pełna (maks. 20): najstarszy konspekt został usunięty.",
    histEmptySearch: "Brak zapisanych konspektów pasujących do wyszukiwania.",
    toggleNote: "Język podąża za wybranym krajem. Przełącznik Indonezja–English działa tylko, gdy krajem jest Indonezja.",
    schoolWord: "Szkoła", openBtn: "Otwórz", delBtn: "Usuń",
    confirmOk: "Tak, kontynuuj", confirmCancel: "Anuluj", modelNone: "Brak modelu",
    gradeFmt: n => "Klasa " + n, jpFmt: n => n + " lek." },
  my: {
    lang: "ms", dir: "ltr", locale: "ms-MY",
    title: "RPP AI: Penjana Rancangan Pengajaran Harian",
    hero: "RPH siap sebelum kopi anda sejuk.",
    heroSub: "Taip mata pelajaran, kelas dan topik. Rancangan Pengajaran Harian yang lengkap tersusun dalam beberapa saat.",
    tagline: "Rancangan Pengajaran Harian, terus siap tanpa susah",
    heroNote: "Percuma, tanpa daftar. Hasilnya boleh terus diedit, disimpan dan dicetak.",
    heroAlt: "Ilustrasi lima orang guru berpakaian seragam di halaman sekolah",
    infoTitle: "Penerangan dan Penggunaan RPP AI",
    infoDesc1: "RPP AI ialah aplikasi web percuma yang membantu guru menyediakan Rancangan Pengajaran Harian yang lengkap dalam beberapa saat. Pilih mata pelajaran dan kelas, taip topik — aplikasi akan menyusun dokumen lengkap: objektif, fasa, kaedah, bahan, pentaksiran dan soalan.",
    infoDesc2: "Semua dokumen yang dihasilkan ialah draf automatik daripada pangkalan pengetahuan berstruktur, tanpa kunci API atau pendaftaran. Setiap bahagian boleh diklik dan diedit terus di halaman. Hasil simpanan hanya tersimpan dalam pelayar anda sendiri dan tidak dihantar ke mana-mana pelayan.",
    infoStepsTitle: "Cara Penggunaan",
    infoS1: "Pilih negara dahulu: bahasa aplikasi mengikut negara yang dipilih. Tekan butang 🌙 untuk menukar paparan gelap atau cerah.",
    infoS2: "Isi borang: pilih mata pelajaran dan kelas (1–12), taip topik, tetapkan bilangan waktu dan semester, kemudian isi nama guru dan sekolah jika perlu.",
    infoS3: "Tekan butang “Hasilkan RPH”. Dokumen lengkap akan tersusun di bawah borang. Semak setiap bahagian dari atas ke bawah.",
    infoS4: "Edit jika perlu: klik mana-mana teks dalam dokumen untuk mengubahnya terus.",
    infoS5: "Simpan hasilnya: tekan “Simpan” untuk menyimpan ke dalam sejarah pelayar, “Salin” untuk menyalin seluruh dokumen, “Muat Turun (.md)” untuk memuat turun fail teks, atau “Cetak / PDF” untuk mencetak. RPH yang disimpan boleh dibuka semula bila-bila masa di bahagian “RPH tersimpan”.",
    infoNote: "Penting: dokumen yang dihasilkan ialah draf automatik. Guru wajib menyemak dan menyesuaikannya sebelum digunakan untuk mengajar, kerana hanya guru yang benar-benar memahami keadaan kelasnya. RPP AI tidak menggantikan pertimbangan profesional guru.",
    subject: "Mata Pelajaran", grade: "Kelas", topic: "Topik / Tajuk", topicPh: "cth: Teks Deskriptif",
    country: "Negara",
    time: "Peruntukan Masa", semester: "Semester", teacher: "Nama Guru (pilihan)", teacherPh: "cth: Ikbal Septian, S.Pd.",
    school: "Nama Sekolah (pilihan)", schoolPh: "cth: SK Baturaja",
    gen: "Hasilkan RPH", sample: "Cuba contoh", hint: "Semua bahagian hasil boleh diedit terus. Klik teksnya, kemudian ubah.",
    save: "Simpan", copy: "Salin", dl: "Muat Turun (.md)", print: "Cetak / PDF",
    saved: "Tersimpan ✓",
    exportTitle: "Pratonton & Eksport Dokumen",
    exportSub: "Inilah paparan RPH seperti yang akan disalin, dimuat turun atau dicetak. Semak dahulu, kemudian pilih salah satu.",
    exportClose: "Tutup",
    exportCopied: "Disalin ✓. Tampal di mana-mana (Ctrl+V).",
    exportDownloaded: "Fail .md telah dimuat turun ✓",
    exportPrintHint: "Tekan Ctrl+P (Windows) atau Cmd+P (Mac), kemudian pilih “Save as PDF”.",
    note: "Draf automatik. Semak dan sesuaikan sebelum digunakan untuk mengajar.",
    how: "Cara kerja", howSub: "Tiga langkah daripada topik kepada dokumen siap guna.",
    hist: "RPH tersimpan", histSub: "Tersimpan dalam pelayar anda (localStorage).",
    emptyHist: "Belum ada RPH tersimpan. Hasilkan satu, kemudian tekan “Simpan”.",
    sem1: "Semester 1", sem2: "Semester 2", jp: "JP",
    step1t: "Isi keperluan", step1x: "Pilih mata pelajaran dan kelas, taip topiknya. RPP AI memetakan fasa dan Standard Pembelajaran yang sesuai.",
    step2t: "Draf tersusun", step2x: "RPH lengkap tersusun: standard, objektif, langkah pengajaran, pentaksiran, rubrik, lembaran kerja, soalan + kunci.",
    step3t: "Guru yang memutuskan", step3x: "Edit mana-mana bahagian terus di halaman, simpan, salin, muat turun atau cetak ke PDF. AI menyusun draf, guru tetap memegang kawalan.",
    footer: "Dibina untuk SLAY HACKS 2026. Draf dihasilkan daripada pangkalan pengetahuan berstruktur (tanpa kunci API); guru wajib menyemak dan menyesuaikan sebelum digunakan.",
    errTopic: "Tulis topiknya dahulu, cth: Teks Deskriptif",
    confirmNew: "Dokumen yang sedang dibuka akan disusun semula dan suntingan anda di halaman akan hilang. Teruskan?",
    confirmMode: "Menukar bahasa akan menyusun semula dokumen dalam bahasa lain dan suntingan anda di halaman akan hilang. Teruskan?",
    confirmDelete: "Padam RPH ini daripada sejarah?",
    copyFailed: "Gagal menyalin secara automatik. Tekan lama dokumen, kemudian pilih Salin.",
    saveFailed: "Sejarah gagal disimpan. Pelayar menolak simpanan (mod privat atau ruang penuh). Muat turun .md sebagai sandaran.",
    meetings: "Pertemuan",
    model: "Model pengajaran",
    modelPBL: "Pembelajaran Berasaskan Masalah (PBM)",
    modelPjBL: "Pembelajaran Berasaskan Projek (PBP)",
    modelDiscovery: "Pembelajaran Penemuan",
    modelInquiry: "Pembelajaran Inkuiri",
    qCount: "Bilangan soalan",
    qType: "Jenis soalan",
    qMc: "Aneka pilihan",
    qShort: "Isian ringkas",
    qEssay: "Esei",
    qMixed: "Campuran",
    share: "Kongsi",
    docx: "Muat Turun (.docx)",
    exportDocxDownloaded: "Fail .docx telah dimuat turun ✓",
    sharedOk: "Dikongsi ✓",
    draftRestored: "Draf dipulihkan",
    discardDraft: "Buang draf",
    histSearchPh: "Cari sejarah (topik, mata pelajaran, kelas)...",
    clearHist: "Padam semua",
    confirmClearHist: "Padam semua RPH tersimpan? Tindakan ini tidak boleh dibatalkan.",
    histDropped: "Sejarah penuh (maks. 20): RPH paling lama dipadam.",
    histEmptySearch: "Tiada RPH yang sepadan dengan carian.",
    toggleNote: "Bahasa mengikut negara yang dipilih. Suis Indonesia–English hanya aktif apabila negara = Indonesia.",
    schoolWord: "Sekolah", openBtn: "Buka", delBtn: "Padam",
    confirmOk: "Ya, teruskan", confirmCancel: "Batal", modelNone: "Tiada model",
    gradeFmt: n => "Kelas " + n, jpFmt: n => n + " JP" },
  th: {
    lang: "th", dir: "ltr", locale: "th-TH",
    title: "RPP AI: โปรแกรมสร้างแผนการจัดการเรียนรู้",
    hero: "แผนการจัดการเรียนรู้เสร็จก่อนกาแฟของคุณจะเย็น",
    heroSub: "พิมพ์วิชา ชั้นเรียน และหัวข้อ แผนการจัดการเรียนรู้ฉบับสมบูรณ์จะพร้อมในไม่กี่วินาที",
    tagline: "แผนการจัดการเรียนรู้ พร้อมใช้โดยไม่ยุ่งยาก",
    heroNote: "ฟรี ไม่ต้องสมัครสมาชิก แก้ไข บันทึก และพิมพ์ได้ทันที",
    heroAlt: "ภาพประกอบครูห้าคนในชุดเครื่องแบบที่สนามโรงเรียน",
    infoTitle: "คำอธิบายและการใช้งาน RPP AI",
    infoDesc1: "RPP AI เป็นเว็บแอปฟรีที่ช่วยให้ครูจัดทำแผนการจัดการเรียนรู้ฉบับสมบูรณ์ได้ในไม่กี่วินาที เลือกวิชาและชั้นเรียน พิมพ์หัวข้อ แอปจะจัดทำเอกสารฉบับสมบูรณ์ ทั้งวัตถุประสงค์ ขั้นตอน วิธีสอน สื่อ การวัดผล และแบบฝึกหัด",
    infoDesc2: "เอกสารทั้งหมดที่สร้างขึ้นเป็นร่างอัตโนมัติจากฐานความรู้ที่มีโครงสร้าง ไม่ต้องใช้คีย์ API และไม่ต้องสมัครสมาชิก ทุกส่วนสามารถคลิกและแก้ไขได้โดยตรงบนหน้าเว็บ สิ่งที่บันทึกไว้จะอยู่ในเบราว์เซอร์ของคุณเท่านั้น และจะไม่ถูกส่งไปที่เซิร์ฟเวอร์ใด",
    infoStepsTitle: "วิธีใช้งาน",
    infoS1: "เลือกประเทศก่อน: ภาษาของแอปจะเปลี่ยนตามประเทศที่เลือก กดปุ่ม 🌙 เพื่อสลับโหมดมืดหรือสว่าง",
    infoS2: "กรอกแบบฟอร์ม: เลือกวิชาและชั้นเรียน (1–12) พิมพ์หัวข้อ กำหนดจำนวนคาบและภาคเรียน จากนั้นกรอกชื่อครูและโรงเรียนหากต้องการ",
    infoS3: "กดปุ่ม “สร้างแผนการจัดการเรียนรู้” แผนฉบับสมบูรณ์จะปรากฏใต้แบบฟอร์ม โปรดตรวจสอบทุกส่วนจากบนลงล่าง",
    infoS4: "แก้ไขหากจำเป็น: คลิกข้อความใดก็ได้ในเอกสารเพื่อเปลี่ยนโดยตรง",
    infoS5: "บันทึกผลลัพธ์: กด “บันทึก” เพื่อเก็บไว้ในประวัติของเบราว์เซอร์ “คัดลอก” เพื่อคัดลอกเอกสารทั้งหมด “ดาวน์โหลด (.md)” เพื่อดาวน์โหลดเป็นไฟล์ข้อความ หรือ “พิมพ์ / PDF” เพื่อพิมพ์ แผนที่บันทึกไว้สามารถเปิดดูได้ทุกเมื่อในส่วน “แผนที่บันทึกไว้”",
    infoNote: "สำคัญ: เอกสารที่สร้างขึ้นเป็นร่างอัตโนมัติ ครูต้องตรวจสอบและปรับให้เหมาะสมก่อนนำไปใช้สอน เพราะมีเพียงครูเท่านั้นที่รู้จักห้องเรียนของตนอย่างแท้จริง RPP AI ไม่ได้มาแทนที่วิจารณญาณทางวิชาชีพของครู",
    subject: "วิชา", grade: "ชั้น", topic: "หัวข้อ", topicPh: "เช่น ข้อความบรรยาย",
    country: "ประเทศ",
    time: "เวลาที่จัดสรร", semester: "ภาคเรียน", teacher: "ชื่อครู (ไม่บังคับ)", teacherPh: "เช่น อิกบาล เซปเตียน",
    school: "ชื่อโรงเรียน (ไม่บังคับ)", schoolPh: "เช่น โรงเรียนบาตูราจา",
    gen: "สร้างแผนการจัดการเรียนรู้", sample: "ลองตัวอย่าง", hint: "ทุกส่วนของผลลัพธ์แก้ไขได้โดยตรง คลิกที่ข้อความแล้วเปลี่ยนได้เลย",
    save: "บันทึก", copy: "คัดลอก", dl: "ดาวน์โหลด (.md)", print: "พิมพ์ / PDF",
    saved: "บันทึกแล้ว ✓",
    exportTitle: "ดูตัวอย่างและส่งออกเอกสาร",
    exportSub: "นี่คือหน้าตาของแผนเมื่อคัดลอก ดาวน์โหลด หรือพิมพ์ โปรดตรวจสอบก่อน แล้วเลือกอย่างใดอย่างหนึ่ง",
    exportClose: "ปิด",
    exportCopied: "คัดลอกแล้ว ✓ วางได้ทุกที่ (Ctrl+V)",
    exportDownloaded: "ดาวน์โหลดไฟล์ .md แล้ว ✓",
    exportPrintHint: "กด Ctrl+P (Windows) หรือ Cmd+P (Mac) แล้วเลือก “Save as PDF”",
    note: "ร่างอัตโนมัติ โปรดตรวจสอบและปรับก่อนนำไปใช้สอน",
    how: "วิธีทำงาน", howSub: "สามขั้นตอนจากหัวข้อสู่เอกสารพร้อมใช้",
    hist: "แผนที่บันทึกไว้", histSub: "บันทึกไว้ในเบราว์เซอร์ของคุณ (localStorage)",
    emptyHist: "ยังไม่มีแผนที่บันทึกไว้ สร้างขึ้นมาหนึ่งแผน แล้วกด “บันทึก”",
    sem1: "ภาคเรียนที่ 1", sem2: "ภาคเรียนที่ 2", jp: "คาบ",
    step1t: "กรอกข้อมูลที่ต้องการ", step1x: "เลือกวิชาและชั้นเรียน พิมพ์หัวข้อ RPP AI จะจับคู่ขั้นตอนและมาตรฐานการเรียนรู้ที่เหมาะสม",
    step2t: "ร่างพร้อมแล้ว", step2x: "แผนฉบับสมบูรณ์: มาตรฐาน วัตถุประสงค์ ขั้นตอนการสอน การวัดผล เกณฑ์การให้คะแนน ใบงาน แบบฝึกหัดและเฉลย",
    step3t: "ครูเป็นผู้ตัดสินใจ", step3x: "แก้ไขส่วนใดก็ได้โดยตรงบนหน้าเว็บ บันทึก คัดลอก ดาวน์โหลด หรือพิมพ์เป็น PDF AI ร่างเอกสาร ครูยังคงเป็นผู้ควบคุม",
    footer: "สร้างขึ้นสำหรับ SLAY HACKS 2026 ร่างมาจากฐานความรู้ที่มีโครงสร้าง (ไม่ใช้คีย์ API) ครูต้องตรวจสอบและปรับก่อนนำไปใช้",
    errTopic: "กรุณาพิมพ์หัวข้อก่อน เช่น ข้อความบรรยาย",
    confirmNew: "เอกสารที่เปิดอยู่จะถูกสร้างใหม่ และการแก้ไขของคุณบนหน้านี้จะหายไป ดำเนินการต่อหรือไม่?",
    confirmMode: "การเปลี่ยนภาษาจะสร้างเอกสารใหม่ในอีกภาษาหนึ่ง และการแก้ไขของคุณบนหน้านี้จะหายไป ดำเนินการต่อหรือไม่?",
    confirmDelete: "ลบแผนนี้ออกจากประวัติหรือไม่?",
    copyFailed: "คัดลอกอัตโนมัติไม่สำเร็จ กดค้างที่เอกสาร แล้วเลือก คัดลอก",
    saveFailed: "บันทึกประวัติไม่สำเร็จ เบราว์เซอร์ปฏิเสธการบันทึก (โหมดส่วนตัวหรือพื้นที่เต็ม) โปรดดาวน์โหลด .md ไว้เป็นข้อมูลสำรอง",
    meetings: "ครั้ง",
    model: "รูปแบบการเรียนรู้",
    modelPBL: "การเรียนรู้โดยใช้ปัญหาเป็นฐาน (PBL)",
    modelPjBL: "การเรียนรู้โดยใช้โครงงานเป็นฐาน",
    modelDiscovery: "การเรียนรู้จากการค้นพบ",
    modelInquiry: "การสืบเสาะหาความรู้ (5E)",
    qCount: "จำนวนข้อ",
    qType: "ประเภทข้อสอบ",
    qMc: "ปรนัย",
    qShort: "เติมคำตอบสั้น",
    qEssay: "อัตนัย",
    qMixed: "ผสม",
    share: "แชร์",
    docx: "ดาวน์โหลด (.docx)",
    exportDocxDownloaded: "ดาวน์โหลดไฟล์ .docx แล้ว ✓",
    sharedOk: "แชร์แล้ว ✓",
    draftRestored: "กู้คืนร่างแล้ว",
    discardDraft: "ทิ้งร่าง",
    histSearchPh: "ค้นหาประวัติ (หัวข้อ วิชา ชั้น)...",
    clearHist: "ลบทั้งหมด",
    confirmClearHist: "ลบแผนที่บันทึกไว้ทั้งหมดหรือไม่? การกระทำนี้ไม่สามารถยกเลิกได้",
    histDropped: "ประวัติเต็ม (สูงสุด 20): แผนที่เก่าที่สุดถูกลบ",
    histEmptySearch: "ไม่มีแผนที่บันทึกไว้ตรงกับการค้นหา",
    toggleNote: "ภาษาจะเปลี่ยนตามประเทศที่เลือก สวิตช์ Indonesia–English จะใช้งานได้เฉพาะเมื่อประเทศคืออินโดนีเซียเท่านั้น",
    schoolWord: "โรงเรียน", openBtn: "เปิด", delBtn: "ลบ",
    confirmOk: "ใช่ ดำเนินการต่อ", confirmCancel: "ยกเลิก", modelNone: "ไม่มีรูปแบบ",
    gradeFmt: n => "ชั้น " + n, jpFmt: n => n + " คาบ" },
  jp: {
    lang: "ja", dir: "ltr", locale: "ja-JP",
    title: "RPP AI：学習指導案ジェネレーター",
    hero: "コーヒーが冷める前に、指導案が完成します。",
    heroSub: "教科、学年、単元を入力するだけ。完全な学習指導案が数秒で出来上がります。",
    tagline: "学習指導案づくりを、面倒なく",
    heroNote: "無料、登録不要。そのまま編集・保存・印刷できます。",
    heroAlt: "制服姿の5人の教師が校庭に立つイラスト",
    infoTitle: "RPP AIの説明と使い方",
    infoDesc1: "RPP AIは、教師が数秒で完全な学習指導案を作成できる無料のウェブアプリです。教科と学年を選び、単元を入力するだけで、目標、展開、方法、教材、評価、課題まで含む完全な文書が作成されます。",
    infoDesc2: "生成される文書はすべて、構造化された知識ベースから作られる自動の下書きで、APIキーや登録は不要です。各項目はページ上でクリックして直接編集できます。保存した内容はご自身のブラウザ内にのみ保存され、サーバーには送信されません。",
    infoStepsTitle: "使い方",
    infoS1: "まず国を選んでください。アプリの言語は選んだ国に合わせ変わります。🌙ボタンでダーク／ライト表示を切り替えます。",
    infoS2: "フォームに入力します。教科と学年（1〜12年）を選び、単元を入力し、授業時間数と学期を設定し、必要に応じて指導者名と学校名を入力します。",
    infoS3: "「指導案を作成する」を押します。完全な指導案がフォームの下に表示されます。上から下まで各項目を確認してください。",
    infoS4: "必要に応じて編集します。文書内の任意のテキストをクリックして直接変更できます。",
    infoS5: "結果を保存します。「保存」でブラウザの履歴に保存、「コピー」で文書全体をコピー、「ダウンロード（.md）」でテキストファイルとして保存、「印刷／PDF」で印刷します。保存した指導案は「保存した指導案」からいつでも開けます。",
    infoNote: "重要：生成される文書は自動の下書きです。授業で使う前に、教師が必ず確認し、調整してください。自分の学級を本当に知っているのは教師だけです。RPP AIは教師の専門的な判断に代わるものではありません。",
    subject: "教科", grade: "学年", topic: "単元", topicPh: "例：説明文",
    country: "国",
    time: "時間配当", semester: "学期", teacher: "指導者名（任意）", teacherPh: "例：イクバル・セプティアン",
    school: "学校名（任意）", schoolPh: "例：バトゥラジャ中学校",
    gen: "指導案を作成する", sample: "例を試す", hint: "結果のすべての項目を直接編集できます。テキストをクリックして変更してください。",
    save: "保存", copy: "コピー", dl: "ダウンロード（.md）", print: "印刷／PDF",
    saved: "保存しました ✓",
    exportTitle: "文書のプレビューと書き出し",
    exportSub: "コピー、ダウンロード、印刷したときの指導案の見た目です。まず確認してから選択してください。",
    exportClose: "閉じる",
    exportCopied: "コピーしました ✓。どこにでも貼り付けられます（Ctrl+V）。",
    exportDownloaded: ".mdファイルをダウンロードしました ✓",
    exportPrintHint: "Ctrl+P（Windows）またはCmd+P（Mac）を押し、「PDFとして保存」を選択してください。",
    note: "自動の下書きです。授業で使う前に確認し、調整してください。",
    how: "使い方", howSub: "単元から完成文書まで3ステップ。",
    hist: "保存した指導案", histSub: "ブラウザに保存されています（localStorage）。",
    emptyHist: "保存した指導案はまだありません。1つ作成して「保存」を押してください。",
    sem1: "前期", sem2: "後期", jp: "時間",
    step1t: "必要事項を入力", step1x: "教科と学年を選び、単元を入力します。RPP AIが段階と学習内容を対応づけます。",
    step2t: "下書きが完成", step2x: "完全な指導案：目標、展開、評価、評価規準、ワークシート、課題と解答。",
    step3t: "決めるのは教師", step3x: "どの項目もページ上で直接編集し、保存、コピー、ダウンロード、PDF印刷ができます。AIが下書きを作り、教師が主導権を持ちます。",
    footer: "SLAY HACKS 2026のために作成。下書きは構造化された知識ベースによるもの（APIキー不要）。使う前に教師が確認し、調整する必要があります。",
    errTopic: "まず単元を入力してください（例：説明文）。",
    confirmNew: "開いている文書が作り直され、ページ上の編集内容は失われます。続けますか？",
    confirmMode: "言語を切り替えると文書が他の言語で作り直され、ページ上の編集内容は失われます。続けますか？",
    confirmDelete: "この指導案を履歴から削除しますか？",
    copyFailed: "自動コピーに失敗しました。文書を長押しして「コピー」を選択してください。",
    saveFailed: "履歴に保存できませんでした。ブラウザが保存を拒否しました（プライベートモードまたは容量不足）。バックアップとして.mdをダウンロードしてください。",
    meetings: "授業回数",
    model: "学習モデル",
    modelPBL: "課題解決型学習",
    modelPjBL: "プロジェクト学習",
    modelDiscovery: "発見学習",
    modelInquiry: "探究的な学習",
    qCount: "問題数",
    qType: "問題の種類",
    qMc: "選択式",
    qShort: "短答式",
    qEssay: "記述式",
    qMixed: "混合",
    share: "共有",
    docx: "ダウンロード（.docx）",
    exportDocxDownloaded: ".docxファイルをダウンロードしました ✓",
    sharedOk: "共有しました ✓",
    draftRestored: "下書きを復元しました",
    discardDraft: "下書きを破棄",
    histSearchPh: "履歴を検索（単元、教科、学年）...",
    clearHist: "すべて削除",
    confirmClearHist: "保存した指導案をすべて削除しますか？この操作は取り消せません。",
    histDropped: "履歴がいっぱいです（最大20件）：最も古い指導案が削除されました。",
    histEmptySearch: "検索に合う保存済み指導案はありません。",
    toggleNote: "言語は選んだ国に合わせ変わります。インドネシア語–英語の切り替えは、国がインドネシアの場合のみ有効です。",
    schoolWord: "学校", openBtn: "開く", delBtn: "削除",
    confirmOk: "はい、続ける", confirmCancel: "キャンセル", modelNone: "モデルなし",
    gradeFmt: n => n + "年", jpFmt: n => n + "時間" }
});

Object.assign(UIL, {
  vn: {
    lang: "vi", dir: "ltr", locale: "vi-VN",
    title: "RPP AI: Trình tạo Kế hoạch bài dạy",
    hero: "Kế hoạch bài dạy xong trước khi cà phê của bạn nguội.",
    heroSub: "Nhập môn học, lớp và chủ đề. Một kế hoạch bài dạy đầy đủ sẽ có trong vài giây.",
    tagline: "Kế hoạch bài dạy, xong ngay không rắc rối",
    heroNote: "Miễn phí, không cần đăng ký. Chỉnh sửa, lưu và in ngay.",
    heroAlt: "Minh họa năm giáo viên mặc đồng phục ở sân trường",
    infoTitle: "Mô tả và cách dùng RPP AI",
    infoDesc1: "RPP AI là ứng dụng web miễn phí giúp giáo viên soạn một kế hoạch bài dạy đầy đủ trong vài giây. Chọn môn học và lớp, nhập chủ đề — ứng dụng sẽ dựng một tài liệu đầy đủ: mục tiêu, các giai đoạn, phương pháp, phương tiện, đánh giá và bài tập.",
    infoDesc2: "Mọi tài liệu được tạo ra đều là bản nháp tự động từ một cơ sở tri thức có cấu trúc, không cần khóa API hay đăng ký. Mỗi phần đều có thể bấm và chỉnh sửa ngay trên trang. Nội dung đã lưu chỉ nằm trong trình duyệt của bạn và không được gửi tới máy chủ nào.",
    infoStepsTitle: "Cách dùng",
    infoS1: "Chọn quốc gia trước: ngôn ngữ của ứng dụng sẽ theo quốc gia đã chọn. Nút 🌙 chuyển đổi giao diện tối/sáng.",
    infoS2: "Điền biểu mẫu: chọn môn học và lớp (1–12), nhập chủ đề, đặt số tiết và học kỳ, rồi điền tên giáo viên và trường nếu cần.",
    infoS3: "Bấm “Tạo kế hoạch bài dạy”. Kế hoạch đầy đủ sẽ hiện ra dưới biểu mẫu. Hãy đọc từng phần từ trên xuống dưới.",
    infoS4: "Chỉnh sửa nếu cần: bấm vào bất kỳ đoạn văn nào trong tài liệu để thay đổi trực tiếp.",
    infoS5: "Lưu kết quả: bấm “Lưu” để giữ trong lịch sử trình duyệt, “Sao chép” để sao chép toàn bộ tài liệu, “Tải xuống (.md)” để tải file văn bản, hoặc “In / PDF” để in. Các kế hoạch đã lưu có thể mở lại bất cứ lúc nào trong mục “Kế hoạch đã lưu”.",
    infoNote: "Quan trọng: tài liệu được tạo ra là bản nháp tự động. Giáo viên phải xem lại và điều chỉnh trước khi dạy, vì chỉ giáo viên mới thực sự hiểu lớp học của mình. RPP AI không thay thế nhận định chuyên môn của giáo viên.",
    subject: "Môn học", grade: "Lớp", topic: "Chủ đề", topicPh: "vd: Văn miêu tả",
    country: "Quốc gia",
    time: "Thời lượng", semester: "Học kỳ", teacher: "Tên giáo viên (không bắt buộc)", teacherPh: "vd: Ikbal Septian",
    school: "Tên trường (không bắt buộc)", schoolPh: "vd: Trường THCS Baturaja",
    gen: "Tạo kế hoạch bài dạy", sample: "Thử ví dụ", hint: "Mọi phần của kết quả đều chỉnh sửa được. Bấm vào văn bản rồi thay đổi.",
    save: "Lưu", copy: "Sao chép", dl: "Tải xuống (.md)", print: "In / PDF",
    saved: "Đã lưu ✓",
    exportTitle: "Xem trước & Xuất tài liệu",
    exportSub: "Đây là hình thức kế hoạch sẽ có khi sao chép, tải xuống hoặc in. Hãy kiểm tra trước, rồi chọn một.",
    exportClose: "Đóng",
    exportCopied: "Đã sao chép ✓. Dán ở bất cứ đâu (Ctrl+V).",
    exportDownloaded: "Đã tải file .md ✓",
    exportPrintHint: "Bấm Ctrl+P (Windows) hoặc Cmd+P (Mac), rồi chọn “Save as PDF”.",
    note: "Bản nháp tự động. Hãy xem lại và điều chỉnh trước khi dạy.",
    how: "Cách hoạt động", howSub: "Ba bước từ chủ đề đến tài liệu sẵn sàng.",
    hist: "Kế hoạch đã lưu", histSub: "Lưu trong trình duyệt của bạn (localStorage).",
    emptyHist: "Chưa có kế hoạch nào được lưu. Hãy tạo một kế hoạch, rồi bấm “Lưu”.",
    sem1: "Học kỳ 1", sem2: "Học kỳ 2", jp: "tiết",
    step1t: "Điền nhu cầu", step1x: "Chọn môn học và lớp, nhập chủ đề. RPP AI sẽ gắn giai đoạn và chuẩn đầu ra phù hợp.",
    step2t: "Bản nháp đã dựng", step2x: "Kế hoạch đầy đủ: chuẩn, mục tiêu, tiến trình, đánh giá, rubric, phiếu học tập, bài tập + đáp án.",
    step3t: "Giáo viên quyết định", step3x: "Chỉnh sửa bất kỳ phần nào ngay trên trang, lưu, sao chép, tải xuống hoặc in ra PDF. AI soạn nháp, giáo viên giữ quyền quyết định.",
    footer: "Được tạo cho SLAY HACKS 2026. Bản nháp từ cơ sở tri thức có cấu trúc (không cần khóa API); giáo viên phải xem lại và điều chỉnh trước khi dùng.",
    errTopic: "Hãy nhập chủ đề trước, vd: Văn miêu tả",
    confirmNew: "Tài liệu đang mở sẽ được dựng lại và các chỉnh sửa của bạn trên trang sẽ mất. Tiếp tục?",
    confirmMode: "Đổi ngôn ngữ sẽ dựng lại tài liệu bằng ngôn ngữ khác và các chỉnh sửa của bạn trên trang sẽ mất. Tiếp tục?",
    confirmDelete: "Xóa kế hoạch này khỏi lịch sử?",
    copyFailed: "Không sao chép tự động được. Hãy bấm giữ tài liệu, rồi chọn Sao chép.",
    saveFailed: "Không lưu được vào lịch sử. Trình duyệt từ chối lưu (chế độ riêng tư hoặc đầy bộ nhớ). Hãy tải .md làm bản sao lưu.",
    meetings: "Buổi học",
    model: "Mô hình dạy học",
    modelPBL: "Dạy học theo vấn đề",
    modelPjBL: "Dạy học theo dự án",
    modelDiscovery: "Dạy học khám phá",
    modelInquiry: "Dạy học tìm tòi — nghiên cứu",
    qCount: "Số câu hỏi",
    qType: "Loại câu hỏi",
    qMc: "Trắc nghiệm",
    qShort: "Trả lời ngắn",
    qEssay: "Tự luận",
    qMixed: "Hỗn hợp",
    share: "Chia sẻ",
    docx: "Tải xuống (.docx)",
    exportDocxDownloaded: "Đã tải file .docx ✓",
    sharedOk: "Đã chia sẻ ✓",
    draftRestored: "Đã khôi phục bản nháp",
    discardDraft: "Hủy bản nháp",
    histSearchPh: "Tìm trong lịch sử (chủ đề, môn học, lớp)...",
    clearHist: "Xóa tất cả",
    confirmClearHist: "Xóa tất cả kế hoạch đã lưu? Hành động này không thể hoàn tác.",
    histDropped: "Lịch sử đầy (tối đa 20): kế hoạch cũ nhất đã bị xóa.",
    histEmptySearch: "Không có kế hoạch nào đã lưu khớp với tìm kiếm.",
    toggleNote: "Ngôn ngữ theo quốc gia đã chọn. Nút chuyển Indonesia–English chỉ hoạt động khi quốc gia là Indonesia.",
    schoolWord: "Trường", openBtn: "Mở", delBtn: "Xóa",
    confirmOk: "Có, tiếp tục", confirmCancel: "Hủy", modelNone: "Không có mô hình",
    gradeFmt: n => "Lớp " + n, jpFmt: n => n + " tiết" },
  cn: {
    lang: "zh", dir: "ltr", locale: "zh-CN",
    title: "RPP AI：教案生成器",
    hero: "咖啡还没凉，教案就写好了。",
    heroSub: "输入学科、年级和课题，几秒钟就能得到一份完整的教案。",
    tagline: "教案编写，轻松搞定",
    heroNote: "免费，无需注册。可直接编辑、保存和打印。",
    heroAlt: "五位身穿制服的教师站在校园里的插图",
    infoTitle: "RPP AI 简介与使用方法",
    infoDesc1: "RPP AI 是一款免费的网页应用，帮助教师在几秒钟内编写一份完整的教案。选择学科和年级，输入课题，应用就会生成一份完整文档：教学目标、教学环节、教学方法、教学资源、评价与练习。",
    infoDesc2: "所有生成的文档都是基于结构化知识库自动生成的草稿，无需 API 密钥，无需注册。每一部分都可以直接在页面上点击编辑。保存的内容只保存在您自己的浏览器中，不会发送到任何服务器。",
    infoStepsTitle: "使用方法",
    infoS1: "先选择国家：应用语言会跟随所选国家。🌙 按钮可切换深色／浅色显示。",
    infoS2: "填写表单：选择学科和年级（1–12年级），输入课题，设置课时数和学期，如有需要填写教师姓名和学校名称。",
    infoS3: "点击“生成教案”。完整教案会显示在表单下方。请从上到下逐项检查。",
    infoS4: "如需修改：点击文档中的任意文字即可直接修改。",
    infoS5: "保存结果：点击“保存”存入浏览器历史记录，“复制”复制整份文档，“下载（.md）”下载为文本文件，“打印／PDF”打印。已保存的教案可随时在“已保存的教案”中重新打开。",
    infoNote: "重要提示：生成的文档是自动草稿。教师在使用前必须检查并调整，因为只有教师真正了解自己的班级。RPP AI 不能代替教师的专业判断。",
    subject: "学科", grade: "年级", topic: "课题", topicPh: "例如：描写文",
    country: "国家",
    time: "课时安排", semester: "学期", teacher: "授课教师（选填）", teacherPh: "例如：伊克巴尔·塞普蒂安",
    school: "学校名称（选填）", schoolPh: "例如：巴图拉贾第一中学",
    gen: "生成教案", sample: "试试示例", hint: "结果的每一部分都可以直接编辑。点击文字即可修改。",
    save: "保存", copy: "复制", dl: "下载（.md）", print: "打印／PDF",
    saved: "已保存 ✓",
    exportTitle: "文档预览与导出",
    exportSub: "这是教案在复制、下载或打印时的样子。请先检查，再选择。",
    exportClose: "关闭",
    exportCopied: "已复制 ✓。可粘贴到任何地方（Ctrl+V）。",
    exportDownloaded: ".md 文件已下载 ✓",
    exportPrintHint: "按 Ctrl+P（Windows）或 Cmd+P（Mac），然后选择“另存为 PDF”。",
    note: "自动草稿。使用前请检查并调整。",
    how: "使用流程", howSub: "从课题到成稿，只需三步。",
    hist: "已保存的教案", histSub: "保存在您的浏览器中（localStorage）。",
    emptyHist: "还没有保存的教案。请先生成一份，再点击“保存”。",
    sem1: "上学期", sem2: "下学期", jp: "课时",
    step1t: "填写需求", step1x: "选择学科和年级，输入课题。RPP AI 会匹配相应的教学环节与课程标准。",
    step2t: "草稿已生成", step2x: "完整教案：课程标准、教学目标、教学过程、评价、评分标准、学习单、练习与答案。",
    step3t: "教师做主", step3x: "直接在页面上编辑任何部分，保存、复制、下载或打印为 PDF。AI 负责起草，教师掌握主导权。",
    footer: "为 SLAY HACKS 2026 制作。草稿来自结构化知识库（无需 API 密钥）；教师使用前必须检查并调整。",
    errTopic: "请先输入课题，例如：描写文",
    confirmNew: "当前打开的文档将被重新生成，页面上的编辑内容将丢失。继续吗？",
    confirmMode: "切换语言将以另一种语言重新生成文档，页面上的编辑内容将丢失。继续吗？",
    confirmDelete: "从历史记录中删除这份教案吗？",
    copyFailed: "自动复制失败。请长按文档，然后选择“复制”。",
    saveFailed: "无法保存到历史记录。浏览器拒绝保存（隐私模式或空间已满）。请下载 .md 作为备份。",
    meetings: "课次",
    model: "教学模式",
    modelPBL: "问题导向学习",
    modelPjBL: "项目式学习",
    modelDiscovery: "发现学习",
    modelInquiry: "探究式学习",
    qCount: "题目数量",
    qType: "题目类型",
    qMc: "选择题",
    qShort: "填空／简答",
    qEssay: "论述题",
    qMixed: "混合",
    share: "分享",
    docx: "下载（.docx）",
    exportDocxDownloaded: ".docx 文件已下载 ✓",
    sharedOk: "已分享 ✓",
    draftRestored: "已恢复草稿",
    discardDraft: "放弃草稿",
    histSearchPh: "搜索历史记录（课题、学科、年级）...",
    clearHist: "全部删除",
    confirmClearHist: "删除所有已保存的教案吗？此操作无法撤销。",
    histDropped: "历史记录已满（最多 20 条）：最早的教案已被删除。",
    histEmptySearch: "没有与搜索匹配的已保存教案。",
    toggleNote: "语言跟随所选国家。只有当国家为印度尼西亚时，印尼语–英语切换才可用。",
    schoolWord: "学校", openBtn: "打开", delBtn: "删除",
    confirmOk: "是，继续", confirmCancel: "取消", modelNone: "无模式",
    gradeFmt: n => n + "年级", jpFmt: n => n + "课时" },
  kr: {
    lang: "ko", dir: "ltr", locale: "ko-KR",
    title: "RPP AI：수업 지도안 생성기",
    hero: "커피가 식기 전에 지도안이 완성됩니다.",
    heroSub: "교과, 학년, 단원을 입력하세요. 완전한 수업 지도안이 몇 초 만에 완성됩니다.",
    tagline: "수업 지도안 작성, 번거로움 없이",
    heroNote: "무료, 가입 불필요. 바로 편집하고 저장하고 인쇄할 수 있습니다.",
    heroAlt: "교복을 입은 다섯 명의 교사가 교정에 서 있는 일러스트",
    infoTitle: "RPP AI 설명 및 사용법",
    infoDesc1: "RPP AI는 교사가 몇 초 만에 완전한 수업 지도안을 작성할 수 있도록 돕는 무료 웹 앱입니다. 교과와 학년을 선택하고 단원을 입력하면 목표, 단계, 방법, 자료, 평가, 과제를 담은 완전한 문서가 만들어집니다.",
    infoDesc2: "생성되는 모든 문서는 구조화된 지식 기반에서 자동으로 만들어지는 초안으로, API 키나 가입이 필요 없습니다. 각 항목은 페이지에서 클릭하여 직접 편집할 수 있습니다. 저장한 내용은 본인의 브라우저에만 저장되며 어떤 서버로도 전송되지 않습니다.",
    infoStepsTitle: "사용법",
    infoS1: "먼저 국가를 선택하세요. 앱의 언어는 선택한 국가를 따릅니다. 🌙 버튼으로 다크／라이트 화면을 전환합니다.",
    infoS2: "양식을 작성하세요. 교과와 학년(1~12학년)을 선택하고 단원을 입력한 뒤 수업 시수와 학기를 설정하고, 필요하면 지도 교사 이름과 학교 이름을 입력합니다.",
    infoS3: "“지도안 만들기”를 누르세요. 완전한 지도안이 양식 아래에 나타납니다. 위에서 아래까지 각 항목을 확인하세요.",
    infoS4: "필요하면 편집하세요. 문서 안의 텍스트를 클릭하면 직접 바꿀 수 있습니다.",
    infoS5: "결과를 저장하세요. “저장”을 누르면 브라우저 기록에 저장되고, “복사”는 문서 전체를 복사하며, “다운로드(.md)”는 텍스트 파일로 저장하고, “인쇄／PDF”는 인쇄합니다. 저장한 지도안은 “저장한 지도안”에서 언제든 다시 열 수 있습니다.",
    infoNote: "중요: 생성된 문서는 자동 초안입니다. 수업에 사용하기 전에 교사가 반드시 검토하고 조정해야 합니다. 자신의 학급을 진정으로 아는 사람은 교사뿐입니다. RPP AI는 교사의 전문적 판단을 대신하지 않습니다.",
    subject: "교과", grade: "학년", topic: "단원", topicPh: "예: 설명문",
    country: "국가",
    time: "시간 배당", semester: "학기", teacher: "지도 교사 이름(선택)", teacherPh: "예: 이크발 셉티안",
    school: "학교 이름(선택)", schoolPh: "예: 바투라자 중학교",
    gen: "지도안 만들기", sample: "예시 체험하기", hint: "결과의 모든 항목을 직접 편집할 수 있습니다. 텍스트를 클릭하여 바꾸세요.",
    save: "저장", copy: "복사", dl: "다운로드(.md)", print: "인쇄／PDF",
    saved: "저장됨 ✓",
    exportTitle: "문서 미리보기 및 내보내기",
    exportSub: "복사, 다운로드, 인쇄했을 때 지도안이 어떻게 보이는지 보여줍니다. 먼저 확인한 뒤 선택하세요.",
    exportClose: "닫기",
    exportCopied: "복사됨 ✓. 어디에나 붙여넣을 수 있습니다(Ctrl+V).",
    exportDownloaded: ".md 파일이 다운로드되었습니다 ✓",
    exportPrintHint: "Ctrl+P(Windows) 또는 Cmd+P(Mac)를 누른 뒤 “PDF로 저장”을 선택하세요.",
    note: "자동 초안입니다. 수업에 사용하기 전에 검토하고 조정하세요.",
    how: "사용 방법", howSub: "단원에서 완성 문서까지 세 단계.",
    hist: "저장한 지도안", histSub: "브라우저에 저장됩니다(localStorage).",
    emptyHist: "저장한 지도안이 아직 없습니다. 지도안을 하나 만든 뒤 “저장”을 누르세요.",
    sem1: "1학기", sem2: "2학기", jp: "차시",
    step1t: "필요 사항 입력", step1x: "교과와 학년을 선택하고 단원을 입력하세요. RPP AI가 단계와 성취기준을 연결합니다.",
    step2t: "초안 완성", step2x: "완전한 지도안: 교육과정, 목표, 전개, 평가, 평가 기준, 학습지, 과제와 정답.",
    step3t: "결정은 교사가", step3x: "어떤 항목이든 페이지에서 직접 편집하고 저장, 복사, 다운로드, PDF 인쇄를 할 수 있습니다. AI가 초안을 만들고 교사가 주도권을 갖습니다.",
    footer: "SLAY HACKS 2026을 위해 제작되었습니다. 초안은 구조화된 지식 기반에서 나온 것(API 키 불필요)이며, 사용 전에 교사가 검토하고 조정해야 합니다.",
    errTopic: "먼저 단원을 입력하세요. 예: 설명문",
    confirmNew: "열려 있는 문서가 다시 만들어지며 페이지의 편집 내용이 사라집니다. 계속하시겠습니까?",
    confirmMode: "언어를 바꾸면 문서가 다른 언어로 다시 만들어지며 페이지의 편집 내용이 사라집니다. 계속하시겠습니까?",
    confirmDelete: "이 지도안을 기록에서 삭제하시겠습니까?",
    copyFailed: "자동 복사에 실패했습니다. 문서를 길게 누른 뒤 복사를 선택하세요.",
    saveFailed: "기록에 저장하지 못했습니다. 브라우저가 저장을 거부했습니다(비공개 모드 또는 용량 부족). 백업용으로 .md를 다운로드하세요.",
    meetings: "차시 수",
    model: "수업 모형",
    modelPBL: "문제중심학습(PBL)",
    modelPjBL: "프로젝트 학습",
    modelDiscovery: "발견학습",
    modelInquiry: "탐구학습",
    qCount: "문항 수",
    qType: "문항 유형",
    qMc: "객관식",
    qShort: "단답형",
    qEssay: "서술형",
    qMixed: "혼합형",
    share: "공유",
    docx: "다운로드(.docx)",
    exportDocxDownloaded: ".docx 파일이 다운로드되었습니다 ✓",
    sharedOk: "공유됨 ✓",
    draftRestored: "초안이 복원되었습니다",
    discardDraft: "초안 버리기",
    histSearchPh: "기록 검색(단원, 교과, 학년)...",
    clearHist: "모두 삭제",
    confirmClearHist: "저장한 지도안을 모두 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.",
    histDropped: "기록이 가득 찼습니다(최대 20개): 가장 오래된 지도안이 삭제되었습니다.",
    histEmptySearch: "검색과 일치하는 저장된 지도안이 없습니다.",
    toggleNote: "언어는 선택한 국가를 따릅니다. 인도네시아어–영어 전환은 국가가 인도네시아일 때만 사용할 수 있습니다.",
    schoolWord: "학교", openBtn: "열기", delBtn: "삭제",
    confirmOk: "예, 계속", confirmCancel: "취소", modelNone: "모형 없음",
    gradeFmt: n => n + "학년", jpFmt: n => n + "차시" },
  kp: {
    lang: "ko", dir: "ltr", locale: "ko-KP",
    title: "RPP AI：수업 지도안 생성기",
    hero: "커피가 식기 전에 지도안이 완성됩니다.",
    heroSub: "교과, 학년, 단원을 입력하세요. 완전한 수업 지도안이 몇 초 만에 완성됩니다.",
    tagline: "수업 지도안 작성, 번거로움 없이",
    heroNote: "무료, 가입 불필요. 바로 편집하고 저장하고 인쇄할 수 있습니다.",
    heroAlt: "교복을 입은 다섯 명의 교사가 교정에 서 있는 일러스트",
    infoTitle: "RPP AI 설명 및 사용법",
    infoDesc1: "RPP AI는 교사가 몇 초 만에 완전한 수업 지도안을 작성할 수 있도록 돕는 무료 웹 앱입니다. 단, 조선민주주의인민공화국(북한)의 공식 수업 지도안 양식은 공개 자료에서 검증할 수 없어, 이 앱은 북한 양식을 만들어 내지 않습니다.",
    infoDesc2: "생성되는 모든 문서는 구조화된 지식 기반에서 자동으로 만들어지는 초안으로, API 키나 가입이 필요 없습니다. 저장한 내용은 본인의 브라우저에만 저장되며 어떤 서버로도 전송되지 않습니다.",
    infoStepsTitle: "사용법",
    infoS1: "먼저 국가를 선택하세요. 앱의 언어는 선택한 국가를 따릅니다. 🌙 버튼으로 다크／라이트 화면을 전환합니다.",
    infoS2: "양식을 작성하세요. 교과와 학년(1~12학년)을 선택하고 단원을 입력한 뒤 수업 시수와 학기를 설정하고, 필요하면 지도 교사 이름과 학교 이름을 입력합니다.",
    infoS3: "“지도안 만들기”를 누르세요. 북한을 선택한 경우, 북한 양식이 아니라 검증된 제도 맥락과 역량 기반 일반 템플릿이 표시됩니다.",
    infoS4: "필요하면 편집하세요. 문서 안의 텍스트를 클릭하면 직접 바꿀 수 있습니다.",
    infoS5: "결과를 저장하세요. “저장”을 누르면 브라우저 기록에 저장되고, “복사”는 문서 전체를 복사하며, “다운로드(.md)”는 텍스트 파일로 저장하고, “인쇄／PDF”는 인쇄합니다.",
    infoNote: "중요: 북한의 수업 지도안 양식은 공개 자료에서 검증할 수 없습니다. 이 앱은 북한 양식을 지어내지 않으며, 아래에 표시되는 것은 역량 기반 일반 템플릿일 뿐 북한 양식이 아닙니다.",
    subject: "교과", grade: "학년", topic: "단원", topicPh: "예: 설명문",
    country: "국가",
    time: "시간 배당", semester: "학기", teacher: "지도 교사 이름(선택)", teacherPh: "예: 이크발 셉티안",
    school: "학교 이름(선택)", schoolPh: "예: 바투라자 중학교",
    gen: "지도안 만들기", sample: "예시 체험하기", hint: "결과의 모든 항목을 직접 편집할 수 있습니다. 텍스트를 클릭하여 바꾸세요.",
    save: "저장", copy: "복사", dl: "다운로드(.md)", print: "인쇄／PDF",
    saved: "저장됨 ✓",
    exportTitle: "문서 미리보기 및 내보내기",
    exportSub: "복사, 다운로드, 인쇄했을 때 문서가 어떻게 보이는지 보여줍니다. 먼저 확인한 뒤 선택하세요.",
    exportClose: "닫기",
    exportCopied: "복사됨 ✓. 어디에나 붙여넣을 수 있습니다(Ctrl+V).",
    exportDownloaded: ".md 파일이 다운로드되었습니다 ✓",
    exportPrintHint: "Ctrl+P(Windows) 또는 Cmd+P(Mac)를 누른 뒤 “PDF로 저장”을 선택하세요.",
    note: "자동 초안입니다. 수업에 사용하기 전에 검토하고 조정하세요.",
    how: "사용 방법", howSub: "단원에서 완성 문서까지 세 단계.",
    hist: "저장한 지도안", histSub: "브라우저에 저장됩니다(localStorage).",
    emptyHist: "저장한 지도안이 아직 없습니다. 지도안을 하나 만든 뒤 “저장”을 누르세요.",
    sem1: "1학기", sem2: "2학기", jp: "차시",
    step1t: "필요 사항 입력", step1x: "교과와 학년을 선택하고 단원을 입력하세요.",
    step2t: "초안 완성", step2x: "북한 양식은 검증할 수 없으므로, 검증된 맥락과 역량 기반 일반 템플릿이 표시됩니다.",
    step3t: "결정은 교사가", step3x: "어떤 항목이든 페이지에서 직접 편집하고 저장, 복사, 다운로드, PDF 인쇄를 할 수 있습니다.",
    footer: "SLAY HACKS 2026을 위해 제작되었습니다. 북한의 수업 지도안 양식은 공개 자료에서 검증할 수 없으므로 이 앱은 해당 양식을 만들어 내지 않습니다.",
    errTopic: "먼저 단원을 입력하세요. 예: 설명문",
    confirmNew: "열려 있는 문서가 다시 만들어지며 페이지의 편집 내용이 사라집니다. 계속하시겠습니까?",
    confirmMode: "언어를 바꾸면 문서가 다른 언어로 다시 만들어지며 페이지의 편집 내용이 사라집니다. 계속하시겠습니까?",
    confirmDelete: "이 지도안을 기록에서 삭제하시겠습니까?",
    copyFailed: "자동 복사에 실패했습니다. 문서를 길게 누른 뒤 복사를 선택하세요.",
    saveFailed: "기록에 저장하지 못했습니다. 브라우저가 저장을 거부했습니다(비공개 모드 또는 용량 부족). 백업용으로 .md를 다운로드하세요.",
    meetings: "차시 수",
    model: "수업 모형",
    modelPBL: "문제중심학습(PBL)",
    modelPjBL: "프로젝트 학습",
    modelDiscovery: "발견학습",
    modelInquiry: "탐구학습",
    qCount: "문항 수",
    qType: "문항 유형",
    qMc: "객관식",
    qShort: "단답형",
    qEssay: "서술형",
    qMixed: "혼합형",
    share: "공유",
    docx: "다운로드(.docx)",
    exportDocxDownloaded: ".docx 파일이 다운로드되었습니다 ✓",
    sharedOk: "공유됨 ✓",
    draftRestored: "초안이 복원되었습니다",
    discardDraft: "초안 버리기",
    histSearchPh: "기록 검색(단원, 교과, 학년)...",
    clearHist: "모두 삭제",
    confirmClearHist: "저장한 지도안을 모두 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.",
    histDropped: "기록이 가득 찼습니다(최대 20개): 가장 오래된 지도안이 삭제되었습니다.",
    histEmptySearch: "검색과 일치하는 저장된 지도안이 없습니다.",
    toggleNote: "언어는 선택한 국가를 따릅니다. 인도네시아어–영어 전환은 국가가 인도네시아일 때만 사용할 수 있습니다.",
    schoolWord: "학교", openBtn: "열기", delBtn: "삭제",
    confirmOk: "예, 계속", confirmCancel: "취소", modelNone: "검증된 모형 없음",
    gradeFmt: n => n + "학년", jpFmt: n => n + "차시" }
});

Object.assign(UIL, {
  sa: {
    lang: "ar", dir: "rtl", locale: "ar-SA",
    title: "RPP AI: مُنشئ تحضير الدروس",
    hero: "تحضير الدرس جاهز قبل أن تبرد قهوتك.",
    heroSub: "اكتب المادة والصف والموضوع. تحضير درس كامل يجهز في ثوانٍ معدودة.",
    tagline: "تحضير الدروس، جاهز دون عناء",
    heroNote: "مجاني، دون تسجيل. حرّر واحفظ واطبع مباشرة.",
    heroAlt: "رسم توضيحي لخمسة معلمين بالزي الرسمي في ساحة المدرسة",
    infoTitle: "وصف RPP AI واستخدامه",
    infoDesc1: "RPP AI تطبيق ويب مجاني يساعد المعلم على إعداد تحضير درس كامل في ثوانٍ معدودة. اختر المادة والصف، واكتب الموضوع — وسيقوم التطبيق بتجميع وثيقة كاملة: الأهداف، والمراحل، والطرائق، والوسائل، والتقويم، والتدريبات.",
    infoDesc2: "جميع الوثائق المُنشأة مسودات تلقائية من قاعدة معرفية منظمة، دون مفتاح API ودون تسجيل. يمكن النقر على كل قسم وتحريره مباشرة على الصفحة. ما يتم حفظه يبقى في متصفحك فقط ولا يُرسل إلى أي خادم.",
    infoStepsTitle: "طريقة الاستخدام",
    infoS1: "اختر الدولة أولاً: لغة التطبيق تتبع الدولة المختارة. زر 🌙 يبدّل بين العرض الداكن والفاتح.",
    infoS2: "املأ النموذج: اختر المادة والصف (1–12)، واكتب الموضوع، وحدد عدد الحصص والفصل الدراسي، ثم أضف اسم المعلم والمدرسة عند الحاجة.",
    infoS3: "اضغط زر «إنشاء تحضير الدرس». سيظهر التحضير الكامل أسفل النموذج. راجع كل قسم من الأعلى إلى الأسفل.",
    infoS4: "حرّر عند الحاجة: انقر على أي نص داخل الوثيقة لتغييره مباشرة.",
    infoS5: "احفظ النتيجة: اضغط «حفظ» لحفظها في سجل المتصفح، و«نسخ» لنسخ الوثيقة كاملة، و«تنزيل (.md)» لتنزيلها كملف نصي، أو «طباعة / PDF» لطباعتها. يمكن إعادة فتح التحضيرات المحفوظة في أي وقت من قسم «التحضيرات المحفوظة».",
    infoNote: "مهم: الوثيقة المُنشأة مسودة تلقائية. يجب على المعلم مراجعتها وتكييفها قبل استخدامها في التدريس، لأنه وحده من يعرف صفه حقاً. RPP AI لا يحل محل الحكم المهني للمعلم.",
    subject: "المادة الدراسية", grade: "الصف", topic: "موضوع الدرس", topicPh: "مثال: النص الوصفي",
    country: "الدولة",
    time: "المدة الزمنية", semester: "الفصل الدراسي", teacher: "اسم المعلم (اختياري)", teacherPh: "مثال: إقبال سيبتيان",
    school: "اسم المدرسة (اختياري)", schoolPh: "مثال: مدرسة باتوراجا",
    gen: "إنشاء تحضير الدرس", sample: "جرّب مثالاً", hint: "كل أقسام النتيجة قابلة للتحرير مباشرة. انقر على النص ثم غيّره.",
    save: "حفظ", copy: "نسخ", dl: "تنزيل (.md)", print: "طباعة / PDF",
    saved: "تم الحفظ ✓",
    exportTitle: "معاينة الوثيقة وتصديرها",
    exportSub: "هكذا سيبدو التحضير عند نسخه أو تنزيله أو طباعته. تحقق أولاً، ثم اختر.",
    exportClose: "إغلاق",
    exportCopied: "تم النسخ ✓. الصق في أي مكان (Ctrl+V).",
    exportDownloaded: "تم تنزيل ملف .md ✓",
    exportPrintHint: "اضغط Ctrl+P (ويندوز) أو Cmd+P (ماك)، ثم اختر «حفظ بصيغة PDF».",
    note: "مسودة تلقائية. راجعها وكيّفها قبل استخدامها في التدريس.",
    how: "كيف يعمل", howSub: "ثلاث خطوات من الموضوع إلى وثيقة جاهزة.",
    hist: "التحضيرات المحفوظة", histSub: "محفوظة في متصفحك (localStorage).",
    emptyHist: "لا توجد تحضيرات محفوظة بعد. أنشئ واحداً ثم اضغط «حفظ».",
    sem1: "الفصل الدراسي الأول", sem2: "الفصل الدراسي الثاني", jp: "حصة",
    step1t: "املأ البيانات", step1x: "اختر المادة والصف، واكتب الموضوع. يطابق RPP AI المراحل والمعايير المناسبة.",
    step2t: "المسودة جاهزة", step2x: "تحضير كامل: المعايير، والأهداف، والمراحل، والتقويم، ومعايير التقييم، وأوراق العمل، والتدريبات مع الإجابات.",
    step3t: "المعلم يقرر", step3x: "حرّر أي قسم مباشرة على الصفحة، واحفظ وانسخ ونزّل أو اطبع بصيغة PDF. الذكاء الاصطناعي يصوغ المسودة، والمعلم يحتفظ بالسيطرة.",
    footer: "أُنشئ من أجل SLAY HACKS 2026. المسودات من قاعدة معرفية منظمة (دون مفتاح API)؛ ويجب على المعلمين مراجعتها وتكييفها قبل الاستخدام.",
    errTopic: "اكتب الموضوع أولاً، مثال: النص الوصفي",
    confirmNew: "سيُعاد إنشاء الوثيقة المفتوحة وستفقد تعديلاتك على الصفحة. متابعة؟",
    confirmMode: "سيؤدي تغيير اللغة إلى إعادة إنشاء الوثيقة بلغة أخرى وستفقد تعديلاتك على الصفحة. متابعة؟",
    confirmDelete: "حذف هذا التحضير من السجل؟",
    copyFailed: "تعذّر النسخ التلقائي. اضغط مطولاً على الوثيقة، ثم اختر «نسخ».",
    saveFailed: "تعذّر الحفظ في السجل. رفض المتصفح الحفظ (وضع خاص أو امتلاء المساحة). نزّل ملف .md كنسخة احتياطية.",
    meetings: "الحصص",
    model: "نموذج التدريس",
    modelPBL: "التعلم القائم على المشكلات",
    modelPjBL: "التعلم القائم على المشاريع",
    modelDiscovery: "التعلم بالاكتشاف",
    modelInquiry: "التعلم بالاستقصاء",
    qCount: "عدد الأسئلة",
    qType: "نوع الأسئلة",
    qMc: "اختيار من متعدد",
    qShort: "إجابة قصيرة",
    qEssay: "مقالي",
    qMixed: "مختلط",
    share: "مشاركة",
    docx: "تنزيل (.docx)",
    exportDocxDownloaded: "تم تنزيل ملف .docx ✓",
    sharedOk: "تمت المشاركة ✓",
    draftRestored: "تمت استعادة المسودة",
    discardDraft: "تجاهل المسودة",
    histSearchPh: "ابحث في السجل (الموضوع، المادة، الصف)...",
    clearHist: "حذف الكل",
    confirmClearHist: "حذف جميع التحضيرات المحفوظة؟ لا يمكن التراجع عن هذا الإجراء.",
    histDropped: "السجل ممتلئ (بحد أقصى 20): تم حذف أقدم تحضير.",
    histEmptySearch: "لا توجد تحضيرات محفوظة تطابق البحث.",
    toggleNote: "اللغة تتبع الدولة المختارة. مبدّل الإندونيسية–الإنجليزية يعمل فقط عندما تكون الدولة هي إندونيسيا.",
    schoolWord: "المدرسة", openBtn: "فتح", delBtn: "حذف",
    confirmOk: "نعم، متابعة", confirmCancel: "إلغاء", modelNone: "لا يوجد نموذج",
    gradeFmt: n => "الصف " + n, jpFmt: n => n + " حصة" },
  ps: {
    lang: "ar", dir: "rtl", locale: "ar-PS",
    title: "RPP AI: مُنشئ نماذج الدروس",
    hero: "نموذج الدرس جاهز قبل أن تبرد قهوتك.",
    heroSub: "اكتب المبحث والصف والموضوع. نموذج درس كامل يجهز في ثوانٍ معدودة.",
    tagline: "نماذج الدروس، جاهزة دون عناء",
    heroNote: "مجاني، دون تسجيل. حرّر واحفظ واطبع مباشرة.",
    heroAlt: "رسم توضيحي لخمسة معلمين بالزي الرسمي في ساحة المدرسة",
    infoTitle: "وصف RPP AI واستخدامه",
    infoDesc1: "RPP AI تطبيق ويب مجاني يساعد المعلم على إعداد نموذج درس كامل في ثوانٍ معدودة. اختر المبحث والصف، واكتب الموضوع — وسيقوم التطبيق بتجميع وثيقة كاملة: الأهداف، والمراحل، والطرائق، والوسائل، والتقويم، والتدريبات. النموذج الفلسطيني مأخوذ من دليل المعلم لكل مبحث.",
    infoDesc2: "جميع الوثائق المُنشأة مسودات تلقائية من قاعدة معرفية منظمة، دون مفتاح API ودون تسجيل. يمكن النقر على كل قسم وتحريره مباشرة على الصفحة. ما يتم حفظه يبقى في متصفحك فقط ولا يُرسل إلى أي خادم.",
    infoStepsTitle: "طريقة الاستخدام",
    infoS1: "اختر الدولة أولاً: لغة التطبيق تتبع الدولة المختارة. زر 🌙 يبدّل بين العرض الداكن والفاتح.",
    infoS2: "املأ النموذج: اختر المبحث والصف (1–12)، واكتب الموضوع، وحدد عدد الحصص والفصل الدراسي، ثم أضف اسم المعلم والمدرسة عند الحاجة.",
    infoS3: "اضغط زر «إنشاء نموذج الدرس». سيظهر النموذج الكامل أسفل النموذج. راجع كل قسم من الأعلى إلى الأسفل.",
    infoS4: "حرّر عند الحاجة: انقر على أي نص داخل الوثيقة لتغييره مباشرة.",
    infoS5: "احفظ النتيجة: اضغط «حفظ» لحفظها في سجل المتصفح، و«نسخ» لنسخ الوثيقة كاملة، و«تنزيل (.md)» لتنزيلها كملف نصي، أو «طباعة / PDF» لطباعتها. يمكن إعادة فتح النماذج المحفوظة في أي وقت من قسم «النماذج المحفوظة».",
    infoNote: "مهم: الوثيقة المُنشأة مسودة تلقائية. يجب على المعلم مراجعتها وتكييفها قبل استخدامها في التدريس، لأنه وحده من يعرف صفه حقاً. RPP AI لا يحل محل الحكم المهني للمعلم.",
    subject: "المبحث", grade: "الصف", topic: "موضوع الدرس", topicPh: "مثال: النص الوصفي",
    country: "الدولة",
    time: "المدة الزمنية", semester: "الفصل الدراسي", teacher: "اسم المعلم (اختياري)", teacherPh: "مثال: إقبال سيبتيان",
    school: "اسم المدرسة (اختياري)", schoolPh: "مثال: مدرسة باتوراجا",
    gen: "إنشاء نموذج الدرس", sample: "جرّب مثالاً", hint: "كل أقسام النتيجة قابلة للتحرير مباشرة. انقر على النص ثم غيّره.",
    save: "حفظ", copy: "نسخ", dl: "تنزيل (.md)", print: "طباعة / PDF",
    saved: "تم الحفظ ✓",
    exportTitle: "معاينة الوثيقة وتصديرها",
    exportSub: "هكذا سيبدو النموذج عند نسخه أو تنزيله أو طباعته. تحقق أولاً، ثم اختر.",
    exportClose: "إغلاق",
    exportCopied: "تم النسخ ✓. الصق في أي مكان (Ctrl+V).",
    exportDownloaded: "تم تنزيل ملف .md ✓",
    exportPrintHint: "اضغط Ctrl+P (ويندوز) أو Cmd+P (ماك)، ثم اختر «حفظ بصيغة PDF».",
    note: "مسودة تلقائية. راجعها وكيّفها قبل استخدامها في التدريس.",
    how: "كيف يعمل", howSub: "ثلاث خطوات من الموضوع إلى وثيقة جاهزة.",
    hist: "النماذج المحفوظة", histSub: "محفوظة في متصفحك (localStorage).",
    emptyHist: "لا توجد نماذج محفوظة بعد. أنشئ واحداً ثم اضغط «حفظ».",
    sem1: "الفصل الدراسي الأول", sem2: "الفصل الدراسي الثاني", jp: "حصة",
    step1t: "املأ البيانات", step1x: "اختر المبحث والصف، واكتب الموضوع. يطابق RPP AI المراحل والمعايير المناسبة.",
    step2t: "المسودة جاهزة", step2x: "نموذج كامل: المعايير، والأهداف، والمراحل، والتقويم، ومعايير التقييم، وأوراق العمل، والتدريبات مع الإجابات.",
    step3t: "المعلم يقرر", step3x: "حرّر أي قسم مباشرة على الصفحة، واحفظ وانسخ ونزّل أو اطبع بصيغة PDF. الذكاء الاصطناعي يصوغ المسودة، والمعلم يحتفظ بالسيطرة.",
    footer: "أُنشئ من أجل SLAY HACKS 2026. المسودات من قاعدة معرفية منظمة (دون مفتاح API)؛ ويجب على المعلمين مراجعتها وتكييفها قبل الاستخدام.",
    errTopic: "اكتب الموضوع أولاً، مثال: النص الوصفي",
    confirmNew: "سيُعاد إنشاء الوثيقة المفتوحة وستفقد تعديلاتك على الصفحة. متابعة؟",
    confirmMode: "سيؤدي تغيير اللغة إلى إعادة إنشاء الوثيقة بلغة أخرى وستفقد تعديلاتك على الصفحة. متابعة؟",
    confirmDelete: "حذف هذا النموذج من السجل؟",
    copyFailed: "تعذّر النسخ التلقائي. اضغط مطولاً على الوثيقة، ثم اختر «نسخ».",
    saveFailed: "تعذّر الحفظ في السجل. رفض المتصفح الحفظ (وضع خاص أو امتلاء المساحة). نزّل ملف .md كنسخة احتياطية.",
    meetings: "الحصص",
    model: "نموذج التدريس",
    modelPBL: "التعلم القائم على المشكلات",
    modelPjBL: "التعلم القائم على المشاريع",
    modelDiscovery: "التعلم بالاكتشاف",
    modelInquiry: "التعلم بالاستقصاء",
    qCount: "عدد الأسئلة",
    qType: "نوع الأسئلة",
    qMc: "اختيار من متعدد",
    qShort: "إجابة قصيرة",
    qEssay: "مقالي",
    qMixed: "مختلط",
    share: "مشاركة",
    docx: "تنزيل (.docx)",
    exportDocxDownloaded: "تم تنزيل ملف .docx ✓",
    sharedOk: "تمت المشاركة ✓",
    draftRestored: "تمت استعادة المسودة",
    discardDraft: "تجاهل المسودة",
    histSearchPh: "ابحث في السجل (الموضوع، المبحث، الصف)...",
    clearHist: "حذف الكل",
    confirmClearHist: "حذف جميع النماذج المحفوظة؟ لا يمكن التراجع عن هذا الإجراء.",
    histDropped: "السجل ممتلئ (بحد أقصى 20): تم حذف أقدم نموذج.",
    histEmptySearch: "لا توجد نماذج محفوظة تطابق البحث.",
    toggleNote: "اللغة تتبع الدولة المختارة. مبدّل الإندونيسية–الإنجليزية يعمل فقط عندما تكون الدولة هي إندونيسيا.",
    schoolWord: "المدرسة", openBtn: "فتح", delBtn: "حذف",
    confirmOk: "نعم، متابعة", confirmCancel: "إلغاء", modelNone: "لا يوجد نموذج",
    gradeFmt: n => "الصف " + n, jpFmt: n => n + " حصة" },
  /* Khmer: label pendek memakai bahasa Khmer (kata-kata umum yang terverifikasi
     dari penggunaan lazim); teks panjang memakai FALLBACK EN yang jujur — bukan
     karangan — karena terjemahan panjang Khmer tidak dapat diverifikasi. */
  kh: {
    lang: "km", dir: "ltr", locale: "km-KH",
    title: "RPP AI: Lesson Plan Generator",
    hero: "A lesson plan before your coffee gets cold.", /* FALLBACK EN */
    heroSub: "Type the subject, grade, and topic. A complete lesson plan, ready in seconds.", /* FALLBACK EN */
    tagline: "Lesson plans, made easy", /* FALLBACK EN */
    heroNote: "Free, no sign-up. Edit, save, and print right away.", /* FALLBACK EN */
    heroAlt: "Illustration of five teachers in uniform in the school yard", /* FALLBACK EN */
    infoTitle: "RPP AI Description and Usage", /* FALLBACK EN */
    infoDesc1: "RPP AI is a free web app that helps teachers draft a complete lesson plan in seconds. Pick a subject and grade, then type the topic. The app assembles a full document with objectives, phases, methods, materials, assessment and exercises.", /* FALLBACK EN */
    infoDesc2: "Every generated document is an automatic draft from a structured knowledge base, with no API key or registration. Each section can be clicked and edited right on the page. Anything you save stays only in your own browser and is never sent to any server.", /* FALLBACK EN */
    infoStepsTitle: "How to Use", /* FALLBACK EN */
    infoS1: "First, choose your country: the app language follows the selected country. Press the 🌙 button to switch between dark and light appearance.", /* FALLBACK EN */
    infoS2: "Fill in the form: pick the subject and grade (1-12), type the topic, set the number of periods and the semester, then fill in the teacher and school names if needed.", /* FALLBACK EN */
    infoS3: "Press the “Generate My Lesson Plan” button. The complete lesson plan will appear below the form. Read through every section from top to bottom.", /* FALLBACK EN */
    infoS4: "Edit if needed: click any text inside the document to change it directly.", /* FALLBACK EN */
    infoS5: "Save your result: press “Save” to keep it in your browser history, “Copy” to copy the whole document, “Download (.md)” to download it as a text file, or “Print / PDF” to print it. Saved plans can be reopened anytime from the “Saved lesson plans” section.", /* FALLBACK EN */
    infoNote: "Important: the generated document is an automatic draft. Teachers must review and adapt it before using it in class, because only the teacher truly understands their classroom.", /* FALLBACK EN */
    subject: "មុខវិជ្ជា", grade: "ថ្នាក់", topic: "ប្រធានបទ", topicPh: "ឧ. អត្ថបទពិពណ៌នា",
    country: "ប្រទេស",
    time: "ពេលវេលា", semester: "ឆមាស", teacher: "ឈ្មោះគ្រូ (មិនចាំបាច់)", teacherPh: "ឧ. អ៊ិកបាល់ សេបធៀន",
    school: "ឈ្មោះសាលា (មិនចាំបាច់)", schoolPh: "ឧ. សាលាបាទូរ៉ាចា",
    gen: "បង្កើតផែនការមេរៀន", sample: "សាកល្បងឧទាហរណ៍", hint: "គ្រប់ផ្នែកទាំងអស់អាចកែបានដោយផ្ទាល់។ ចុចលើអត្ថបទ រួចកែប្រែ។",
    save: "រក្សាទុក", copy: "ចម្លង", dl: "ទាញយក (.md)", print: "បោះពុម្ព / PDF",
    saved: "រក្សាទុកแล้ว ✓",
    exportTitle: "មើលជាមុន និងនាំចេញឯកសារ",
    exportSub: "នេះជាទម្រង់របស់ផែនការមេរៀន នៅពេលចម្លង ទាញយក ឬបោះពុម្ព។ សូមពិនិត្យជាមុន រួចជ្រើសរើស។", /* FALLBACK EN for the second clause is Khmer here */
    exportClose: "បិទ",
    exportCopied: "ចម្លងរួចហើយ ✓។ បិទភ្ជាប់បានគ្រប់ទីកន្លែង (Ctrl+V)។",
    exportDownloaded: "ឯកសារ .md បានទាញយករួចហើយ ✓",
    exportPrintHint: "Press Ctrl+P (Windows) or Cmd+P (Mac), then choose “Save as PDF”.", /* FALLBACK EN */
    note: "សេចក្តីព្រាងស្វ័យប្រវត្តិ។ សូមពិនិត្យ និងកែសម្រួលមុនពេលប្រើប្រាស់ក្នុងការបង្រៀន។",
    how: "របៀបប្រើប្រាស់", howSub: "បីជំហាន ពីប្រធានបទ ទៅឯកសារដែលរួចរាល់។",
    hist: "ផែនការមេរៀនដែលបានរក្សាទុក", histSub: "រក្សាទុកក្នុងកម្មវិធីរុករករបស់អ្នក (localStorage)។",
    emptyHist: "មិនទាន់មានផែនការមេរៀនដែលបានរក្សាទុកទេ។ សូមបង្កើតមួយ រួចចុច “រក្សាទុក”។",
    sem1: "ឆមាសទី 1", sem2: "ឆមាសទី 2", jp: "ម៉ោង",
    step1t: "បំពេញព័ត៌មាន", step1x: "Fill in the subject and grade, type the topic. RPP AI maps the stage and the matching learning standards.", /* FALLBACK EN */
    step2t: "សេចក្តីព្រាងរួចរាល់", step2x: "A complete lesson plan: standards, objectives, procedure, assessment, rubric, worksheet, quiz + key.", /* FALLBACK EN */
    step3t: "គ្រូជាអ្នកសម្រេចចិត្ត", step3x: "Edit any section right on the page, save, copy, download, or print to PDF. AI drafts, the teacher stays in charge.", /* FALLBACK EN */
    footer: "Built for SLAY HACKS 2026. Drafts come from a structured curriculum knowledge base (no API key); teachers must review and adapt before use.", /* FALLBACK EN */
    errTopic: "សូមសរសេរប្រធានបទជាមុនសិន ឧ. អត្ថបទពិពណ៌នា",
    confirmNew: "The document that is open will be rebuilt and your edits on the page will be lost. Continue?", /* FALLBACK EN */
    confirmMode: "Switching the language rebuilds the document in the other language and your edits on the page will be lost. Continue?", /* FALLBACK EN */
    confirmDelete: "Delete this lesson plan from the history?", /* FALLBACK EN */
    copyFailed: "Could not copy automatically. Press and hold the document, then choose Copy.", /* FALLBACK EN */
    saveFailed: "Could not save to history. The browser refused storage (private mode or full). Download the .md as a backup.", /* FALLBACK EN */
    meetings: "ចំនួនដង",
    model: "គំរូនៃការបង្រៀន",
    modelPBL: "Problem-Based Learning", /* FALLBACK EN — SEAMEO example is English */
    modelPjBL: "Project-Based Learning", /* FALLBACK EN */
    modelDiscovery: "Discovery Learning", /* FALLBACK EN */
    modelInquiry: "Inquiry-Based Learning", /* FALLBACK EN */
    qCount: "ចំនួនសំណួរ",
    qType: "ប្រភេទសំណួរ",
    qMc: "ជ្រើសរើសចម្លើយ",
    qShort: "ចម្លើយខ្លី",
    qEssay: "សរសេរអត្ថបទ",
    qMixed: "ចម្រុះ",
    share: "ចែករំលែក",
    docx: "ទាញយក (.docx)",
    exportDocxDownloaded: "ឯកសារ .docx បានទាញយករួចហើយ ✓",
    sharedOk: "ចែករំលែករួចហើយ ✓",
    draftRestored: "សេចក្តីព្រាងត្រូវបានស្តារឡើងវិញ",
    discardDraft: "បោះបង់សេចក្តីព្រាង",
    histSearchPh: "ស្វែងរកប្រវត្តិ (ប្រធានបទ មុខវិជ្ជា ថ្នាក់)...",
    clearHist: "លុបទាំងអស់",
    confirmClearHist: "Delete all saved lesson plans? This cannot be undone.", /* FALLBACK EN */
    histDropped: "History full (max 20): the oldest plan was removed.", /* FALLBACK EN */
    histEmptySearch: "No saved plans match your search.", /* FALLBACK EN */
    toggleNote: "ភាសាផ្លាស់ប្តូរតាមប្រទេសដែលបានជ្រើសរើស។ ប៊ូតុង Indonesia–English ប្រើបានតែនៅពេលប្រទេសគឺឥណ្ឌូនេស៊ីប៉ុណ្ណោះ។",
    schoolWord: "សាលា", openBtn: "បើក", delBtn: "លុប",
    confirmOk: "បាទ/ចាស បន្ត", confirmCancel: "បោះបង់", modelNone: "គ្មានគំរូ",
    gradeFmt: n => "ថ្នាក់ទី " + n, jpFmt: n => n + " ម៉ោង" }
});

/* bahasa UI aktif: negara = Indonesia → mode id/en; negara lain → bahasa negara itu */
function uiLangCode() {
  const c = ($("country") ? $("country").value : "id") || "id";
  return c === "id" ? mode : c;
}
const U = () => UIL[uiLangCode()] || UIL.id;

const PENDAHULUAN = [
  "Guru membuka pembelajaran dengan salam, doa, dan memeriksa kehadiran. Guru menyampaikan tujuan pembelajaran hari ini dan mengaitkannya dengan pengalaman siswa.",
  "Guru melakukan apersepsi: mengajukan pertanyaan pemantik tentang {topik} untuk menggali pengetahuan awal siswa.",
  "Guru memberikan motivasi singkat: mengapa {topik} penting dan bermanfaat dalam kehidupan sehari-hari.",
  "Guru melakukan asesmen diagnostik singkat (tanya jawab / kuis 3 pertanyaan) untuk memetakan pemahaman awal siswa tentang {topik}."
];
const PENUTUP = [
  "Guru dan siswa menyimpulkan pembelajaran tentang {topik} bersama-sama. Siswa menyampaikan satu hal baru yang dipelajari hari ini.",
  "Guru memberikan umpan balik terhadap proses belajar dan memberikan tugas tindak lanjut yang berkaitan dengan {topik}.",
  "Guru mengajak siswa melakukan refleksi: apa yang sudah dipahami, apa yang masih sulit, dan bagaimana cara memperbaikinya.",
  "Guru menutup pembelajaran dengan doa dan menyampaikan rencana pertemuan berikutnya."
];
const PPP = ["Beriman, bertakwa kepada Tuhan YME, dan berakhlak mulia", "Berkebinekaan global", "Bergotong royong", "Mandiri", "Bernalar kritis", "Kreatif"];
const pick = (arr, seed) => arr[Math.abs(seed) % arr.length];
const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) | 0; return h; };

const PHASE_NAME_EN = { A: "Stage A (Grades 1-2)", B: "Stage B (Grades 3-4)", C: "Stage C (Grades 5-6)", D: "Stage D (Grades 7-9)", E: "Stage E (Grade 10)", F: "Stage F (Grades 11-12)" };

/* ---------- model pembelajaran: teks model, langkah inti, dan tambahan asesmen ---------- */
/* PBL (steps: null) memakai langkah inti dari bank mata pelajaran; model lain punya langkah sendiri */
const MODELS = {
  pbl: {
    text: {
      id: "Pembelajaran Berbasis Masalah (Problem Based Learning) dengan pendekatan berdiferensiasi: konten, proses, dan produk disesuaikan dengan kesiapan belajar siswa.",
      en: "Problem Based Learning with a differentiated approach: content, process, and product adapted to students' readiness."
    },
    steps: null,
    asesmenExtra: { id: "", en: "" }
  },
  pjbl: {
    text: {
      id: "Pembelajaran Berbasis Proyek (Project Based Learning): siswa menghasilkan produk nyata tentang {topik} melalui kerja kelompok yang terstruktur.",
      en: "Project Based Learning: students create a real product about {topik} through structured group work."
    },
    steps: {
      id: [
        "Siswa menerima tantangan proyek tentang {topik}: menghasilkan sebuah produk nyata (poster, video pendek, atau model) yang bermanfaat bagi kelas.",
        "Siswa merancang proyek {topik} dalam kelompok: menentukan tujuan, membagi tugas, dan menyusun jadwal kerja.",
        "Siswa mengerjakan proyek {topik}: mengumpulkan bahan, membuat produk, dan mencatat kendala beserta solusinya.",
        "Siswa mempresentasikan produk proyek {topik}; kelas memberi umpan balik dan guru menilai produk dengan rubrik proyek."
      ],
      en: [
        "Students take on a project challenge about {topik}: producing a real product (poster, short video, or model) that is useful for the class.",
        "Students plan the {topik} project in groups: setting goals, dividing tasks, and making a work schedule.",
        "Students build the {topik} project: gathering materials, making the product, and noting problems and their solutions.",
        "Students present the {topik} project product; the class gives feedback and the teacher scores the product with a project rubric."
      ]
    },
    asesmenExtra: {
      id: " Penilaian produk: produk proyek tentang {topik} dinilai dengan rubrik (ide, proses, produk, presentasi).",
      en: " Product assessment: the project product about {topik} is scored with a rubric (idea, process, product, presentation)."
    }
  },
  discovery: {
    text: {
      id: "Discovery Learning: siswa menemukan sendiri konsep {topik} melalui pengamatan, pertanyaan, dan pengujian dugaan.",
      en: "Discovery Learning: students discover the concept of {topik} themselves through observation, questions, and testing guesses."
    },
    steps: {
      id: [
        "Siswa mengamati contoh dan data tentang {topik}, lalu menuliskan pola yang mereka temukan.",
        "Siswa mengajukan pertanyaan tentang {topik} dan merumuskan dugaan sementara dari hasil pengamatan.",
        "Siswa menguji dugaan tentang {topik} melalui percobaan, pengamatan, atau penelusuran sumber.",
        "Siswa menyimpulkan sendiri konsep {topik} dari hasil penemuan dan mempresentasikannya di depan kelas."
      ],
      en: [
        "Students observe examples and data about {topik}, then write down the patterns they notice.",
        "Students ask questions about {topik} and form a tentative guess from their observations.",
        "Students test their guess about {topik} through an experiment, observation, or source research.",
        "Students draw their own conclusion about {topik} from what they discovered and present it to the class."
      ]
    },
    asesmenExtra: {
      id: " Penilaian proses: catatan penemuan dan kesimpulan siswa tentang {topik} dinilai bersama hasil diskusi.",
      en: " Process assessment: students' discovery notes and conclusions about {topik} are scored together with the discussion."
    }
  },
  inquiry: {
    text: {
      id: "Inquiry Learning: siswa menyelidiki {topik} dengan merumuskan pertanyaan, mengumpulkan data, dan menyusun jawaban berbasis bukti.",
      en: "Inquiry Learning: students investigate {topik} by asking questions, collecting data, and building evidence-based answers."
    },
    steps: {
      id: [
        "Siswa merumuskan pertanyaan penyelidikan tentang {topik} berdasarkan masalah nyata di sekitar mereka.",
        "Siswa merencanakan penyelidikan {topik}: menentukan sumber data dan cara memperolehnya.",
        "Siswa mengumpulkan dan menganalisis data tentang {topik}, lalu menyusun jawaban atas pertanyaan penyelidikan.",
        "Siswa mengomunikasikan hasil penyelidikan {topik} dan merefleksikan proses berpikirnya."
      ],
      en: [
        "Students formulate an investigation question about {topik} based on a real problem around them.",
        "Students plan the investigation of {topik}: deciding on data sources and how to collect them.",
        "Students collect and analyze data about {topik}, then build an answer to the investigation question.",
        "Students communicate their findings about {topik} and reflect on their thinking process."
      ]
    },
    asesmenExtra: {
      id: " Penilaian penyelidikan: laporan penyelidikan tentang {topik} dan ketepatan jawaban atas pertanyaan penelitian.",
      en: " Investigation assessment: the investigation report on {topik} and how well it answers the research question."
    }
  }
};

/* ---------- bank soal: pilihan ganda / isian singkat / uraian (HOTS ditandai C4-C6) ---------- */
const QB = {
  id: {
    mc: [
      { q: "Manakah pernyataan yang paling tepat tentang {topik}?", opts: ["{topik} hanya dipelajari di sekolah dan tidak ada kaitannya dengan kehidupan sehari-hari.", "{topik} dapat dipahami melalui contoh, latihan, dan penerapannya dalam situasi nyata.", "{topik} tidak perlu dipelajari karena sudah dikuasai sejak lahir.", "{topik} hanya penting bagi siswa yang ingin menjadi guru."], key: 1 },
      { q: "Jika kamu diminta menjelaskan {topik} kepada temanmu, langkah pertama yang paling tepat adalah ...", opts: ["Langsung memberi jawaban tanpa penjelasan.", "Menjelaskan dengan contoh yang dekat dengan pengalaman teman.", "Menyuruh teman membaca buku sendiri.", "Mengatakan bahwa topik itu terlalu sulit."], key: 1 },
      { q: "Contoh penerapan {topik} dalam kehidupan sehari-hari adalah ...", opts: ["Mengabaikan masalah yang berkaitan dengan topik tersebut.", "Menggunakan pemahaman tentang topik tersebut untuk mengambil keputusan.", "Menghafal definisi tanpa memahami maknanya.", "Menunggu orang lain menjelaskan setiap saat."], key: 1 },
      { q: "Saat mempelajari {topik}, apa yang sebaiknya dilakukan pertama kali?", opts: ["Langsung menghafal tanpa memahami.", "Mengamati contoh dan memahami konsep dasarnya.", "Melewati bagian yang sulit tanpa bertanya.", "Menyalin jawaban teman."], key: 1 },
      { q: "Manakah sikap yang paling baik saat berdiskusi tentang {topik}?", opts: ["Mendengarkan pendapat teman dan menanggapi dengan santun.", "Memotong pembicaraan teman agar cepat selesai.", "Hanya mendengarkan tanpa memberi pendapat.", "Menertawakan pendapat teman yang berbeda."], key: 0 },
      { q: "Jika hasil tugas tentang {topik} belum sesuai harapan, apa yang sebaiknya dilakukan?", opts: ["Menyerah dan tidak mencoba lagi.", "Meminta umpan balik guru dan memperbaikinya.", "Menyalahkan teman sekelompok.", "Menyembunyikan hasilnya."], key: 1, hots: "C5" },
      { q: "Manakah contoh penerapan {topik} yang paling tepat di lingkungan sekolah?", opts: ["Menggunakan {topik} untuk menyelesaikan tugas kelompok.", "Mengabaikan {topik} di luar jam pelajaran.", "Menghafal istilah tanpa tahu artinya.", "Menunggu guru menjelaskan semuanya."], key: 0 },
      { q: "Apa tujuan utama mempelajari {topik}?", opts: ["Agar bisa menjawab soal ujian saja.", "Agar mampu memahami dan menggunakan {topik} dalam kehidupan nyata.", "Agar terlihat pintar di depan teman.", "Agar tidak dimarahi guru."], key: 1 },
      { q: "Manakah langkah yang menunjukkan pemahaman mendalam tentang {topik}?", opts: ["Dapat menjelaskan {topik} dengan contoh sendiri.", "Dapat menghafal definisi persis seperti di buku.", "Dapat menyalin catatan teman dengan rapi.", "Dapat menyebut judul babnya saja."], key: 0, hots: "C4" },
      { q: "Dalam kerja kelompok tentang {topik}, pembagian tugas yang baik adalah ...", opts: ["Satu orang mengerjakan semuanya.", "Tugas dibagi sesuai kemampuan dan disepakati bersama.", "Tugas diberikan kepada yang paling cepat saja.", "Tidak perlu dibagi, kerjakan sendiri-sendiri."], key: 1 }
    ],
    short: [
      { q: "Jelaskan dengan bahasamu sendiri apa yang dimaksud dengan {topik}.", key: "Jawaban memuat pengertian {topik} dengan bahasa sendiri dan satu contoh." },
      { q: "Bandingkan {topik} dengan hal lain yang sudah kamu pelajari. Apa persamaannya?", key: "Satu persamaan yang valid dan dijelaskan singkat.", hots: "C4" },
      { q: "Tuliskan satu hal yang menurutmu paling penting dari {topik} dan alasannya.", key: "Satu hal penting beserta alasan yang logis." },
      { q: "Berikan satu contoh penerapan {topik} di sekolah.", key: "Satu contoh nyata penerapan {topik} di sekolah." },
      { q: "Apa yang masih membingungkanmu tentang {topik}? Tuliskan pertanyaanmu.", key: "Pertanyaan yang relevan tentang {topik}." },
      { q: "Sebutkan langkah-langkah dasar untuk mempelajari {topik}.", key: "Urutan langkah yang logis, minimal 3 langkah." },
      { q: "Tuliskan satu kalimat yang merangkum {topik}.", key: "Satu kalimat rangkuman yang tepat tentang {topik}." },
      { q: "Apa manfaat mempelajari {topik} bagi kehidupanmu?", key: "Manfaat {topik} yang jelas dan personal." },
      { q: "Sebutkan dua contoh {topik} dalam kehidupan sehari-hari.", key: "Dua contoh nyata yang berkaitan dengan {topik}." },
      { q: "Jika kamu menjadi guru, bagaimana kamu menjelaskan {topik} kepada temanmu?", key: "Penjelasan dengan contoh sederhana dan langkah yang jelas.", hots: "C5" }
    ],
    essay: [
      { q: "Jelaskan secara rinci tentang {topik}, lengkap dengan contoh dan alasan mengapa hal itu penting.", key: "Pengertian, minimal satu contoh, dan alasan mengapa {topik} penting." },
      { q: "Analisislah satu masalah nyata yang berkaitan dengan {topik} dan ajukan solusinya.", key: "Masalah teridentifikasi, penyebab dianalisis, satu solusi realistis.", hots: "C4" },
      { q: "Buatlah sebuah karya atau proyek sederhana tentang {topik} dan jelaskan langkah-langkah pembuatannya.", key: "Ide proyek, bahan, langkah, dan hasil yang diharapkan.", hots: "C6" },
      { q: "Bandingkan dua cara mempelajari {topik}. Menurutmu mana yang lebih efektif dan mengapa?", key: "Dua cara dibandingkan dengan penilaian yang beralasan.", hots: "C5" },
      { q: "Tuliskan refleksi: apa yang sudah kamu pahami tentang {topik}, apa yang masih sulit, dan rencanamu untuk memperbaikinya.", key: "Pemahaman, kesulitan, dan rencana perbaikan yang konkret.", hots: "C5" }
    ]
  },
  en: {
    mc: [
      { q: "Which statement about {topik} is most accurate?", opts: ["{topik} is only learned at school and has nothing to do with everyday life.", "{topik} can be understood through examples, practice, and real-life application.", "{topik} needs no study because everyone is born knowing it.", "{topik} only matters for students who want to become teachers."], key: 1 },
      { q: "If you had to explain {topik} to a friend, what is the best first step?", opts: ["Give the answer right away with no explanation.", "Explain it with an example close to your friend's experience.", "Tell your friend to read the book alone.", "Say the topic is too hard."], key: 1 },
      { q: "Which is an example of applying {topik} in everyday life?", opts: ["Ignoring problems related to the topic.", "Using your understanding of the topic to make a decision.", "Memorizing a definition without understanding it.", "Waiting for someone else to explain every time."], key: 1 },
      { q: "When learning about {topik}, what should you do first?", opts: ["Memorize it without understanding.", "Observe examples and understand the basic concept.", "Skip the hard parts without asking.", "Copy a classmate's answers."], key: 1 },
      { q: "Which attitude is best when discussing {topik}?", opts: ["Listen to friends and respond politely.", "Interrupt friends to finish faster.", "Only listen without giving opinions.", "Laugh at a friend's different opinion."], key: 0 },
      { q: "If your work on {topik} is not yet as expected, what should you do?", opts: ["Give up and never try again.", "Ask the teacher for feedback and improve it.", "Blame your group mates.", "Hide the result."], key: 1, hots: "C5" },
      { q: "Which is the best example of applying {topik} at school?", opts: ["Using {topik} to complete a group task.", "Ignoring {topik} outside class hours.", "Memorizing terms without knowing what they mean.", "Waiting for the teacher to explain everything."], key: 0 },
      { q: "What is the main purpose of learning {topik}?", opts: ["Only to answer exam questions.", "To understand and use {topik} in real life.", "To look smart in front of friends.", "To avoid being scolded by the teacher."], key: 1 },
      { q: "Which step shows a deep understanding of {topik}?", opts: ["Being able to explain {topik} with your own example.", "Being able to memorize the definition exactly as in the book.", "Being able to copy a friend's notes neatly.", "Being able to name the chapter title only."], key: 0, hots: "C4" },
      { q: "In group work on {topik}, good task division means...", opts: ["One person does everything.", "Tasks are shared by ability and agreed together.", "Tasks go only to the fastest student.", "No need to divide; everyone works alone."], key: 1 }
    ],
    short: [
      { q: "Explain in your own words what {topik} means.", key: "An answer that explains {topik} in the student's own words, with one example." },
      { q: "Compare {topik} with something you have learned before. What is similar?", key: "One valid similarity, explained briefly.", hots: "C4" },
      { q: "Write one thing you find most important about {topik} and why.", key: "One important point with a logical reason." },
      { q: "Give one example of applying {topik} at school.", key: "One realistic school example of {topik}." },
      { q: "What still confuses you about {topik}? Write your question.", key: "A relevant question about {topik}." },
      { q: "List the basic steps for learning {topik}.", key: "A logical sequence of at least 3 steps." },
      { q: "Write one sentence that summarizes {topik}.", key: "A single accurate summary sentence about {topik}." },
      { q: "How is learning {topik} useful in your life?", key: "A clear personal benefit of {topik}." },
      { q: "Name two examples of {topik} in everyday life.", key: "Two real examples related to {topik}." },
      { q: "If you were the teacher, how would you explain {topik} to a friend?", key: "An explanation using a simple example and clear steps.", hots: "C5" }
    ],
    essay: [
      { q: "Explain {topik} in detail, with examples and reasons why it matters.", key: "Definition, at least one example, and a reason why {topik} matters." },
      { q: "Analyze a real problem related to {topik} and propose a solution.", key: "Problem identified, causes analyzed, one realistic solution.", hots: "C4" },
      { q: "Create a simple project about {topik} and describe the steps to make it.", key: "Project idea, materials, steps, and expected result.", hots: "C6" },
      { q: "Compare two ways of learning {topik}. Which is more effective in your opinion, and why?", key: "Two approaches compared with a reasoned judgment.", hots: "C5" },
      { q: "Write a reflection: what do you already understand about {topik}, what is still hard, and your plan to improve.", key: "Understanding, difficulty, and a concrete improvement plan.", hots: "C5" }
    ]
  }
};

/* susun soal dari bank soal: jumlah dan jenis sesuai pilihan guru (campuran = mc, isian, uraian bergiliran) */
function buildSoal(mode, type, count, topik) {
  const bank = QB[mode] || QB.id;
  const fill = item => {
    const o = { ...item, q: item.q.replaceAll("{topik}", topik) };
    if (item.opts) o.opts = item.opts.map(x => x.replaceAll("{topik}", topik));
    if (typeof item.key === "string") o.key = item.key.replaceAll("{topik}", topik);
    return o;
  };
  const idx = { mc: 0, short: 0, essay: 0 };
  const next = t => {
    const pool = bank[t];
    const i = idx[t]++;
    const item = fill(pool[i % pool.length]);
    /* bank uraian hanya berisi 5 butir: pengulangan diberi variasi supaya tidak identik */
    if (i >= pool.length) item.q += mode === "en" ? " Give an example from your own experience." : " Sertakan contoh dari pengalamanmu sendiri.";
    return { type: t, ...item };
  };
  const out = [];
  if (type === "mixed") {
    const order = ["mc", "short", "essay"];
    for (let i = 0; i < count; i++) out.push(next(order[i % 3]));
  } else {
    const t = bank[type] ? type : "mc";
    for (let i = 0; i < count; i++) out.push(next(t));
  }
  return out;
}

/* subject mapping across languages (same subject area, different list order) */
const SUBJECT_MAP_ID_EN = { "Bahasa Indonesia": "English Language Arts", "Matematika": "Mathematics", "IPA": "Science", "IPS": "Social Studies", "Bahasa Inggris": "World Languages", "Informatika": "Computer Science", "PPKn": "Civics", "PJOK": "Physical Education", "Seni Budaya": "Arts" };
const SUBJECT_MAP_EN_ID = Object.fromEntries(Object.entries(SUBJECT_MAP_ID_EN).map(([a, b]) => [b, a]));
/* ---------- label mata pelajaran per negara ----------
   Nilai option #subject SELALU kunci internal Indonesia (mis. "Bahasa Indonesia");
   yang berubah mengikuti negara adalah LABEL yang ditampilkan. Dengan begitu
   pemetaan internal, riwayat, dan draf tetap jalan, sementara dropdown mapel
   dan nama mapel di dokumen berbahasa negara yang dipilih. */
const SUBJECT_LABELS = {
  us: { "Bahasa Indonesia": "English Language Arts", "Matematika": "Mathematics", "IPA": "Science", "IPS": "Social Studies", "Bahasa Inggris": "World Languages", "Informatika": "Computer Science", "PPKn": "Civics", "PJOK": "Physical Education", "Seni Budaya": "Arts" },
  au: { "Bahasa Indonesia": "English Language Arts", "Matematika": "Mathematics", "IPA": "Science", "IPS": "Social Studies", "Bahasa Inggris": "World Languages", "Informatika": "Computer Science", "PPKn": "Civics", "PJOK": "Physical Education", "Seni Budaya": "Arts" },
  ru: { "Bahasa Indonesia": "Русский язык", "Matematika": "Математика", "IPA": "Естествознание", "IPS": "Обществознание", "Bahasa Inggris": "Иностранный язык", "Informatika": "Информатика", "PPKn": "Гражданское образование", "PJOK": "Физическая культура", "Seni Budaya": "Искусство" },
  de: { "Bahasa Indonesia": "Deutsch", "Matematika": "Mathematik", "IPA": "Naturwissenschaften", "IPS": "Gesellschaftswissenschaften", "Bahasa Inggris": "Fremdsprache", "Informatika": "Informatik", "PPKn": "Politik und Gesellschaft", "PJOK": "Sport", "Seni Budaya": "Kunst" },
  fr: { "Bahasa Indonesia": "Français", "Matematika": "Mathématiques", "IPA": "Sciences", "IPS": "Histoire-géographie", "Bahasa Inggris": "Langue étrangère", "Informatika": "Informatique", "PPKn": "Éducation civique", "PJOK": "Éducation physique et sportive", "Seni Budaya": "Arts" },
  my: { "Bahasa Indonesia": "Bahasa Melayu", "Matematika": "Matematik", "IPA": "Sains", "IPS": "Sejarah", "Bahasa Inggris": "Bahasa Inggeris", "Informatika": "Teknologi Maklumat", "PPKn": "Pendidikan Sivik dan Kewarganegaraan", "PJOK": "Pendidikan Jasmani dan Kesihatan", "Seni Budaya": "Pendidikan Seni Visual" },
  th: { "Bahasa Indonesia": "ภาษาไทย", "Matematika": "คณิตศาสตร์", "IPA": "วิทยาศาสตร์", "IPS": "สังคมศึกษา", "Bahasa Inggris": "ภาษาอังกฤษ", "Informatika": "วิทยาการคำนวณ", "PPKn": "หน้าที่พลเมือง", "PJOK": "พลศึกษา", "Seni Budaya": "ศิลปะ" },
  jp: { "Bahasa Indonesia": "国語", "Matematika": "数学", "IPA": "理科", "IPS": "社会", "Bahasa Inggris": "外国語（英語）", "Informatika": "情報", "PPKn": "公民", "PJOK": "保健体育", "Seni Budaya": "美術" },
  vn: { "Bahasa Indonesia": "Ngữ văn", "Matematika": "Toán", "IPA": "Khoa học tự nhiên", "IPS": "Khoa học xã hội", "Bahasa Inggris": "Tiếng Anh", "Informatika": "Tin học", "PPKn": "Giáo dục công dân", "PJOK": "Giáo dục thể chất", "Seni Budaya": "Nghệ thuật" },
  kh: { "Bahasa Indonesia": "ភាសាខ្មែរ", "Matematika": "គណិតវិទ្យា", "IPA": "វិទ្យាសាស្ត្រ", "IPS": "សិក្សាសង្គម", "Bahasa Inggris": "ភាសាអង់គ្លេស", "Informatika": "ព័ត៌មានវិទ្យា", "PPKn": "ពលរដ្ឋវិទ្យា", "PJOK": "អប់រំកាយ", "Seni Budaya": "សិល្បៈ" },
  cn: { "Bahasa Indonesia": "语文", "Matematika": "数学", "IPA": "科学", "IPS": "社会", "Bahasa Inggris": "英语", "Informatika": "信息技术", "PPKn": "道德与法治", "PJOK": "体育", "Seni Budaya": "美术" },
  ua: { "Bahasa Indonesia": "Українська мова", "Matematika": "Математика", "IPA": "Природознавство", "IPS": "Суспільствознавство", "Bahasa Inggris": "Іноземна мова", "Informatika": "Інформатика", "PPKn": "Громадянська освіта", "PJOK": "Фізична культура", "Seni Budaya": "Мистецтво" },
  pl: { "Bahasa Indonesia": "Język polski", "Matematika": "Matematyka", "IPA": "Przyroda", "IPS": "Historia i społeczeństwo", "Bahasa Inggris": "Język angielski", "Informatika": "Informatyka", "PPKn": "Wiedza o społeczeństwie", "PJOK": "Wychowanie fizyczne", "Seni Budaya": "Plastyka" },
  kr: { "Bahasa Indonesia": "국어", "Matematika": "수학", "IPA": "과학", "IPS": "사회", "Bahasa Inggris": "영어", "Informatika": "정보", "PPKn": "도덕", "PJOK": "체육", "Seni Budaya": "미술" },
  kp: { "Bahasa Indonesia": "국어", "Matematika": "수학", "IPA": "과학", "IPS": "사회", "Bahasa Inggris": "영어", "Informatika": "정보", "PPKn": "도덕", "PJOK": "체육", "Seni Budaya": "미술" },
  sa: { "Bahasa Indonesia": "اللغة العربية", "Matematika": "الرياضيات", "IPA": "العلوم", "IPS": "الدراسات الاجتماعية", "Bahasa Inggris": "اللغة الإنجليزية", "Informatika": "الحاسوب", "PPKn": "التربية الوطنية", "PJOK": "التربية البدنية", "Seni Budaya": "التربية الفنية" },
  ps: { "Bahasa Indonesia": "اللغة العربية", "Matematika": "الرياضيات", "IPA": "العلوم", "IPS": "الدراسات الاجتماعية", "Bahasa Inggris": "اللغة الإنجليزية", "Informatika": "الحاسوب", "PPKn": "التربية الوطنية", "PJOK": "التربية البدنية", "Seni Budaya": "التربية الفنية" }
};
/* normalisasi nilai mapel lama (nama Inggris dari riwayat/draf lama) ke kunci internal */
const subjectKey = v => SUBJECT_MAP_EN_ID[v] || v;
/* label mapel untuk ditampilkan/dokumen, mengikuti negara (id mengikuti toggle id/en) */
const subjectLabel = (key, code) => {
  const k = subjectKey(key);
  if (!code || code === "id") return (typeof mode !== "undefined" && mode === "en") ? (SUBJECT_MAP_ID_EN[k] || k) : k;
  return (SUBJECT_LABELS[code] && SUBJECT_LABELS[code][k]) || SUBJECT_MAP_ID_EN[k] || k;
};
/* bangun ulang opsi #subject: nilai = kunci internal, teks = label bahasa negara */
function buildSubjectOptions() {
  const el = $("subject"); if (!el) return;
  const code = $("country") ? $("country").value : "id";
  const cur = subjectKey(el.value);
  el.innerHTML = Object.keys(SUBJECTS_ID).map(k => `<option value="${esc(k)}">${esc(subjectLabel(k, code))}</option>`).join("");
  el.value = Object.keys(SUBJECTS_ID).includes(cur) ? cur : Object.keys(SUBJECTS_ID)[0];
}
/* semester is stored as "1"/"2" regardless of language; old saves may hold labels */
const semNum = v => (v === "Genap" || v === "2" || v === "Semester 2" ? "2" : "1");
const semLabel = (v, m) => { const n = semNum(v); return m === "en" ? (n === "2" ? "Semester 2" : "Semester 1") : (n === "2" ? "Genap" : "Ganjil"); };

function generateRPP(input, mode) {
  mode = mode || "id";
  /* negara selain Indonesia memakai template autentik negaranya sendiri */
  if (input.country && input.country !== "id") {
    const countryDoc = buildCountryDoc({ ...input, mode });
    if (countryDoc) return countryDoc;
  }
  const en = mode === "en";
  const { subject, kelas, topik, jp, semester, guru, sekolah } = input;
  const sem = semNum(semester);
  const KB = en ? SUBJECTS_EN : SUBJECTS_ID;
  /* nilai mapel disimpan sebagai kunci internal Indonesia; normalisasi dulu
     (riwayat/draf lama mungkin menyimpan nama Inggris) */
  const subjKey = subjectKey(subject);
  const subjectName = en ? (SUBJECT_MAP_ID_EN[subjKey] || Object.keys(KB)[0]) : (SUBJECTS_ID[subjKey] ? subjKey : Object.keys(KB)[0]);
  const sub = KB[subjectName];
  const safeKelas = JP_MINUTES[kelas] ? String(kelas) : "7";
  const fase = PHASE_OF(Number(safeKelas));
  const jpNum = Math.min(4, Math.max(1, Number(jp) || 1));
  const level = Number(safeKelas) <= 6 ? "SD" : Number(safeKelas) <= 9 ? "SMP" : "SMA";
  const perJP = en ? 45 : JP_MINUTES[safeKelas];
  const menit = perJP * jpNum;
  /* jumlah pertemuan mengikuti JP (min 2, maks 6); menit dibagi rata per pertemuan */
  const pertemuan = Math.min(6, Math.max(2, Number(input.pertemuan) || Math.min(6, Math.max(2, jpNum))));
  const menitPerPertemuan = Math.round(menit / pertemuan);
  const modelKey = MODELS[input.model] ? input.model : "pbl";
  const modelDef = MODELS[modelKey];
  const seed = Math.abs(hash(topik + subjectName + safeKelas));
  const inti = modelDef.steps
    ? modelDef.steps[en ? "en" : "id"].map(a => a.replaceAll("{topik}", topik))
    : sub.inti.map(a => a.replaceAll("{topik}", topik));
  const pendahuluan = pick(en ? PENDAHULUAN_EN : PENDAHULUAN, seed).replaceAll("{topik}", topik);
  const penutup = pick(en ? PENUTUP_EN : PENUTUP, seed + 7).replaceAll("{topik}", topik);
  const PL = en ? PPP_EN : PPP;
  const ppp = [PL[seed % 6], PL[(seed + 2) % 6], PL[(seed + 4) % 6]];
  const tp = en ? [
    `Students can understand the concept of ${topik} and explain it in their own words.`,
    `Students can apply ${topik} to solve a problem or complete a given task.`,
    `Students can communicate what they learned about ${topik} orally and/or in writing with confidence.`
  ] : [
    `Peserta didik mampu memahami konsep ${topik} dan menjelaskan dengan bahasa sendiri.`,
    `Peserta didik mampu menerapkan ${topik} untuk menyelesaikan masalah atau tugas yang diberikan.`,
    `Peserta didik mampu mengomunikasikan hasil belajar tentang ${topik} secara lisan dan/atau tertulis dengan percaya diri.`
  ];
  const atpFocus = en ? ["practice and group discussion", "guided exercises and feedback", "case analysis and problem solving"] : ["berlatih dan berdiskusi dalam kelompok", "latihan terbimbing dan umpan balik", "analisis kasus dan pemecahan masalah"];
  const atp = [];
  for (let i = 1; i <= pertemuan; i++) {
    const mnt = en ? ` (±${menitPerPertemuan} min)` : ` (±${menitPerPertemuan} menit)`;
    if (i === 1) atp.push(en ? `Meeting 1: Getting to know ${topik}: understanding the basic concept and examples${mnt}.` : `Pertemuan 1: Mengenal ${topik}: memahami konsep dasar dan contohnya${mnt}.`);
    else if (i === pertemuan) atp.push(en ? `Meeting ${i}: Applying ${topik}: completing a task/project and presenting the result${mnt}.` : `Pertemuan ${i}: Menerapkan ${topik}: mengerjakan tugas/proyek dan mempresentasikan hasilnya${mnt}.`);
    else atp.push(en ? `Meeting ${i}: Going deeper into ${topik}: ${atpFocus[(i - 2) % atpFocus.length]}${mnt}.` : `Pertemuan ${i}: Mendalami ${topik}: ${atpFocus[(i - 2) % atpFocus.length]}${mnt}.`);
  }
  const model = modelDef.text[en ? "en" : "id"].replaceAll("{topik}", topik);
  const media = en
    ? ["Whiteboard / projector", "Student Worksheet, see Appendix", "Sample text/picture/video about " + topik, subjectName + " textbook, grade " + safeKelas]
    : ["Papan tulis / proyektor", "Lembar Kerja Peserta Didik (LKPD), lihat Lampiran", "Contoh teks/gambar/video tentang " + topik, "Buku paket " + subjectName + " kelas " + safeKelas];
  const diagnostik = en ? [
    `What do you already know about ${topik}?`,
    `Have you ever come across ${topik} in everyday life? Tell us about it.`,
    `Why do you think ${topik} is important to learn?`
  ] : [
    `Apa yang sudah kamu ketahui tentang ${topik}?`,
    `Pernahkah kamu menemukan ${topik} dalam kehidupan sehari-hari? Ceritakan.`,
    `Menurutmu, mengapa ${topik} penting untuk dipelajari?`
  ];
  const rubrik = en ? [
    ["Conceptual understanding", "Does not yet understand " + topik, "Understands parts of " + topik, "Understands " + topik + " well", "Understands " + topik + " deeply and can explain it to others"],
    ["Skills", "Cannot complete the task yet", "Completes the task with much help", "Completes the task independently", "Completes the task independently and creatively"],
    ["Attitude & participation", "Passive, not engaged", "Engaged when prompted", "Actively participates and collaborates", "Active, takes initiative, and helps peers"]
  ] : [
    ["Pemahaman konsep", "Belum memahami konsep " + topik, "Memahami sebagian konsep " + topik, "Memahami konsep " + topik + " dengan baik", "Memahami konsep " + topik + " secara mendalam dan bisa menjelaskan kepada orang lain"],
    ["Keterampilan", "Belum mampu menyelesaikan tugas", "Menyelesaikan tugas dengan banyak bantuan", "Menyelesaikan tugas secara mandiri", "Menyelesaikan tugas secara mandiri dan kreatif"],
    ["Sikap & partisipasi", "Pasif, tidak terlibat", "Terlibat jika diminta", "Aktif berpartisipasi dan bekerja sama", "Aktif, inisiatif, dan membantu teman"]
  ];
  const lkpd = en ? [
    { t: `Look at the sample about ${topik} from the teacher, then write down 3 important things you found.`, a: `Three important points from the ${topik} sample (answers vary; the teacher checks accuracy).` },
    { t: `Discuss with your deskmate: what is challenging about ${topik} and how can it be overcome?`, a: `A challenge students identified, with a way to overcome it; the teacher judges how logical the answer is.` },
    { t: `Complete the task about ${topik} on your own, then swap with a classmate to check each other's work.`, a: `The task completed correctly; the peer-check result is noted.` },
    { t: `Write down one question about ${topik} that still makes you curious.`, a: `A relevant unanswered question about ${topik}.` }
  ] : [
    { t: `Amati contoh tentang ${topik} yang diberikan guru, lalu tuliskan 3 hal penting yang kamu temukan.`, a: `Tiga hal penting dari contoh ${topik} (jawaban siswa bervariasi; guru memeriksa ketepatan isinya).` },
    { t: `Diskusikan dengan teman sebangkumu: apa tantangan dalam memahami ${topik} dan bagaimana cara mengatasinya?`, a: `Tantangan yang diidentifikasi siswa beserta cara mengatasinya; guru menilai kelogisan jawaban.` },
    { t: `Kerjakan tugas tentang ${topik} secara mandiri, lalu tukarkan dengan teman untuk saling memeriksa.`, a: `Tugas selesai dengan benar; hasil saling periksa dicatat.` },
    { t: `Tuliskan satu pertanyaan tentang ${topik} yang masih membuatmu penasaran.`, a: `Pertanyaan relevan tentang ${topik} yang belum terjawab.` }
  ];
  const qCount = [3, 5, 10].includes(Number(input.qCount)) ? Number(input.qCount) : 3;
  const soal = buildSoal(mode, input.qType || "mc", qCount, topik);
  /* KKTP: interval nilai + predikat untuk topik ini */
  const kktp = en ? [
    ["90-100", "Excellent", `Masters ${topik} deeply and can explain it to others.`],
    ["75-89", "Good", `Masters ${topik} well and completes tasks independently.`],
    ["60-74", "Fair", `Understands parts of ${topik}; still needs guidance.`],
    ["Below 60", "Needs Guidance", `Has not yet mastered ${topik}; needs remedial work and support.`]
  ] : [
    ["90-100", "Sangat Baik", `Menguasai ${topik} secara mendalam dan dapat menjelaskan kepada orang lain.`],
    ["75-89", "Baik", `Menguasai ${topik} dengan baik dan menyelesaikan tugas secara mandiri.`],
    ["60-74", "Cukup", `Memahami sebagian ${topik}; masih perlu bimbingan.`],
    ["< 60", "Perlu Bimbingan", `Belum menguasai ${topik}; perlu remedial dan pendampingan.`]
  ];
  /* Program Semester: satu baris per pertemuan + satu baris pengulangan/penilaian */
  const progsem = [];
  for (let i = 1; i <= pertemuan; i++) {
    const materi = i === 1
      ? (en ? `Getting to know ${topik}: basic concept and examples` : `Mengenal ${topik}: konsep dasar dan contoh`)
      : i === pertemuan
        ? (en ? `Applying ${topik}: task/project and presentation` : `Menerapkan ${topik}: tugas/proyek dan presentasi`)
        : (en ? `Going deeper into ${topik}: ${atpFocus[(i - 2) % atpFocus.length]}` : `Mendalami ${topik}: ${atpFocus[(i - 2) % atpFocus.length]}`);
    const kegiatan = i === 1
      ? (en ? "Introducing the concept and examples" : "Pengenalan konsep dan contoh")
      : i === pertemuan
        ? (en ? "Presentation and assessment" : "Presentasi dan penilaian")
        : (en ? "Practice and group discussion" : "Latihan dan diskusi kelompok");
    progsem.push([String(i), materi, kegiatan]);
  }
  progsem.push([String(pertemuan + 1), en ? `Review and assessment of ${topik}` : `Pengulangan dan penilaian ${topik}`, en ? "Test and reflection" : "Ulangan dan refleksi"]);
  const dateStr = new Date().toLocaleDateString(en ? "en-US" : "id-ID", { day: "numeric", month: "long", year: "numeric" });
  return {
    meta: { subject: subjectName, kelas: safeKelas, fase, topik, jp: jpNum, menit, pertemuan, menitPerPertemuan, model: modelKey, semester: sem, guru, sekolah, mode, tanggal: dateStr },
    identitas: [
      ["Nama Sekolah", sekolah || "................................"],
      ["Mata Pelajaran", subjectName],
      ["Kelas / Fase", en ? `Grade ${safeKelas} / ${PHASE_NAME_EN[fase]}` : `Kelas ${safeKelas} / ${PHASE_NAME[fase]}`],
      ["Semester", semLabel(sem, mode)],
      ["Alokasi Waktu", en ? `${jpNum} ${jpNum === 1 ? "period" : "periods"} x ${perJP} min (${menit} min)` : `${jpNum} JP x ${perJP} menit (${menit} menit)`],
      ["Materi / Topik", topik],
      ["Guru", guru || "................................"],
      ["Tanggal", dateStr]
    ],
    cp: sub.cp[level],
    tp, atp, ppp, model, media, pendahuluan, inti, penutup,
    asesmen: sub.asesmen.replaceAll("{topik}", topik) + modelDef.asesmenExtra[en ? "en" : "id"].replaceAll("{topik}", topik),
    diagnostik, rubrik, lkpd, soal, kktp, progsem
  };
}

/* ================= 17 NEGARA: template RPP/Modul Ajar per negara ================= */
/* Struktur tiap negara mengikuti riset format resmi (report.md + report-expansion.md di
   ~/workspace/research_notes/lesson-plan-formats-4-countries-20261204-1357/).
   FAKTA KUNCI DARI RISET: tidak satu pun negara yang punya satu blanko nasional wajib —
   yang mengikat adalah kurikulum/standar; blanko ditetapkan kementerian, otoritas daerah,
   lembaga pelatihan guru, atau sekolah. Template di sini adalah format standar/lazim
   per negara ("standard / widely used"), BUKAN "formulir resmi kementerian".
   Isi kegiatan disusun sebagai draf dalam bahasa negara itu (DOC_STR) dengan fase
   model tradisi negara itu (COUNTRY_MODELS); heading, nama fase, dan struktur
   tabel memakai istilah lokal negara itu. Kamboja memakai bahasa Inggris
   mengikuti contoh SEAMEO; Korea Utara tidak dibuatkan format. */

const COUNTRY_LIST = [
  { code: "id", label: "Indonesia", labelEn: "Indonesia", labelNative: "Indonesia" },
  { code: "us", label: "Amerika Serikat", labelEn: "United States", labelNative: "United States" },
  { code: "ru", label: "Rusia", labelEn: "Russia", labelNative: "Россия" },
  { code: "de", label: "Jerman", labelEn: "Germany", labelNative: "Deutschland" },
  { code: "fr", label: "Prancis", labelEn: "France", labelNative: "France" },
  { code: "my", label: "Malaysia", labelEn: "Malaysia", labelNative: "Malaysia" },
  { code: "th", label: "Thailand", labelEn: "Thailand", labelNative: "ประเทศไทย" },
  { code: "jp", label: "Jepang", labelEn: "Japan", labelNative: "日本" },
  { code: "au", label: "Australia", labelEn: "Australia", labelNative: "Australia" },
  { code: "vn", label: "Vietnam", labelEn: "Vietnam", labelNative: "Việt Nam" },
  { code: "kh", label: "Kamboja", labelEn: "Cambodia", labelNative: "កម្ពុជា" },
  { code: "cn", label: "Tiongkok", labelEn: "China", labelNative: "中国" },
  { code: "ua", label: "Ukraina", labelEn: "Ukraine", labelNative: "Україна" },
  { code: "pl", label: "Polandia", labelEn: "Poland", labelNative: "Polska" },
  { code: "kr", label: "Korea Selatan", labelEn: "South Korea", labelNative: "대한민국" },
  { code: "kp", label: "Korea Utara", labelEn: "North Korea", labelNative: "북한" },
  { code: "sa", label: "Arab Saudi", labelEn: "Saudi Arabia", labelNative: "السعودية" },
  { code: "ps", label: "Palestina", labelEn: "Palestine", labelNative: "فلسطين" }
];
const COUNTRY_CODES = COUNTRY_LIST.map(c => c.code);
const countryLabel = (code, m) => {
  const c = COUNTRY_LIST.find(x => x.code === code);
  if (!c) return code;
  if (m === "id") return c.label;
  if (m === "en" || m === "us" || m === "au") return c.labelEn;
  return c.labelNative || c.labelEn;
};

/* bagi total menit ke beberapa fase sesuai bobot; jumlah hasil = total */
function splitMin(total, weights) {
  const sum = weights.reduce((a, b) => a + b, 0);
  const raw = weights.map(w => Math.max(1, Math.round(total * w / sum)));
  let diff = total - raw.reduce((a, b) => a + b, 0);
  let i = raw.length - 1;
  while (diff !== 0) { raw[i] += diff > 0 ? 1 : -1; diff += diff > 0 ? -1 : 1; i = (i - 1 + raw.length) % raw.length; }
  return raw;
}

/* ---------- kit konten draf untuk dokumen negara ---------- */
/* Isi draf memakai DOC_STR (bahasa negara itu) + COUNTRY_MODELS (fase model
   tradisi negara itu). Heading, nama fase, dan struktur tabel selalu memakai
   istilah lokal negara itu. */
function countryKit(input) {
  const code = input.country || "id";
  const d = DOC_STR[code] || DOC_STR.us;
  const fill = s => String(s).replaceAll("{topik}", input.topik).replaceAll("{kelas}", String(input.kelas || "7"));
  /* nama mapel tampil dalam bahasa negara itu (label lokal per negara) */
  const subjectName = subjectLabel(input.subject, code);
  const safeKelas = JP_MINUTES[input.kelas] ? String(input.kelas) : "7";
  const jpNum = Math.min(4, Math.max(1, Number(input.jp) || 1));
  const perJP = code === "my" ? JP_MINUTES[safeKelas] : 45;
  const menit = perJP * jpNum;
  const pertemuan = Math.min(6, Math.max(2, Number(input.pertemuan) || Math.min(6, Math.max(2, jpNum))));
  const mpp = Math.round(menit / pertemuan);
  const modelKey = ["pbl", "pjbl", "discovery", "inquiry"].includes(input.model) ? input.model : "pbl";
  const mi = modelInfo(code, modelKey);
  const dateStr = new Date().toLocaleDateString(d.locale || "en-US", { day: "numeric", month: "long", year: "numeric" });
  return {
    code, subject: subjectName, kelas: safeKelas, topik: input.topik, jp: jpNum, menit, pertemuan, mpp,
    guru: input.guru || "", sekolah: input.sekolah || "", semester: semNum(input.semester),
    tanggal: dateStr, modelKey,
    obj: d.obj.map(fill),
    steps: mi.steps.map(fill),
    open: fill(d.open),
    close: fill(d.close),
    assess: fill(d.assess),
    diag: d.diag.map(fill),
    media: d.media.map(fill),
    appIntro: d.appIntro
  };
}

/* ================= ISI DOKUMEN PER BAHASA NEGARA ================= */
/* DOC_STR[code]: template isi draf (tujuan, pembuka/penutup, asesmen, pertanyaan
   diagnostik, media, lampiran, catatan, kaki dokumen, judul seksi model) dalam
   bahasa negara itu. {topik} diganti topik guru. Isi mata pelajaran yang
   spesifik tetap generik — draf, bukan klaim kurikulum. */
const DOC_STR = {
  us: {
    locale: "en-US",
    obj: ["Students can understand the concept of {topik} and explain it in their own words.", "Students can apply {topik} to solve a problem or complete a given task.", "Students can communicate what they learned about {topik} orally and/or in writing with confidence."],
    open: "The teacher opens with a greeting and a quick hook: a surprising example or question about {topik} that connects to students' everyday life, then states today's objective.",
    close: "The teacher and students summarize together what was learned about {topik}; each student names one new thing they learned today and one question they still have.",
    assess: "Formative: observation of discussion participation and draft work on {topik}. Summative: a complete written piece about {topik} with a scoring rubric.",
    diag: ["What do you already know about {topik}?", "Have you ever come across {topik} in everyday life? Tell us about it.", "Why do you think {topik} is important to learn?"],
    media: ["Whiteboard / projector", "Student Worksheet, see Appendix", "Sample text/picture/video about {topik}", "Textbook, grade {kelas}"],
    appIntro: "Sample tasks about {topik} (draft in English — adapt to your class before use).",
    noteDraft: "Activity content is written in English as a draft — adapt it to the local language before use.",
    foot: "Made with RPP AI. Automatic draft — the teacher reviews and adapts it before use.",
    modelTitle: "Teaching Model" },
  au: {
    locale: "en-AU",
    obj: ["Students can understand the concept of {topik} and explain it in their own words.", "Students can apply {topik} to solve a problem or complete a given task.", "Students can communicate what they learned about {topik} orally and/or in writing with confidence."],
    open: "The teacher opens with a greeting and a quick hook: a surprising example or question about {topik} that connects to students' everyday life, then shares the Learning Intention for today.",
    close: "The teacher and students summarise together what was learned about {topik}; students complete an exit ticket naming one new thing they learned today.",
    assess: "Formative: teacher observation and an exit ticket on {topik}. Summative: a complete written piece about {topik} with a marking rubric.",
    diag: ["What do you already know about {topik}?", "Have you ever come across {topik} in everyday life? Tell us about it.", "Why do you think {topik} is important to learn?"],
    media: ["Whiteboard / projector", "Student worksheet, see Appendix", "Sample text/picture/video about {topik}", "Textbook, Year {kelas}"],
    appIntro: "Sample tasks about {topik} (draft in English — adapt to your class before use).",
    noteDraft: "Activity content is written in English as a draft — adapt it to the local language before use.",
    foot: "Made with RPP AI. Automatic draft — the teacher reviews and adapts it before use.",
    modelTitle: "Teaching Model" },
  my: {
    locale: "ms-MY",
    obj: ["Murid dapat memahami konsep {topik} dan menjelaskan dengan bahasa sendiri.", "Murid dapat mengaplikasikan {topik} untuk menyelesaikan masalah atau tugasan yang diberikan.", "Murid dapat menyampaikan hasil pembelajaran tentang {topik} secara lisan dan/atau bertulis dengan yakin."],
    open: "Guru memulakan pengajaran dengan salam dan set induksi: contoh atau soalan menarik tentang {topik} yang dikaitkan dengan pengalaman murid, kemudian menyatakan objektif hari ini.",
    close: "Guru dan murid merumuskan bersama-sama pembelajaran tentang {topik}; setiap murid menyatakan satu perkara baharu yang dipelajari hari ini.",
    assess: "Formatif: pemerhatian penyertaan murid dalam perbincangan dan draf kerja tentang {topik}. Sumatif: hasil kerja bertulis yang lengkap tentang {topik} beserta rubrik.",
    diag: ["Apakah yang sudah kamu ketahui tentang {topik}?", "Pernahkah kamu menemui {topik} dalam kehidupan seharian? Ceritakan.", "Pada pendapatmu, mengapakah {topik} penting untuk dipelajari?"],
    media: ["Papan tulis / projektor", "Lembaran Kerja, lihat Lampiran", "Contoh teks/gambar/video tentang {topik}", "Buku teks, kelas {kelas}"],
    appIntro: "Contoh tugasan tentang {topik} (draf dalam Bahasa Melayu — sesuaikan dengan kelas anda sebelum digunakan).",
    noteDraft: "Isi kegiatan ditulis dalam Bahasa Melayu sebagai draf.",
    foot: "Dihasilkan dengan RPP AI. Draf automatik — guru menyemak dan menyesuaikan sebelum digunakan.",
    modelTitle: "Model Pengajaran" },
  ru: {
    locale: "ru-RU",
    obj: ["Учащиеся смогут понять {topik} и объяснить это своими словами.", "Учащиеся смогут применить знания о {topik} для решения задачи или выполнения задания.", "Учащиеся смогут уверенно рассказать о том, что узнали о {topik}, устно и/или письменно."],
    open: "Учитель начинает урок с приветствия и короткого мотивирующего примера: неожиданный пример или вопрос о {topik}, связанный с повседневной жизнью учащихся, затем сообщает цель урока.",
    close: "Учитель и учащиеся вместе подводят итог урока о {topik}: каждый называет одно новое знание, полученное сегодня, и один вопрос, который остался.",
    assess: "Текущий контроль: наблюдение за участием в обсуждении и черновые работы по {topik}. Итоговый контроль: завершённая письменная работа о {topik} с критериями оценивания.",
    diag: ["Что вы уже знаете о {topik}?", "Встречались ли вы с {topik} в повседневной жизни? Расскажите.", "Почему, по-вашему, важно изучать {topik}?"],
    media: ["Доска / проектор", "Рабочий лист, см. Приложение", "Образец текста/картинки/видео о {topik}", "Учебник, {kelas} класс"],
    appIntro: "Примеры заданий по теме «{topik}» (черновик на русском языке — адаптируйте к своему классу).",
    noteDraft: "Содержание заданий написано на русском языке как черновик — адаптируйте его перед использованием.",
    foot: "Сделано с помощью RPP AI. Автоматический черновик — учитель проверяет и адаптирует его перед использованием.",
    modelTitle: "Модель обучения" },
  ua: {
    locale: "uk-UA",
    obj: ["Учні зможуть зрозуміти {topik} і пояснити це своїми словами.", "Учні зможуть застосувати знання про {topik} для розв'язання задачі або виконання завдання.", "Учні зможуть упевнено розповісти про те, що дізналися про {topik}, усно та/або письмово."],
    open: "Учитель починає урок із привітання та короткого мотивувального прикладу: несподіваний приклад або запитання про {topik}, пов'язане з повсякденним життям учнів, далі повідомляє мету уроку.",
    close: "Учитель і учні разом підбивають підсумок уроку про {topik}: кожен називає одне нове знання, здобуте сьогодні, та одне запитання, що лишилося.",
    assess: "Поточне оцінювання: спостереження за участю в обговоренні та чернетки робіт про {topik}. Підсумкове оцінювання: завершена письмова робота про {topik} з критеріями оцінювання.",
    diag: ["Що ви вже знаєте про {topik}?", "Чи траплялося вам {topik} у повсякденному житті? Розкажіть.", "Чому, на вашу думку, важливо вивчати {topik}?"],
    media: ["Дошка / проєктор", "Робочий аркуш, див. Додаток", "Зразок тексту/картинки/відео про {topik}", "Підручник, {kelas} клас"],
    appIntro: "Приклади завдань за темою «{topik}» (чернетка українською мовою — адаптуйте до свого класу).",
    noteDraft: "Зміст завдань написано українською мовою як чернетка — адаптуйте його перед використанням.",
    foot: "Зроблено за допомогою RPP AI. Автоматична чернетка — учитель перевіряє й адаптує її перед використанням.",
    modelTitle: "Модель навчання" },
  pl: {
    locale: "pl-PL",
    obj: ["Uczniowie potrafią zrozumieć {topik} i wyjaśnić to własnymi słowami.", "Uczniowie potrafią zastosować wiedzę o {topik} do rozwiązania zadania.", "Uczniowie potrafią z pewnością opowiedzieć o tym, czego nauczyli się o {topik}, ustnie i/lub pisemnie."],
    open: "Nauczyciel rozpoczyna lekcję od powitania i krótkiego wprowadzenia: zaskakujący przykład lub pytanie o {topik}, powiązane z codziennym życiem uczniów, a następnie przedstawia cel lekcji.",
    close: "Nauczyciel i uczniowie wspólnie podsumowują lekcję o {topik}: każdy wymienia jedną nową rzecz, której nauczył się dziś, i jedno pytanie, które pozostało.",
    assess: "Ocenianie bieżące: obserwacja udziału w dyskusji i prac roboczych o {topik}. Ocenianie podsumowujące: pełna praca pisemna o {topik} z kryteriami oceniania.",
    diag: ["Co już wiesz o {topik}?", "Czy spotkałeś(-aś) się z {topik} w codziennym życiu? Opowiedz.", "Dlaczego Twoim zdaniem warto uczyć się o {topik}?"],
    media: ["Tablica / rzutnik", "Karta pracy, zob. Załącznik", "Przykładowy tekst/obraz/film o {topik}", "Podręcznik, klasa {kelas}"],
    appIntro: "Przykładowe zadania na temat „{topik}” (szkic w języku polskim — dostosuj do swojej klasy).",
    noteDraft: "Treść zadań napisana jest w języku polskim jako szkic — dostosuj ją przed użyciem.",
    foot: "Utworzono za pomocą RPP AI. Automatyczny szkic — nauczyciel sprawdza go i dostosowuje przed użyciem.",
    modelTitle: "Model nauczania" },
  de: {
    locale: "de-DE",
    obj: ["Die Schülerinnen und Schüler können {topik} verstehen und mit eigenen Worten erklären.", "Die Schülerinnen und Schüler können {topik} anwenden, um ein Problem zu lösen oder eine Aufgabe zu bearbeiten.", "Die Schülerinnen und Schüler können sicher mitteilen, was sie über {topik} gelernt haben — mündlich und/oder schriftlich."],
    open: "Die Lehrkraft beginnt die Stunde mit einer Begrüßung und einem kurzen motivierenden Einstieg: ein überraschendes Beispiel oder eine Frage zu {topik} aus dem Alltag der Lernenden; anschließend wird das Stundenziel genannt.",
    close: "Lehrkraft und Lernende fassen gemeinsam zusammen, was sie über {topik} gelernt haben; jede und jeder nennt eine neue Erkenntnis des Tages und eine offene Frage.",
    assess: "Formativ: Beobachtung der Beteiligung an der Diskussion und der Entwürfe zu {topik}. Summativ: eine vollständige schriftliche Arbeit zu {topik} mit Bewertungsraster.",
    diag: ["Was wisst ihr schon über {topik}?", "Seid ihr {topik} schon einmal im Alltag begegnet? Erzählt davon.", "Warum ist es eurer Meinung nach wichtig, {topik} zu lernen?"],
    media: ["Tafel / Beamer", "Arbeitsblatt, siehe Anhang", "Beispieltext/-bild/-video zu {topik}", "Lehrbuch, Klasse {kelas}"],
    appIntro: "Beispielaufgaben zum Thema „{topik}” (Entwurf auf Deutsch — bitte an Ihre Klasse anpassen).",
    noteDraft: "Die Aufgabeninhalte sind als Entwurf auf Deutsch verfasst — bitte vor der Verwendung anpassen.",
    foot: "Erstellt mit RPP AI. Automatischer Entwurf — die Lehrkraft prüft ihn und passt ihn vor der Verwendung an.",
    modelTitle: "Unterrichtsmodell" },
  fr: {
    locale: "fr-FR",
    obj: ["Les élèves seront capables de comprendre {topik} et de l'expliquer avec leurs propres mots.", "Les élèves seront capables d'appliquer {topik} pour résoudre un problème ou réaliser une tâche.", "Les élèves seront capables de communiquer avec assurance ce qu'ils ont appris sur {topik}, à l'oral et/ou à l'écrit."],
    open: "L'enseignant ouvre la séance par un accueil et une accroche courte : un exemple surprenant ou une question sur {topik}, liée à la vie quotidienne des élèves, puis il énonce l'objectif de la séance.",
    close: "L'enseignant et les élèves font ensemble le bilan de la séance sur {topik} ; chacun nomme une chose nouvelle apprise aujourd'hui et une question qui reste ouverte.",
    assess: "Évaluation formative : observation de la participation aux discussions et des brouillons sur {topik}. Évaluation sommative : un travail écrit complet sur {topik} avec une grille d'évaluation.",
    diag: ["Que savez-vous déjà sur {topik} ?", "Avez-vous déjà rencontré {topik} dans la vie quotidienne ? Racontez.", "Pourquoi pensez-vous qu'il est important d'apprendre {topik} ?"],
    media: ["Tableau / vidéoprojecteur", "Fiche d'activités, voir Annexe", "Exemple de texte/image/vidéo sur {topik}", "Manuel, {kelas}e année"],
    appIntro: "Exemples d'activités sur « {topik} » (brouillon en français — à adapter à votre classe).",
    noteDraft: "Le contenu des activités est rédigé en français comme brouillon — à adapter avant utilisation.",
    foot: "Créé avec RPP AI. Brouillon automatique — l'enseignant le relit et l'adapte avant utilisation.",
    modelTitle: "Modèle pédagogique" }
};

Object.assign(DOC_STR, {
  jp: {
    locale: "ja-JP",
    obj: ["{topik}について理解し、自分の言葉で説明することができる。", "{topik}を活用して、問題を解決したり、課題に取り組んだりすることができる。", "{topik}について学んだことを、口頭や文章で自信をもって伝えることができる。"],
    open: "教師は挨拶と短い導入から授業を始める。{topik}に関する身近な例や問いかけで興味を引き、本時のめあてを示す。",
    close: "教師と生徒で、{topik}について学んだことを一緒にまとめる。生徒一人一人が、今日学んだ新しいことと、まだ残っている問いを挙げる。",
    assess: "形成的評価：話し合いへの参加や{topik}に関する下書きの観察。総括的評価：{topik}についての完成した記述と評価規準による評価。",
    diag: ["{topik}について、すでに何を知っていますか。", "日常生活で{topik}に出会ったことがありますか。話してみましょう。", "{topik}を学ぶことがなぜ大切だと思いますか。"],
    media: ["黒板／プロジェクター", "ワークシート（付録参照）", "{topik}に関する資料（文章・画像・動画）", "教科書（{kelas}年）"],
    appIntro: "「{topik}」に関する課題例（日本語の下書き — 学級に合わせて調整してください）。",
    noteDraft: "活動の内容は日本語の下書きです。使用前に調整してください。",
    foot: "RPP AIで作成。自動の下書きです。授業で使う前に教師が確認し、調整してください。",
    modelTitle: "学習モデル" },
  kr: {
    locale: "ko-KR",
    obj: ["학생은 {topik}의 개념을 이해하고 자신의 말로 설명할 수 있다.", "학생은 {topik}을(를) 활용하여 문제를 해결하거나 과제를 수행할 수 있다.", "학생은 {topik}에 대해 배운 내용을 말이나 글로 자신 있게 전달할 수 있다."],
    open: "교사는 인사와 짧은 도입으로 수업을 시작한다. 학생들의 일상과 연결되는 {topik}에 대한 흥미로운 예나 질문을 제시한 뒤 오늘의 학습 목표를 안내한다.",
    close: "교사와 학생이 함께 {topik}에 대해 배운 내용을 정리한다. 학생마다 오늘 새로 배운 것과 아직 남은 질문을 하나씩 말한다.",
    assess: "형성 평가: 토론 참여와 {topik}에 대한 초안 관찰. 총괄 평가: {topik}에 대한 완성된 글과 평가 기준에 따른 평가.",
    diag: ["{topik}에 대해 이미 무엇을 알고 있나요?", "일상생활에서 {topik}을(를) 접한 적이 있나요? 이야기해 보세요.", "{topik}을(를) 배우는 것이 왜 중요하다고 생각하나요?"],
    media: ["칠판／프로젝터", "학습지(부록 참조)", "{topik} 관련 자료(글·그림·영상)", "교과서({kelas}학년)"],
    appIntro: "「{topik}」 관련 과제 예시(한국어 초안 — 학급에 맞게 조정해 주세요).",
    noteDraft: "활동 내용은 한국어 초안입니다. 사용 전에 조정해 주세요.",
    foot: "RPP AI로 만들었습니다. 자동 초안입니다. 수업에 사용하기 전에 교사가 검토하고 조정하세요.",
    modelTitle: "수업 모형" },
  kp: {
    locale: "ko-KP",
    obj: ["학생은 {topik}의 개념을 이해하고 자신의 말로 설명할 수 있다.", "학생은 {topik}을(를) 활용하여 문제를 해결하거나 과제를 수행할 수 있다.", "학생은 {topik}에 대해 배운 내용을 말이나 글로 자신 있게 전달할 수 있다."],
    open: "교사는 인사와 함께 {topik}에 대한 짧은 도입으로 수업을 시작한다.",
    close: "교사와 학생이 함께 {topik}에 대해 배운 내용을 정리하고, 다음 차시를 예고한다.",
    assess: "형성 평가: 수업 중 관찰과 질문. 총괄 평가: {topik}에 대한 완성된 과제와 평가 기준에 따른 평가.",
    diag: ["{topik}에 대해 이미 무엇을 알고 있나요?", "일상생활에서 {topik}을(를) 접한 적이 있나요?", "{topik}을(를) 배우는 것이 왜 중요하다고 생각하나요?"],
    media: ["칠판／프로젝터", "학습지", "{topik} 관련 자료", "교과서({kelas}학년)"],
    appIntro: "「{topik}」 관련 과제 예시(역량 기반 일반 템플릿 — 북한 양식이 아닙니다).",
    noteDraft: "아래 내용은 역량 기반 일반 템플릿입니다. 북한의 공식 수업 지도안 양식이 아닙니다.",
    foot: "RPP AI로 만들었습니다. 아래 템플릿은 역량 기반 일반 템플릿이며, 북한의 공식 양식이 아닙니다.",
    modelTitle: "수업 모형" },
  vn: {
    locale: "vi-VN",
    obj: ["Học sinh hiểu khái niệm {topik} và giải thích được bằng lời của mình.", "Học sinh vận dụng {topik} để giải quyết vấn đề hoặc hoàn thành nhiệm vụ được giao.", "Học sinh trình bày được điều đã học về {topik} một cách tự tin, bằng lời nói và/hoặc bằng văn bản."],
    open: "Giáo viên mở đầu bằng lời chào và một tình huống gợi mở ngắn: một ví dụ hoặc câu hỏi thú vị về {topik} gắn với đời sống hằng ngày của học sinh, rồi nêu mục tiêu của bài học hôm nay.",
    close: "Giáo viên và học sinh cùng tổng kết những gì đã học về {topik}; mỗi học sinh nêu một điều mới học được hôm nay và một câu hỏi còn băn khoăn.",
    assess: "Đánh giá thường xuyên: quan sát sự tham gia thảo luận và bản nháp về {topik}. Đánh giá tổng kết: bài viết hoàn chỉnh về {topik} kèm rubric đánh giá.",
    diag: ["Em đã biết gì về {topik}?", "Em đã từng gặp {topik} trong đời sống hằng ngày chưa? Hãy kể lại.", "Theo em, vì sao việc học {topik} lại quan trọng?"],
    media: ["Bảng / máy chiếu", "Phiếu học tập, xem Phụ lục", "Ví dụ văn bản/hình ảnh/video về {topik}", "Sách giáo khoa, lớp {kelas}"],
    appIntro: "Ví dụ bài tập về «{topik}» (bản nháp bằng tiếng Việt — hãy điều chỉnh cho phù hợp với lớp của bạn).",
    noteDraft: "Nội dung hoạt động được viết bằng tiếng Việt dưới dạng bản nháp — hãy điều chỉnh trước khi sử dụng.",
    foot: "Được tạo bằng RPP AI. Bản nháp tự động — giáo viên xem lại và điều chỉnh trước khi sử dụng.",
    modelTitle: "Mô hình dạy học" },
  cn: {
    locale: "zh-CN",
    obj: ["学生能够理解{topik}，并能用自己的话进行解释。", "学生能够运用{topik}解决实际问题或完成给定任务。", "学生能够自信地通过口头和／或书面表达自己在{topik}方面的学习收获。"],
    open: "教师以问候和简短导入开始本课：用一个与学生日常生活相关的、关于{topik}的有趣例子或问题激发兴趣，然后明确本节课的学习目标。",
    close: "教师与学生共同总结本节课关于{topik}的学习内容；每位学生说出一项今天学到的新知识和一个仍存疑问的问题。",
    assess: "形成性评价：观察学生在讨论中的参与情况以及关于{topik}的草稿。终结性评价：关于{topik}的完整书面作业及评分标准。",
    diag: ["关于{topik}，你已经知道了什么？", "你在日常生活中遇到过{topik}吗？请说一说。", "你认为学习{topik}为什么重要？"],
    media: ["黑板／投影仪", "学习单（见附录）", "关于{topik}的文本／图片／视频示例", "教材（{kelas}年级）"],
    appIntro: "关于「{topik}」的练习题例（中文草稿 — 请根据班级情况调整）。",
    noteDraft: "活动内容为中文草稿 — 使用前请调整。",
    foot: "由 RPP AI 生成。自动草稿 — 教师使用前请检查并调整。",
    modelTitle: "教学模式" },
  th: {
    locale: "th-TH",
    obj: ["นักเรียนสามารถอธิบาย {topik} ด้วยคำพูดของตนเองได้", "นักเรียนสามารถนำ {topik} ไปใช้แก้ปัญหาหรือทำงานที่ได้รับมอบหมายได้", "นักเรียนสามารถสื่อสารสิ่งที่เรียนรู้เกี่ยวกับ {topik} ได้อย่างมั่นใจ ทั้งด้วยการพูดและ/หรือการเขียน"],
    open: "ครูเริ่มบทเรียนด้วยการทักทายและกิจกรรมนำเข้าสั้น ๆ ตัวอย่างหรือคำถามที่น่าสนใจเกี่ยวกับ {topik} ที่เชื่อมโยงกับชีวิตประจำวันของนักเรียน จากนั้นแจ้งจุดประสงค์การเรียนรู้ของวันนี้",
    close: "ครูและนักเรียนร่วมกันสรุปสิ่งที่ได้เรียนรู้เกี่ยวกับ {topik} นักเรียนแต่ละคนบอกหนึ่งสิ่งที่ได้เรียนรู้ใหม่ในวันนี้ และหนึ่งคำถามที่ยังสงสัย",
    assess: "การประเมินระหว่างเรียน: สังเกตการมีส่วนร่วมในการอภิปรายและงานร่างเกี่ยวกับ {topik} การประเมินสรุป: งานเขียนฉบับสมบูรณ์เกี่ยวกับ {topik} พร้อมเกณฑ์การให้คะแนน",
    diag: ["นักเรียนรู้อะไรเกี่ยวกับ {topik} มาบ้างแล้ว?", "นักเรียนเคยพบ {topik} ในชีวิตประจำวันหรือไม่? เล่าให้ฟังหน่อย", "นักเรียนคิดว่าเหตุใดการเรียนรู้ {topik} จึงสำคัญ?"],
    media: ["กระดาน / โปรเจกเตอร์", "ใบงาน ดูภาคผนวก", "ตัวอย่างข้อความ/รูปภาพ/วิดีโอเกี่ยวกับ {topik}", "หนังสือเรียน ชั้น {kelas}"],
    appIntro: "ตัวอย่างกิจกรรมเกี่ยวกับ «{topik}» (ร่างภาษาไทย — กรุณาปรับให้เหมาะกับชั้นเรียนของคุณ)",
    noteDraft: "เนื้อหากิจกรรมเขียนเป็นภาษาไทยในรูปแบบร่าง — กรุณาปรับก่อนนำไปใช้",
    foot: "สร้างด้วย RPP AI ร่างอัตโนมัติ — ครูโปรดตรวจสอบและปรับก่อนนำไปใช้",
    modelTitle: "รูปแบบการเรียนรู้" },
  kh: {
    locale: "km-KH",
    obj: ["Students can understand the concept of {topik} and explain it in their own words.", "Students can apply {topik} to solve a problem or complete a given task.", "Students can communicate what they learned about {topik} orally and/or in writing with confidence."],
    open: "The teacher opens with a greeting and a quick hook: a surprising example or question about {topik} that connects to students' everyday life, then states today's objective.",
    close: "The teacher and students summarize together what was learned about {topik}; each student names one new thing they learned today and one question they still have.",
    assess: "Formative: observation of discussion participation and draft work on {topik}. Summative: a complete written piece about {topik} with a scoring rubric.",
    diag: ["What do you already know about {topik}?", "Have you ever come across {topik} in everyday life? Tell us about it.", "Why do you think {topik} is important to learn?"],
    media: ["Whiteboard / projector", "Student Worksheet, see Appendix", "Sample text/picture/video about {topik}", "Textbook, grade {kelas}"],
    appIntro: "Sample tasks about {topik} (draft in English, following the SEAMEO example — adapt to your class before use).",
    noteDraft: "Activity content follows the SEAMEO example in English — adapt it before use.",
    foot: "Made with RPP AI. Automatic draft — the teacher reviews and adapts it before use.",
    modelTitle: "Teaching Model" },
  sa: {
    locale: "ar-SA",
    obj: ["أن يشرح الطالب {topik} بكلماته الخاصة.", "أن يطبق الطالب {topik} لحل مشكلة أو إنجاز مهمة.", "أن يعبّر الطالب بثقة عما تعلمه عن {topik} شفهياً و/أو كتابياً."],
    open: "يبدأ المعلم الدرس بالتحية وتهيئة قصيرة: مثال أو سؤال مثير عن {topik} يرتبط بالحياة اليومية للطلاب، ثم يذكر هدف الدرس اليوم.",
    close: "يختم المعلم والطلاب الدرس معاً بتلخيص ما تعلموه عن {topik}؛ ويذكر كل طالب شيئاً جديداً تعلمه اليوم وسؤالاً ما زال لديه.",
    assess: "تقويم تكويني: ملاحظة المشاركة في المناقشة والمسودات حول {topik}. تقويم ختامي: عمل كتابي مكتمل حول {topik} مع معايير تقييم.",
    diag: ["ماذا تعرف عن {topik}؟", "هل صادفت {topik} في حياتك اليومية؟ حدّثنا عن ذلك.", "لماذا تعتقد أن تعلّم {topik} مهم؟"],
    media: ["السبورة / جهاز العرض", "أوراق عمل، انظر الملحق", "نصوص / صور / فيديو حول {topik}", "كتاب الصف {kelas}"],
    appIntro: "أمثلة أنشطة حول «{topik}» (مسودة باللغة العربية — يرجى تكييفها مع صفك قبل الاستخدام).",
    noteDraft: "محتوى الأنشطة مكتوب باللغة العربية كمسودة — يرجى تكييفه قبل الاستخدام.",
    foot: "أُنشئ باستخدام RPP AI. مسودة تلقائية — يراجعها المعلم ويكيّفها قبل الاستخدام.",
    modelTitle: "نموذج التدريس" },
  ps: {
    locale: "ar-PS",
    obj: ["أن يشرح الطالب {topik} بكلماته الخاصة.", "أن يطبق الطالب {topik} لحل مشكلة أو إنجاز مهمة.", "أن يعبّر الطالب بثقة عما تعلمه عن {topik} شفهياً و/أو كتابياً."],
    open: "يبدأ المعلم الدرس بالتحية وتهيئة قصيرة: مثال أو سؤال مثير عن {topik} يرتبط بالحياة اليومية للطلاب، ثم يذكر هدف الدرس اليوم.",
    close: "يختم المعلم والطلاب الدرس معاً بتلخيص ما تعلموه عن {topik}؛ ويذكر كل طالب شيئاً جديداً تعلمه اليوم وسؤالاً ما زال لديه.",
    assess: "تقويم تكويني: ملاحظة المشاركة في المناقشة والمسودات حول {topik}. تقويم ختامي: عمل كتابي مكتمل حول {topik} مع معايير تقييم.",
    diag: ["ماذا تعرف عن {topik}؟", "هل صادفت {topik} في حياتك اليومية؟ حدّثنا عن ذلك.", "لماذا تعتقد أن تعلّم {topik} مهم؟"],
    media: ["السبورة / جهاز العرض", "أوراق عمل، انظر الملحق", "نصوص / صور / فيديو حول {topik}", "كتاب الصف {kelas}"],
    appIntro: "أمثلة أنشطة حول «{topik}» (مسودة باللغة العربية — يرجى تكييفها مع صفك قبل الاستخدام).",
    noteDraft: "محتوى الأنشطة مكتوب باللغة العربية كمسودة — يرجى تكييفه قبل الاستخدام.",
    foot: "أُنشئ باستخدام RPP AI. مسودة تلقائية — يراجعها المعلم ويكيّفها قبل الاستخدام.",
    modelTitle: "نموذج التدريس" }
});

/* label "Standar yang mengatur:" + "Format:" per bahasa, dipakai cNote */
const STD_LABEL = {
  us: { std: "Governing standard:", fmt: "Format" },
  au: { std: "Governing standard:", fmt: "Format" },
  my: { std: "Standard yang mengawal:", fmt: "Format" },
  ru: { std: "Действующий стандарт:", fmt: "Формат" },
  ua: { std: "Чинний стандарт:", fmt: "Формат" },
  pl: { std: "Obowiązujący standard:", fmt: "Format" },
  de: { std: "Geltender Standard:", fmt: "Format" },
  fr: { std: "Cadre de référence :", fmt: "Format" },
  jp: { std: "準拠する基準：", fmt: "様式" },
  kr: { std: "준거 기준:", fmt: "양식" },
  kp: { std: "준거 기준:", fmt: "양식" },
  vn: { std: "Chuẩn điều chỉnh:", fmt: "Mẫu" },
  cn: { std: "依据标准：", fmt: "格式" },
  th: { std: "มาตรฐานที่กำกับ:", fmt: "รูปแบบ" },
  kh: { std: "Governing standard:", fmt: "Format" },
  sa: { std: "المعيار الحاكم:", fmt: "النموذج" },
  ps: { std: "المعيار الحاكم:", fmt: "النموذج" },
  id: { std: "Standar yang mengatur:", fmt: "Format" }
};
const noteDraftFor = code => (DOC_STR[code] && DOC_STR[code].noteDraft) || DOC_STR.us.noteDraft;
const docFootFor = code => (DOC_STR[code] && DOC_STR[code].foot) || DOC_STR.us.foot;

/* ================= MODEL PEMBELAJARAN PER NEGARA ================= */
/* COUNTRY_MODELS[code][key]: nama lokal + deskripsi singkat + fase (langkah)
   model itu menurut tradisi negara tersebut. {topik} diganti topik guru.
   kp: null — tidak ada tradisi model yang terverifikasi untuk Korea Utara.
   kh: memakai nama Inggris (contoh SEAMEO berbahasa Inggris) — padanan
   terverifikasi terdekat, bukan karangan istilah Khmer.
   Sumber acuan: PBLWorks / Buck Institute Gold Standard PBL (AS); Australian
   Curriculum v9.0 inquiry (AU); Projektunterricht n. Peterssen + forschendes
   Lernen (DE); démarche d'investigation, programmes officiels + pédagogie de
   projet Freinet (FR); проблемное обучение n. Makhmutov + FGOS (RU); 项目式学习 /
   探究式学习, 2022年版课程标准 (CN); 探究的な学習, 学習指導要領 (JP); 탐구학습 (KR);
   dạy học theo dự án (VN); 5E/GPAAS, OBEC (TH); PBM/PBP, DSKP/KPM (MY);
   nauczanie problemowe n. Okoń + metoda projektu (PL); проєктне навчання, НУШ (UA);
   التعلم بالاستقصاء / القائم على المشكلات (SA/PS, istilah baku Arab). */
const COUNTRY_MODELS = {
  id: {
    pbl: { label: "PBL - Berbasis Masalah", desc: "Pembelajaran Berbasis Masalah: siswa memecahkan masalah nyata tentang {topik} dalam kelompok, guru membimbing penyelidikan.",
      steps: ["Guru mengorientasikan siswa pada masalah nyata tentang {topik} dan menjelaskan tujuan penyelidikan.", "Siswa mengorganisasikan diri dalam kelompok: merumuskan masalah tentang {topik} dan membagi tugas penyelidikan.", "Siswa menyelidiki {topik} secara mandiri dan berkelompok: mengumpulkan data, menguji dugaan, dan menyusun jawaban.", "Siswa mengembangkan dan menyajikan hasil karya tentang {topik}; kelas menganalisis dan mengevaluasi proses pemecahan masalah."] },
    pjbl: { label: "PjBL - Berbasis Proyek", desc: "Pembelajaran Berbasis Proyek: siswa menghasilkan produk nyata tentang {topik} melalui kerja kelompok yang terstruktur.",
      steps: ["Siswa menerima pertanyaan mendasar tentang {topik} dan merancang proyek: menentukan produk, tujuan, dan jadwal kerja.", "Siswa mengerjakan proyek {topik}: mengumpulkan bahan, membuat produk, dan mencatat kendala beserta solusinya.", "Siswa menguji dan memperbaiki produk proyek {topik} berdasarkan umpan balik guru dan teman.", "Siswa mempresentasikan produk proyek {topik}; kelas memberi umpan balik dan guru menilai produk dengan rubrik proyek."] },
    discovery: { label: "Discovery Learning", desc: "Siswa menemukan sendiri konsep {topik} melalui pengamatan, pertanyaan, dan pengujian dugaan.",
      steps: ["Guru memberi stimulasi: contoh dan data tentang {topik} yang memancing rasa ingin tahu siswa.", "Siswa mengidentifikasi masalah tentang {topik} dan merumuskan dugaan sementara dari hasil pengamatan.", "Siswa mengumpulkan dan mengolah data tentang {topik} melalui percobaan, pengamatan, atau penelusuran sumber.", "Siswa membuktikan dugaan tentang {topik} dan merumuskan kesimpulan sendiri, lalu mempresentasikannya di depan kelas."] },
    inquiry: { label: "Inquiry Learning", desc: "Siswa menyelidiki {topik} dengan merumuskan pertanyaan, mengumpulkan data, dan menyusun jawaban berbasis bukti.",
      steps: ["Siswa merumuskan pertanyaan penyelidikan tentang {topik} berdasarkan masalah nyata di sekitar mereka.", "Siswa merumuskan hipotesis tentang {topik} dan merencanakan penyelidikan: menentukan sumber data dan cara memperolehnya.", "Siswa mengumpulkan dan menganalisis data tentang {topik}, lalu menguji hipotesisnya.", "Siswa menyusun kesimpulan berbasis bukti tentang {topik} dan mengomunikasikan hasil penyelidikannya."] }
  },
  us: {
    pbl: { label: "Problem-Based Learning (PBL)", desc: "Students solve an ill-structured, real-world problem about {topik} in small groups; the teacher facilitates (Barrows / McMaster tradition).",
      steps: ["The teacher presents an ill-structured problem about {topik} and clarifies unknown terms with the class.", "Students define the problem, brainstorm explanations, and set their own learning issues about {topik}.", "Students research {topik} independently and share findings with the group.", "Students apply what they learned to {topik}, present a solution, and reflect on the process."] },
    pjbl: { label: "Project-Based Learning — Gold Standard (PBLWorks)", desc: "A sustained project on {topik} built around a challenging problem, with a public product (Buck Institute / PBLWorks Gold Standard PBL).",
      steps: ["Launch the project with a challenging problem or question about {topik} and an authentic audience for the product.", "Students engage in sustained inquiry into {topik}, gathering information from real sources.", "Students build, test, and revise their product about {topik}, using critique and reflection.", "Students present a public product about {topik} and reflect on what they learned."] },
    discovery: { label: "Discovery Learning (Bruner)", desc: "Students discover the concept of {topik} themselves through exploration and guided questions.",
      steps: ["The teacher presents a puzzling example about {topik} that sparks curiosity.", "Students explore examples of {topik}, notice patterns, and form a guess.", "Students test their guess about {topik} through examples and counter-examples.", "Students state the discovered idea about {topik} in their own words and apply it to a new case."] },
    inquiry: { label: "Inquiry-Based Learning (5E)", desc: "Students investigate {topik} through the 5E cycle: Engage, Explore, Explain, Elaborate, Evaluate (NGSS science inquiry).",
      steps: ["Engage: capture interest with a phenomenon or question about {topik}.", "Explore: students investigate {topik} hands-on and gather evidence.", "Explain: students explain what they found about {topik}; the teacher introduces the scientific terms.", "Elaborate: students apply {topik} to a new situation.", "Evaluate: students show what they learned about {topik} (exit ticket / task)."] }
  },
  au: {
    pbl: { label: "Problem-Based Learning", desc: "Students solve a real-world problem about {topik} in small groups; the teacher facilitates and checks understanding along the way.",
      steps: ["The teacher presents a real-world problem about {topik} and clarifies unknown terms with the class.", "Students define the problem, brainstorm explanations, and set their own learning goals about {topik}.", "Students research {topik} independently and share findings with the group.", "Students apply what they learned to {topik}, present a solution, and reflect on the process."] },
    pjbl: { label: "Project-Based Learning", desc: "A sustained project on {topik} with a real product for a real audience, planned around the Learning Intention and Success Criteria.",
      steps: ["Launch the project with a challenging question about {topik} and a real audience for the product.", "Students inquire into {topik}, gathering information from real sources.", "Students build, test, and revise their product about {topik}, using feedback and reflection.", "Students present their product about {topik} to the audience and reflect on what they learned."] },
    discovery: { label: "Discovery Learning", desc: "Students discover the concept of {topik} themselves through exploration and guided questions.",
      steps: ["The teacher presents a puzzling example about {topik} that sparks curiosity.", "Students explore examples of {topik}, notice patterns, and form a guess.", "Students test their guess about {topik} through examples and counter-examples.", "Students state the discovered idea about {topik} in their own words and apply it to a new case."] },
    inquiry: { label: "Inquiry-Based Learning (Australian Curriculum)", desc: "Students investigate {topik} by questioning, investigating, and communicating findings — the inquiry approach of the Australian Curriculum v9.0.",
      steps: ["Questioning: students pose questions about {topik} worth investigating.", "Investigating: students gather and analyse evidence about {topik}.", "Interpreting: students draw conclusions about {topik} from the evidence.", "Communicating: students share findings about {topik} and reflect on the inquiry."] }
  },
  de: {
    pbl: { label: "Problembasiertes Lernen", desc: "Die Lernenden lösen ein komplexes, alltagsnahes Problem zu {topik} in Kleingruppen; die Lehrkraft moderiert.",
      steps: ["Die Lehrkraft stellt ein komplexes Problem zu {topik} vor; unbekannte Begriffe werden gemeinsam geklärt.", "Die Lernenden analysieren das Problem, formulieren Erklärungen und eigene Lernfragen zu {topik}.", "Die Lernenden recherchieren selbstständig zu {topik} und tauschen ihre Ergebnisse in der Gruppe aus.", "Die Lernenden wenden das Gelernte auf {topik} an, präsentieren eine Lösung und reflektieren den Prozess."] },
    pjbl: { label: "Projektunterricht", desc: "Selbstständiges Bearbeiten einer Aufgabe zu {topik} in der Gruppe — nach Peterssen: Initiative, Information, Planung, Produktion, Verifikation, Präsentation.",
      steps: ["Initiative und Themenfindung: Die Gruppe einigt sich auf ein Thema zu {topik} und formuliert ein Projektziel.", "Informations- und Planungsphase: Informationen zu {topik} werden gesichtet, Arbeitspakete und ein Zeitplan festgelegt.", "Produktionsphase: Das Produkt zu {topik} wird hergestellt; der Fortschritt wird dokumentiert und mit dem Plan verglichen.", "Verifikation, Präsentation und Reflexion: Das Ergebnis zu {topik} wird überprüft, präsentiert und ausgewertet."] },
    discovery: { label: "Entdeckendes Lernen (Bruner)", desc: "Die Lernenden entdecken den Begriff {topik} selbst durch Erkunden und gezielte Fragen.",
      steps: ["Die Lehrkraft präsentiert ein überraschendes Beispiel zu {topik}, das Neugier weckt.", "Die Lernenden erkunden Beispiele zu {topik}, erkennen Muster und stellen eine Vermutung auf.", "Die Lernenden überprüfen ihre Vermutung zu {topik} an weiteren Beispielen und Gegenbeispielen.", "Die Lernenden formulieren die entdeckte Idee zu {topik} mit eigenen Worten und wenden sie auf einen neuen Fall an."] },
    inquiry: { label: "Forschendes Lernen", desc: "Die Lernenden untersuchen {topik} forschend: Frage stellen, Hypothese bilden, Daten erheben, auswerten.",
      steps: ["Forschungsfrage: Die Lernenden formulieren eine forschende Frage zu {topik}.", "Hypothese: Die Lernenden stellen eine begründete Vermutung zu {topik} auf.", "Untersuchung: Die Lernenden erheben Daten zu {topik} (Beobachtung, Experiment, Quellen).", "Auswertung: Die Lernenden werten die Daten aus, ziehen Schlussfolgerungen zu {topik} und präsentieren sie."] }
  },
  fr: {
    pbl: { label: "Apprentissage par problèmes", desc: "Les élèves résolvent un problème réel et complexe sur {topik} en petits groupes ; l'enseignant facilite la démarche.",
      steps: ["L'enseignant présente une situation-problème sur {topik} et clarifie les termes inconnus avec la classe.", "Les élèves analysent le problème, formulent des hypothèses et définissent leurs propres objectifs d'apprentissage sur {topik}.", "Les élèves cherchent des informations sur {topik} et partagent leurs découvertes en groupe.", "Les élèves appliquent ce qu'ils ont appris à {topik}, présentent une solution et réfléchissent à la démarche."] },
    pjbl: { label: "Pédagogie de projet", desc: "Projet collectif autour de {topik}, de la définition du projet à sa présentation publique (tradition Freinet).",
      steps: ["Définition du projet : le groupe choisit un sujet sur {topik} et définit le produit attendu.", "Planification : les tâches, le calendrier et les responsabilités pour {topik} sont fixés.", "Réalisation : les élèves produisent et améliorent leur réalisation sur {topik} en s'appuyant sur les retours.", "Présentation et évaluation : le produit sur {topik} est présenté publiquement, puis la démarche est évaluée."] },
    discovery: { label: "Apprentissage par découverte", desc: "Les élèves découvrent le concept de {topik} par eux-mêmes, par l'observation et le questionnement guidé.",
      steps: ["L'enseignant propose une situation de découverte sur {topik} qui éveille la curiosité.", "Les élèves observent des exemples de {topik}, repèrent des régularités et formulent une hypothèse.", "Les élèves vérifient leur hypothèse sur {topik} à l'aide d'autres exemples et de contre-exemples.", "Les élèves formulent l'idée découverte sur {topik} avec leurs propres mots et l'appliquent à un cas nouveau."] },
    inquiry: { label: "Démarche d'investigation", desc: "Démarche officielle des programmes de sciences : situation de départ, questionnement, investigations, synthèse.",
      steps: ["Situation de départ et questionnement : une situation sur {topik} déclenche les questions des élèves.", "Formulation d'hypothèses sur {topik} à partir des conceptions des élèves.", "Investigations sur {topik} : observation, expérimentation, recherche documentaire.", "Mise en commun et synthèse : les résultats sont validés et consignés dans la trace écrite sur {topik}."] }
  },
  ru: {
    pbl: { label: "Проблемное обучение", desc: "Учащиеся решают учебную проблему по теме {topik}: сталкиваются с затруднением и сами строят выход из него (Махмутов, ФГОС).",
      steps: ["Учитель создаёт проблемную ситуацию по теме {topik}: учащиеся сталкиваются с затруднением.", "Учащиеся ставят учебную задачу: определяют место и причину затруднения, формулируют цель урока.", "Учащиеся ищут решение: строят проект выхода из затруднения и открывают новое знание о {topik}.", "Учащиеся реализуют построенный проект, проверяют себя по эталону и оценивают результат."] },
    pjbl: { label: "Проектное обучение", desc: "Учащиеся выполняют проект по теме {topik}: от выбора темы до защиты готового продукта.",
      steps: ["Выбор темы проекта по {topik} и определение его продукта.", "Планирование проекта: цели, этапы, сроки, распределение обязанностей.", "Выполнение проекта по {topik}: сбор информации, изготовление продукта, оформление.", "Защита проекта по {topik} и оценка: что получилось, что изменить в следующий раз."] },
    discovery: { label: "Урок «открытия» нового знания", desc: "Полный цикл урока-«открытия» по ФГОС: от затруднения к открытию нового знания о {topik}.",
      steps: ["Мотивация и актуализация знаний о {topik}; пробное действие.", "Учащиеся фиксируют своё затруднение и определяют его причину.", "Открытие нового знания о {topik}: учащиеся строят план выхода из затруднения и фиксируют знание.", "Первичное закрепление {topik} с проговариванием вслух; самостоятельная работа с самопроверкой по эталону; рефлексия."] },
    inquiry: { label: "Исследовательская деятельность", desc: "Учащиеся исследуют {topik}: ставят вопрос, выдвигают гипотезу, собирают данные и делают выводы.",
      steps: ["Постановка исследовательского вопроса о {topik}.", "Выдвижение гипотезы о {topik} и планирование исследования.", "Исследование: сбор данных о {topik} (наблюдение, эксперимент, работа с источниками).", "Выводы о {topik} и представление результатов исследования."] }
  },
  cn: {
    pbl: { label: "问题导向学习", desc: "学生以真实问题为驱动，围绕{topik}开展小组探究，教师适时引导。",
      steps: ["创设与{topik}相关的问题情境，激发学生的探究兴趣。", "学生分析问题，明确关于{topik}的学习任务。", "学生自主与合作探究{topik}，搜集资料、验证猜想。", "学生展示关于{topik}的解决成果，并进行总结反思。"] },
    pjbl: { label: "项目式学习", desc: "以真实项目驱动学习，成果为作品或解决方案（2022年版课程标准提倡）。",
      steps: ["确定项目主题与驱动性问题，明确关于{topik}的项目成果。", "制定项目计划：任务分工、时间安排与评价标准。", "实施项目：围绕{topik}开展调查、制作与修改作品。", "展示交流与评价反思：呈现关于{topik}的项目成果并总结改进。"] },
    discovery: { label: "发现学习", desc: "学生在教师引导下自主发现{topik}的概念与规律。",
      steps: ["创设情境，激发学生对{topik}的好奇心。", "学生观察{topik}的实例，提出猜想。", "学生通过实验、观察或查阅资料验证猜想。", "学生总结关于{topik}的规律，并运用到新的情境中。"] },
    inquiry: { label: "探究式学习", desc: "以问题为导向的探究：提出问题、猜想假设、实验探究、得出结论。",
      steps: ["提出与{topik}相关的问题。", "作出猜想与假设，设计探究方案。", "开展实验探究，收集关于{topik}的证据。", "分析论证，得出关于{topik}的结论并交流分享。"] }
  },
  jp: {
    pbl: { label: "課題解決型学習", desc: "身近な課題を手がかりに、{topik}についてグループで考え、解決策を見つけます。",
      steps: ["{topik}に関する身近な課題を提示し、学習の見通しをもたせる。", "課題を把握し、{topik}について調べる計画を立てる。", "調べたり、考えたり、話し合ったりしながら{topik}について追究する。", "学んだことをまとめ、振り返り、次の学習につなげる。"] },
    pjbl: { label: "プロジェクト学習", desc: "実生活と結びついたプロジェクトに取り組み、成果を発表する（総合的な学習の時間など）。",
      steps: ["{topik}に関するテーマと問いを設定し、成果物のイメージを共有する。", "調査・制作の計画を立て、役割分担をする。", "調査や制作を進め、{topik}についての成果物を作り上げる。", "成果を発表し、振り返りを通して学びを深める。"] },
    discovery: { label: "発見学習", desc: "生徒が自ら{topik}の考え方やきまりを発見する学習です。",
      steps: ["{topik}に関する問題場面を提示し、興味・関心を引き出す。", "生徒が予想を立てる。", "調べたり試したりして、予想を確かめる。", "発見したことをまとめ、新しい場面に生かす。"] },
    inquiry: { label: "探究的な学習", desc: "学習指導要領の「探究」：課題の設定、情報の収集、整理・分析、まとめ・表現。",
      steps: ["{topik}に関する課題を設定する。", "課題に関する情報を収集する。", "集めた情報を整理・分析し、{topik}について考える。", "考えをまとめ、表現し、振り返る。"] }
  },
  kr: {
    pbl: { label: "문제중심학습(PBL)", desc: "학생들은 실제 문제를 중심으로 {topik}을 탐구하며, 교사는 학습을 촉진한다.",
      steps: ["{topik}에 대한 실제 문제를 제시하고, 모르는 용어를 함께 정리한다.", "문제를 분석하고 {topik}에 대한 학습 과제를 설정한다.", "자기주도 학습과 조사를 통해 {topik}에 대한 자료를 수집하고 공유한다.", "배운 내용을 {topik}에 적용하여 해결안을 발표하고 성찰한다."] },
    pjbl: { label: "프로젝트 학습", desc: "실제 산출물을 만드는 프로젝트를 통해 {topik}을 학습한다.",
      steps: ["{topik}에 대한 프로젝트 주제와 산출물을 정한다.", "프로젝트 계획을 세우고 역할을 나눈다.", "프로젝트를 수행하며 {topik}에 대한 산출물을 만들고 수정한다.", "결과를 발표하고 평가하며 성찰한다."] },
    discovery: { label: "발견학습", desc: "학생이 스스로 {topik}의 개념과 원리를 발견하는 학습이다.",
      steps: ["{topik}에 대한 문제 상황을 제시하여 호기심을 자극한다.", "가설을 설정한다.", "탐구와 검증을 통해 {topik}에 대한 가설을 확인한다.", "발견한 내용을 정리하고 새로운 상황에 적용한다."] },
    inquiry: { label: "탐구학습", desc: "탐구 문제를 설정하고 자료를 수집·분석하여 {topik}에 대한 결론을 도출한다.",
      steps: ["{topik}에 대한 탐구 문제를 설정한다.", "가설을 설정하고 탐구 계획을 세운다.", "탐구를 수행하며 {topik}에 대한 자료를 수집한다.", "결과를 분석하고 결론을 도출하여 발표한다."] }
  },
  vn: {
    pbl: { label: "Dạy học theo vấn đề", desc: "Học sinh giải quyết một vấn đề thực tế về {topik} theo nhóm; giáo viên đóng vai trò hỗ trợ.",
      steps: ["Giáo viên nêu vấn đề thực tế về {topik} và làm rõ các thuật ngữ chưa biết cùng cả lớp.", "Học sinh phân tích vấn đề, nêu giả thuyết và xác định nhiệm vụ học tập về {topik}.", "Học sinh tự học và nghiên cứu về {topik}, rồi chia sẻ kết quả trong nhóm.", "Học sinh trình bày giải pháp cho {topik} và rút kinh nghiệm về quá trình giải quyết."] },
    pjbl: { label: "Dạy học theo dự án", desc: "Học sinh thực hiện một dự án về {topik} và tạo ra sản phẩm cụ thể.",
      steps: ["Xác định chủ đề dự án và sản phẩm về {topik}.", "Lập kế hoạch dự án: nhiệm vụ, thời gian, phân công.", "Thực hiện dự án về {topik}: thu thập thông tin, làm sản phẩm, chỉnh sửa.", "Trình bày sản phẩm về {topik} và đánh giá, rút kinh nghiệm."] },
    discovery: { label: "Dạy học khám phá", desc: "Học sinh tự khám phá khái niệm {topik} qua quan sát và câu hỏi gợi mở.",
      steps: ["Giáo viên đưa ra tình huống gợi mở về {topik} khơi dậy sự tò mò.", "Học sinh quan sát ví dụ về {topik}, nêu dự đoán.", "Học sinh khám phá và kiểm chứng dự đoán về {topik}.", "Học sinh kết luận về {topik} và vận dụng vào tình huống mới."] },
    inquiry: { label: "Dạy học tìm tòi — nghiên cứu", desc: "Học sinh nghiên cứu {topik}: đặt câu hỏi, nêu giả thuyết, thu thập dữ liệu và kết luận.",
      steps: ["Đặt câu hỏi nghiên cứu về {topik}.", "Nêu giả thuyết và lập kế hoạch nghiên cứu.", "Thu thập và xử lí dữ liệu về {topik}.", "Kết luận về {topik} và trình bày kết quả nghiên cứu."] }
  },
  th: {
    pbl: { label: "การเรียนรู้โดยใช้ปัญหาเป็นฐาน (PBL)", desc: "นักเรียนแก้ปัญหาจริงเกี่ยวกับ {topik} เป็นกลุ่ม ครูทำหน้าที่อำนวยความสะดวก",
      steps: ["ครูนำเสนอปัญหาจริงเกี่ยวกับ {topik} และชี้แจงคำศัพท์ที่ไม่รู้จักร่วมกับชั้นเรียน", "นักเรียนวิเคราะห์ปัญหา ตั้งสมมติฐาน และกำหนดประเด็นการเรียนรู้เกี่ยวกับ {topik}", "นักเรียนค้นคว้าเรียนรู้ด้วยตนเองเกี่ยวกับ {topik} แล้วแบ่งปันสิ่งที่พบในกลุ่ม", "นักเรียนนำสิ่งที่เรียนรู้ไปใช้กับ {topik} นำเสนอแนวทางแก้ปัญหาและสะท้อนผล"] },
    pjbl: { label: "การเรียนรู้โดยใช้โครงงานเป็นฐาน", desc: "นักเรียนทำโครงงานเกี่ยวกับ {topik} จนได้ชิ้นงานจริง",
      steps: ["กำหนดหัวข้อโครงงานและชิ้นงานเกี่ยวกับ {topik}", "วางแผนโครงงาน: งาน ระยะเวลา การแบ่งหน้าที่", "ดำเนินโครงงานเกี่ยวกับ {topik}: รวบรวมข้อมูล สร้างชิ้นงาน ปรับปรุง", "นำเสนอชิ้นงานเกี่ยวกับ {topik} ประเมินผลและสะท้อนการเรียนรู้"] },
    discovery: { label: "การเรียนรู้จากการค้นพบ", desc: "นักเรียนค้นพบแนวคิดเกี่ยวกับ {topik} ด้วยตนเองผ่านการสำรวจและคำถามชี้นำ",
      steps: ["ครูนำเสนอสถานการณ์เกี่ยวกับ {topik} ที่กระตุ้นความสงสัย", "นักเรียนสังเกตตัวอย่างเกี่ยวกับ {topik} ตั้งสมมติฐาน", "นักเรียนสำรวจและตรวจสอบสมมติฐานเกี่ยวกับ {topik}", "นักเรียนสรุปสิ่งที่ค้นพบเกี่ยวกับ {topik} และนำไปใช้ในสถานการณ์ใหม่"] },
    inquiry: { label: "การสืบเสาะหาความรู้ (5E)", desc: "ตามแนวทาง 5E ที่ OBEC ส่งเสริม: กระตุ้นความสนใจ สำรวจ อธิบาย ขยายความรู้ ตรวจสอบผล",
      steps: ["กระตุ้นความสนใจ: สถานการณ์หรือปรากฏการณ์เกี่ยวกับ {topik}", "สำรวจและค้นหา: นักเรียนสืบเสาะเกี่ยวกับ {topik} และรวบรวมหลักฐาน", "อธิบายและลงข้อสรุป: นักเรียนอธิบายสิ่งที่พบเกี่ยวกับ {topik} ครูแนะนำคำศัพท์ทางวิชาการ", "ขยายความรู้: นักเรียนนำ {topik} ไปใช้ในสถานการณ์ใหม่", "ตรวจสอบผล: นักเรียนแสดงสิ่งที่เรียนรู้เกี่ยวกับ {topik}"] }
  },
  my: {
    pbl: { label: "Pembelajaran Berasaskan Masalah (PBM)", desc: "Murid menyelesaikan masalah sebenar tentang {topik} dalam kumpulan; guru berperanan sebagai fasilitator.",
      steps: ["Guru mengemukakan masalah sebenar tentang {topik} dan menjelaskan istilah yang belum diketahui bersama-sama kelas.", "Murid menganalisis masalah, mengemukakan hipotesis dan menetapkan isu pembelajaran tentang {topik}.", "Murid menjalankan penyelidikan kendiri dan berkumpulan tentang {topik} serta berkongsi dapatan.", "Murid mengaplikasikan apa yang dipelajari tentang {topik}, membentangkan penyelesaian dan membuat refleksi."] },
    pjbl: { label: "Pembelajaran Berasaskan Projek (PBP)", desc: "Murid menghasilkan produk sebenar tentang {topik} melalui projek berkumpulan.",
      steps: ["Soalan pemacu dan produk tentang {topik} dikenal pasti bersama-sama kelas.", "Perancangan projek: tugasan, jadual dan pembahagian tugas tentang {topik} ditetapkan.", "Pelaksanaan projek tentang {topik}: mengumpul maklumat, menghasilkan produk dan menambah baik.", "Pembentangan produk tentang {topik} dan penilaian serta refleksi."] },
    discovery: { label: "Pembelajaran Penemuan", desc: "Murid menemui sendiri konsep {topik} melalui penerokaan dan soalan terbimbing.",
      steps: ["Guru mengemukakan contoh tentang {topik} yang merangsang rasa ingin tahu murid.", "Murid meneroka contoh tentang {topik}, mengenal pasti pola dan merumuskan dugaan.", "Murid menguji dugaan tentang {topik} melalui contoh dan contoh balas.", "Murid menyatakan idea yang ditemui tentang {topik} dengan bahasa sendiri dan mengaplikasikannya pada kes baharu."] },
    inquiry: { label: "Pembelajaran Inkuiri", desc: "Murid menyiasat {topik}: mengemukakan soalan, merumuskan hipotesis, mengumpul data dan membuat kesimpulan.",
      steps: ["Murid mengemukakan soalan inkuiri tentang {topik}.", "Murid merumuskan hipotesis dan merancang penyiasatan tentang {topik}.", "Murid mengumpul dan menganalisis data tentang {topik}.", "Murid membuat kesimpulan tentang {topik} dan menyampaikan hasil penyiasatan."] }
  },
  pl: {
    pbl: { label: "Nauczanie problemowe", desc: "Klasyczna dydaktyka polska (Okoń): uczniowie rozwiązują sytuację problemową dotyczącą {topik}.",
      steps: ["Nauczyciel przedstawia sytuację problemową dotyczącą {topik} i wyjaśnia nieznane pojęcia.", "Uczniowie formułują problem, stawiają hipotezy i określają własne cele uczenia się o {topik}.", "Uczniowie poszukują rozwiązania: zbierają informacje o {topik} i dzielą się wynikami w grupie.", "Uczniowie weryfikują rozwiązanie dotyczące {topik}, prezentują je i wyciągają wnioski."] },
    pjbl: { label: "Metoda projektu", desc: "Uczniowie realizują projekt o {topik}: od wyboru tematu po prezentację gotowego wytworu.",
      steps: ["Wybór tematu projektu o {topik} i określenie jego wytworu.", "Planowanie projektu: cele, etapy, terminy, podział zadań.", "Realizacja projektu o {topik}: zbieranie informacji, tworzenie wytworu, poprawki.", "Prezentacja projektu o {topik} i ocena: co się udało, co zmienić następnym razem."] },
    discovery: { label: "Nauczanie przez odkrywanie", desc: "Uczniowie samodzielnie odkrywają pojęcie {topik} poprzez badanie i ukierunkowane pytania.",
      steps: ["Nauczyciel przedstawia zaskakujący przykład o {topik}, który budzi ciekawość.", "Uczniowie badają przykłady {topik}, dostrzegają prawidłowości i stawiają hipotezę.", "Uczniowie sprawdzają hipotezę o {topik} na kolejnych przykładach i kontrprzykładach.", "Uczniowie formułują odkrytą ideę o {topik} własnymi słowami i stosują ją w nowym przypadku."] },
    inquiry: { label: "Nauczanie badawcze", desc: "Uczniowie badają {topik}: stawiają pytanie, formułują hipotezę, zbierają dane i wyciągają wnioski.",
      steps: ["Pytanie badawcze o {topik}.", "Hipoteza o {topik} i plan badania.", "Badanie: zbieranie danych o {topik} (obserwacja, eksperyment, źródła).", "Analiza danych, wnioski o {topik} i prezentacja wyników."] }
  },
  ua: {
    pbl: { label: "Проблемне навчання", desc: "Учні розв'язують реальну проблему про {topik} у малих групах; учитель сприяє роботі.",
      steps: ["Учитель подає реальну проблему про {topik} і з'ясовує невідомі терміни разом із класом.", "Учні аналізують проблему, висувають гіпотези та визначають власні навчальні завдання про {topik}.", "Учні досліджують {topik} самостійно та діляться знахідками в групі.", "Учні застосовують вивчене до {topik}, презентують розв'язок і рефлексують над процесом."] },
    pjbl: { label: "Проєктне навчання", desc: "Учні виконують проєкт про {topik}: від вибору теми до захисту готового продукту.",
      steps: ["Вибір теми проєкту про {topik} і визначення його продукту.", "Планування проєкту: цілі, етапи, строки, розподіл обов'язків.", "Виконання проєкту про {topik}: збір інформації, створення продукту, доопрацювання.", "Захист проєкту про {topik} та оцінювання: що вдалося, що змінити наступного разу."] },
    discovery: { label: "Навчання через відкриття", desc: "Учні самостійно відкривають поняття {topik} через дослідження та спрямовані запитання.",
      steps: ["Учитель подає несподіваний приклад про {topik}, що викликає цікавість.", "Учні досліджують приклади {topik}, помічають закономірності й висувають припущення.", "Учні перевіряють припущення про {topik} на інших прикладах і контрприкладах.", "Учні формулюють відкрите уявлення про {topik} своїми словами та застосовують його до нового випадку."] },
    inquiry: { label: "Дослідницьке навчання", desc: "Учні досліджують {topik}: ставлять запитання, висувають гіпотезу, збирають дані та роблять висновки.",
      steps: ["Дослідницьке запитання про {topik}.", "Гіпотеза про {topik} і план дослідження.", "Дослідження: збір даних про {topik} (спостереження, експеримент, джерела).", "Аналіз даних, висновки про {topik} і презентація результатів."] }
  },
  sa: {
    pbl: { label: "التعلم القائم على المشكلات", desc: "يحل الطلاب مشكلة واقعية حول {topik} في مجموعات صغيرة، وييسّر المعلم التعلم.",
      steps: ["يعرض المعلم مشكلة واقعية حول {topik} ويوضح المصطلحات غير المعروفة مع الصف.", "يحلل الطلاب المشكلة ويصوغون الفرضيات ويحددون قضايا التعلم الخاصة بهم حول {topik}.", "يبحث الطلاب عن {topik} بشكل مستقل ويشاركون ما وجدوه مع المجموعة.", "يطبق الطلاب ما تعلموه على {topik} ويعرضون الحل ويتأملون في العملية."] },
    pjbl: { label: "التعلم القائم على المشاريع", desc: "ينفذ الطلاب مشروعاً حول {topik} وينتجون منتجاً حقيقياً.",
      steps: ["تحديد موضوع المشروع والمنتج حول {topik}.", "التخطيط للمشروع: المهام والجدول الزمني وتوزيع الأدوار.", "تنفيذ المشروع حول {topik}: جمع المعلومات وإنتاج المنتج وتحسينه.", "عرض المنتج حول {topik} وتقييمه والتأمل في التعلم."] },
    discovery: { label: "التعلم بالاكتشاف", desc: "يكتشف الطلاب مفهوم {topik} بأنفسهم من خلال الاستكشاف والأسئلة الموجهة.",
      steps: ["يعرض المعلم مثالاً مثيراً حول {topik} يثير الفضول.", "يستكشف الطلاب أمثلة عن {topik} ويلاحظون الأنماط ويصوغون تخميناً.", "يختبر الطلاب تخمينهم حول {topik} بأمثلة وأمثلة مضادة.", "يصوغ الطلاب الفكرة المكتشفة حول {topik} بكلماتهم الخاصة ويطبقونها على حالة جديدة."] },
    inquiry: { label: "التعلم بالاستقصاء", desc: "يستقصي الطلاب {topik}: يصوغون سؤالاً، ويفرضون فرضية، ويجمعون البيانات، ويستنتجون.",
      steps: ["صياغة سؤال الاستقصاء حول {topik}.", "فرض فرضية حول {topik} ووضع خطة للاستقصاء.", "جمع البيانات حول {topik} وتحليلها (ملاحظة، تجربة، مصادر).", "استنتاج النتائج حول {topik} وعرضها."] }
  },
  ps: {
    pbl: { label: "التعلم القائم على المشكلات", desc: "يحل الطلاب مشكلة واقعية حول {topik} في مجموعات صغيرة، وييسّر المعلم التعلم.",
      steps: ["يعرض المعلم مشكلة واقعية حول {topik} ويوضح المصطلحات غير المعروفة مع الصف.", "يحلل الطلاب المشكلة ويصوغون الفرضيات ويحددون قضايا التعلم الخاصة بهم حول {topik}.", "يبحث الطلاب عن {topik} بشكل مستقل ويشاركون ما وجدوه مع المجموعة.", "يطبق الطلاب ما تعلموه على {topik} ويعرضون الحل ويتأملون في العملية."] },
    pjbl: { label: "التعلم القائم على المشاريع", desc: "ينفذ الطلاب مشروعاً حول {topik} وينتجون منتجاً حقيقياً.",
      steps: ["تحديد موضوع المشروع والمنتج حول {topik}.", "التخطيط للمشروع: المهام والجدول الزمني وتوزيع الأدوار.", "تنفيذ المشروع حول {topik}: جمع المعلومات وإنتاج المنتج وتحسينه.", "عرض المنتج حول {topik} وتقييمه والتأمل في التعلم."] },
    discovery: { label: "التعلم بالاكتشاف", desc: "يكتشف الطلاب مفهوم {topik} بأنفسهم من خلال الاستكشاف والأسئلة الموجهة.",
      steps: ["يعرض المعلم مثالاً مثيراً حول {topik} يثير الفضول.", "يستكشف الطلاب أمثلة عن {topik} ويلاحظون الأنماط ويصوغون تخميناً.", "يختبر الطلاب تخمينهم حول {topik} بأمثلة وأمثلة مضادة.", "يصوغ الطلاب الفكرة المكتشفة حول {topik} بكلماتهم الخاصة ويطبقونها على حالة جديدة."] },
    inquiry: { label: "التعلم بالاستقصاء", desc: "يستقصي الطلاب {topik}: يصوغون سؤالاً، ويفرضون فرضية، ويجمعون البيانات، ويستنتجون.",
      steps: ["صياغة سؤال الاستقصاء حول {topik}.", "فرض فرضية حول {topik} ووضع خطة للاستقصاء.", "جمع البيانات حول {topik} وتحليلها (ملاحظة، تجربة، مصادر).", "استنتاج النتائج حول {topik} وعرضها."] }
  },
  /* Kamboja: nama model memakai bahasa Inggris — contoh SEAMEO berbahasa
     Inggris; istilah Khmer untuk keempat model ini tidak terverifikasi. */
  kh: {
    pbl: { label: "Problem-Based Learning", desc: "Students solve a real-world problem about {topik} in small groups; the teacher facilitates. (English — SEAMEO example.)",
      steps: ["The teacher presents a real-world problem about {topik} and clarifies unknown terms with the class.", "Students define the problem, brainstorm explanations, and set their own learning issues about {topik}.", "Students research {topik} independently and share findings with the group.", "Students apply what they learned to {topik}, present a solution, and reflect on the process."] },
    pjbl: { label: "Project-Based Learning", desc: "Students carry out a project about {topik} and produce a real product. (English — SEAMEO example.)",
      steps: ["Define the project topic and product about {topik}.", "Plan the project: tasks, timeline, roles.", "Carry out the project about {topik}: gather information, make the product, improve it.", "Present the product about {topik}, evaluate, and reflect."] },
    discovery: { label: "Discovery Learning", desc: "Students discover the concept of {topik} themselves through exploration and guided questions. (English — SEAMEO example.)",
      steps: ["The teacher presents a puzzling example about {topik} that sparks curiosity.", "Students explore examples of {topik}, notice patterns, and form a guess.", "Students test their guess about {topik} through examples and counter-examples.", "Students state the discovered idea about {topik} in their own words and apply it to a new case."] },
    inquiry: { label: "Inquiry-Based Learning", desc: "Students investigate {topik}: ask a question, form a hypothesis, gather data, and conclude. (English — SEAMEO example.)",
      steps: ["Pose an inquiry question about {topik}.", "Form a hypothesis and plan the inquiry.", "Gather and analyse data about {topik}.", "Draw conclusions about {topik} and present the findings."] }
  },
  /* Korea Utara: null — tidak ada tradisi model yang terverifikasi. */
  kp: null
};
/* info model negara itu (fallback: model AS bila kunci tidak dikenal) */
function modelInfo(code, key) {
  const m = COUNTRY_MODELS[code];
  if (m && m[key]) return m[key];
  if (m && m.pbl) return m.pbl;
  return COUNTRY_MODELS.us[key] || COUNTRY_MODELS.us.pbl;
}
/* seksi model di dokumen negara: nama lokal + deskripsi + fase model itu */
function cModelSec(k) {
  const d = DOC_STR[k.code] || DOC_STR.us;
  const m = modelInfo(k.code, k.modelKey);
  const steps = m.steps.map(s => s.replaceAll("{topik}", k.topik));
  return cSec(d.modelTitle, `<p><strong>${esc(m.label)}</strong> — ${esc(m.desc.replaceAll("{topik}", k.topik))}</p>${cOl(steps)}`);
}

/* ---------- helper HTML untuk dokumen negara ---------- */
const cSec = (title, inner) => `<section contenteditable="true"><h3>${title}</h3>${inner}</section>`;
const cP = t => `<p>${esc(t)}</p>`;
const cOl = items => `<ol>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
const cUl = items => `<ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
const cTbl = (heads, rows) => `<div class="tbl-wrap"><table><tr>${heads.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
/* sel tabel boleh berisi HTML (mis. <strong>) — pemanggil bertanggung jawab atas isinya */
const cCell = t => esc(t);
/* kotak catatan jujur di atas dokumen negara (dalam bahasa negara itu) */
function cNote(code, docTitle, label, standard, verifyLine, draftLine) {
  const sl = STD_LABEL[code] || STD_LABEL.id;
  /* nama negara di kepala catatan memakai nama asli negara itu, bukan nama Indonesia */
  const nativeLabel = countryLabel(code, code);
  return `<div class="country-note" contenteditable="true"><strong>${esc(sl.fmt)}: ${esc(docTitle)} — ${esc(nativeLabel)}</strong><br>${esc(sl.std)} ${esc(standard)}<br>${verifyLine}${draftLine ? `<br>${draftLine}` : ""}</div>`;
}
/* lampiran berisi 4 aktivitas mata pelajaran (draf bahasa Inggris) — dipisah jelas dari struktur negara */
function cAppendix(k, title, intro) {
  const t = k.appIntro ? k.appIntro.replaceAll("{topik}", k.topik) : intro;
  return cSec(title, `<p>${esc(t)}</p>${cOl(k.steps)}`);
}

/* ---------- pembangun dokumen per negara ---------- */
function cDoc(k, title, sub, inner, opts) {
  const o = opts || {};
  const dir = o.rtl ? ' dir="rtl" lang="ar"' : (o.lang ? ` lang="${o.lang}"` : "");
  return `<div class="doc" id="doc"${dir}><div class="doc-head" contenteditable="true"><h2>${esc(title)}</h2><p>${sub}</p></div>${inner}<p class="doc-foot">${esc(docFootFor(k.code))}</p></div>`;
}
const cHeadSub = (k, grade, sem, time) => `<strong>${esc(k.subject)}: ${esc(k.topik)}</strong><br>${esc(grade)} · ${esc(sem)} · ${esc(time)}`;

/* --- Amerika Serikat: Madeline Hunter Lesson Plan (prosa) --- */
function buildUS(k) {
  const t = splitMin(k.menit, [1, 3, 2, 3, 2, 1]);
  const inner =
    cNote(k.code, "Lesson Plan", "Amerika Serikat", "Common Core State Standards (CCSS) or state standards",
      "There is no single mandatory national form in this country — the format below is the standard form in common use. Classic format: Madeline Hunter Lesson Plan (Vanderbilt University, Kean University).", "") +
    cSec("Lesson Information", `<div class="tbl-wrap"><table class="identitas"><tr><td>Course Name &amp; Number / Content Area</td><td>${esc(k.subject)}</td></tr><tr><td>Grade(s)</td><td>Grade ${esc(k.kelas)}</td></tr><tr><td>Lesson Plan # / Date / Title</td><td>${esc(k.topik)} — ${esc(k.tanggal)}</td></tr><tr><td>Instructor / Teacher</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>School</td><td>${esc(k.sekolah || "................................")}</td></tr><tr><td>Duration</td><td>${k.menit} minutes (${k.jp} ${k.jp === 1 ? "period" : "periods"} x 45 min)</td></tr></table></div>`) +
    cSec("Central Focus", cP(`The bigger purpose of this lesson: what students will learn about ${k.topik}, how it connects to the unit, and how it links to the standards and objectives below.`)) +
    cSec("State / Content Specific Standards", cP("Write the applicable state standard code(s) in full here (e.g. CCSS.ELA-LITERACY.…), plus any interdisciplinary standards. The standard for this lesson covers: " + k.topik + ".")) +
    cSec("Learning Objectives", `<p>Students will be able to…</p>${cOl(k.obj)}`) +
    cSec("Prerequisite Skill / Prior Knowledge", cP(`What students must already know and be able to do before this lesson on ${k.topik}, and which earlier standard supports it. Check it with a quick question at the start of the lesson.`)) +
    cSec("Materials / Instructional Resources", cUl(k.media)) +
    cSec("Anticipatory Set", `<p><strong>Hook (±${t[0]} min).</strong> ${esc(k.open)}</p>`) +
    cSec("Teaching: Input", `<p><strong>Direct Instruction — "I DO" (±${t[1]} min).</strong> ${esc(k.steps[0])}</p>`) +
    cSec("Teaching: Modeling", `<p><strong> (±${t[2]} min).</strong> The teacher shows and demonstrates the expected finished product or process for ${esc(k.topik)}, thinking aloud so students can follow the steps.</p>`) +
    cSec("Checking for Understanding", `<p><strong>Questioning throughout.</strong></p>${cOl(k.diag)}`) +
    cSec("Guided Practice — \"We do\"", `<p><strong> (±${t[3]} min).</strong> ${esc(k.steps[1])} The teacher circulates, checks understanding, and remediates as needed.</p>`) +
    cSec("Independent Practice — \"You do\"", `<p><strong> (±${t[4]} min).</strong> ${esc(k.steps[2])} Reinforcement without teacher supervision: seatwork, group or individual work, or homework on ${esc(k.topik)}.</p>`) +
    cSec("Closure", `<p><strong> (±${t[5]} min).</strong> ${esc(k.close)}</p>`) +
    cSec("Assessment Component", `<p>${esc(k.assess)}</p><p><strong>Formative:</strong> checks during the lesson (observation, questioning, exit ticket). <strong>Summative:</strong> end-of-unit assessment on ${esc(k.topik)}.</p>`) +
    cSec("Differentiation / Modification / Accommodation", `<p><strong>Differentiation:</strong> same objective, different route — e.g. tiered tasks on ${esc(k.topik)} for different readiness levels. <strong>Modification:</strong> the objective itself changes for students who need it. <strong>Accommodation:</strong> environmental support — extra time, preferential seating, breaks. Covers IEP/504 plans and English learners.</p>`) +
    cSec("Evaluation", cP("After the lesson: what worked, what did not, and what to change next time (follow-up survey / teacher reflection)."));
  return cDoc(k, "Lesson Plan", cHeadSub(k, `Grade ${k.kelas}`, k.semester === "2" ? "Semester 2" : "Semester 1", `${k.menit} minutes`), inner, { lang: "en" });
}

/* --- Australia: Lesson Plan (Australian Curriculum v9.0) --- */
function buildAU(k) {
  const t = splitMin(k.menit, [1, 3, 2, 3, 1]);
  const inner =
    cNote(k.code, "Lesson Plan", "Australia", "Australian Curriculum v9.0 (ACARA, 2022); state curricula (NSW/VIC/WA)",
      "There is no single mandatory national form in this country — the format below is the standard form in common use. Distinctive feature: Learning Intention + Success Criteria, displayed and discussed with students.", "") +
    cSec("Curriculum Link", cP(`Content description code from the Australian Curriculum v9.0 (e.g. AC9S4U02) — teacher to fill in for ${k.topik}. Learning area: ${k.subject}, Grade ${k.kelas}.`)) +
    cSec("Learning Intention", cP(`We are learning to… ${k.obj[0].replace(/^Students can /, "")}`)) +
    cSec("Success Criteria", `<p>I can…</p>${cOl([`I can explain ${k.topik} in my own words.`, `I can apply ${k.topik} to complete a task.`, `I can show what I learned about ${k.topik} clearly.`])}`) +
    cSec("Daily Review", `<p><strong> (±${t[0]} min).</strong> Review the previous lesson's content before starting ${esc(k.topik)}.</p>`) +
    cSec("Explicit Teaching — \"I do\"", `<p><strong> (±${t[1]} min).</strong> ${esc(k.steps[0])} The teacher models the skill, thinking aloud with a worked example.</p>`) +
    cSec("Guided Practice — \"We do\"", `<p><strong> (±${t[2]} min).</strong> ${esc(k.steps[1])} The teacher checks understanding as students practise together.</p>`) +
    cSec("Independent Practice — \"You do\"", `<p><strong> (±${t[3]} min).</strong> ${esc(k.steps[2])} Students apply the skill on their own.</p>`) +
    cSec("Closure / Exit Ticket", `<p><strong> (±${t[4]} min).</strong> ${esc(k.close)}</p>`) +
    cSec("Assessment", `<p>${esc(k.assess)}</p><p><strong>Formative:</strong> teacher observation and an exit ticket at the end of the lesson.</p>`) +
    cSec("Adjustments / Differentiation", cP(`Support / core / extension tasks on ${k.topik}. EAL/D (English as an Additional Language/Dialect) support, adjustments for students with disability, sentence stems where needed.`)) +
    cSec("Resources", cUl(k.media)) +
    cSec("Reflection / Teacher Notes", cP("What worked in this lesson on " + k.topik + "? What will you change next time?"));
  return cDoc(k, "Lesson Plan", cHeadSub(k, `Grade ${k.kelas}`, k.semester === "2" ? "Semester 2" : "Semester 1", `${k.menit} minutes`), inner, { lang: "en" });
}

/* --- Malaysia: Rancangan Pengajaran Harian (RPH) --- */
function buildMY(k) {
  const inner =
    cNote(k.code, "Rancangan Pengajaran Harian (RPH)", "Malaysia", "KSSR (Semakan 2017) / KSSM; DSKP (BPK, KPM)",
      "Format BPK/KPM (10 bahagian). KPM (17 Feb 2023) juga membenarkan RPH ringkas — hanya objektif, pengajaran, dan refleksi. Untuk sekolah rendah, hanya SATU Standard Pembelajaran (SP) bagi setiap pelajaran.", noteDraftFor(k.code)) +
    cSec("Maklumat Pelajaran", `<div class="tbl-wrap"><table class="identitas"><tr><td>Mata Pelajaran</td><td>${esc(k.subject)}</td></tr><tr><td>Kelas / Masa</td><td>Kelas ${esc(k.kelas)} · ${k.menit} minit (${k.jp} JP)</td></tr><tr><td>Tema / Tajuk</td><td>${esc(k.topik)}</td></tr><tr><td>Guru</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>Sekolah</td><td>${esc(k.sekolah || "................................")}</td></tr><tr><td>Tarikh</td><td>${esc(k.tanggal)}</td></tr></table></div>`) +
    cSec("Standard Pembelajaran (SP)", cP(`Kod SP daripada DSKP untuk ${k.topik} — guru menulis kodnya di sini (cth: 1.7.2) beserta pernyataannya. Hanya satu SP bagi satu pelajaran (sekolah rendah).`)) +
    cSec("Objektif (Objektif Pembelajaran)", `<p>Pada akhir pengajaran dan pembelajaran ini, murid akan dapat:</p>${cOl(k.obj)}`) +
    cSec("Aktiviti (Aktiviti Pengajaran dan Pembelajaran)", `<p><strong>1. Set Induksi.</strong> ${esc(k.open)}</p><p><strong>2. Penyampaian / Perkembangan.</strong></p>${cOl(k.steps)}<p><strong>3. Penutup.</strong> ${esc(k.close)}</p><p>Aktiviti berpusatkan murid (PAK21 — Pembelajaran Abad ke-21), berkumpulan/berpasangan/individu, menerapkan KBAT (Kemahiran Berfikir Aras Tinggi).</p>`) +
    cSec("Pengisian Kurikulum / EMK", cP("Elemen Merentas Kurikulum: Bahasa, Pendidikan Alam Sekitar, Nilai Murni, Sains & Teknologi, Patriotisme; Kreativiti & Inovatif, Keusahawanan, TMK — pilih yang berkaitan dengan " + k.topik + ".")) +
    cSec("Bahan Bantu Belajar (BBM / ABM)", cUl(k.media)) +
    cSec("Penilaian Pengajaran dan Pembelajaran (Penilaian P&P)", `<p>${esc(k.assess)}</p><p>Instrumen pentaksiran: kuiz, penulisan, lembaran kerja, pemerhatian — terkait Standard Prestasi / Tahap Penguasaan (TP 1–6, Pentaksiran Bilik Darjah).</p>`) +
    cSec("Refleksi / Impak", `<p><em>Ditulis selepas pentaksiran.</em></p><p>Bilangan murid yang mencapai objektif: ............ / ............ orang.</p><p>Tindakan susulan: <strong>pemulihan</strong> (murid belum mencapai objektif) / <strong>pengukuhan</strong> (murid mencapai objektif) / <strong>pengayaan</strong> (murid melebihi objektif).</p>`);
  return cDoc(k, "Rancangan Pengajaran Harian (RPH)", cHeadSub(k, `Kelas ${k.kelas}`, k.semester === "2" ? "Semester 2" : "Semester 1", `${k.menit} minit`), inner, { lang: "ms" });
}

/* --- Rusia: Технологическая карта урока (ФГОС) --- */
function buildRU(k) {
  const t = splitMin(k.menit, [1, 2, 1, 3, 2, 2, 2, 1]);
  const stages = [
    ["Организационный момент", `${t[0]} мин`, "Приветствует учащихся, проверяет готовность к уроку, создаёт мотивацию к изучению " + k.topik + ".", "Приветствуют учителя, настраиваются на учебную деятельность.", "Личностные, регулятивные"],
    ["Актуализация знаний", `${t[1]} мин`, "Задаёт вопросы о " + k.topik + ", организует пробное действие, фиксирует затруднения учащихся.", "Отвечают на вопросы, выполняют пробное действие, называют свои затруднения.", "Познавательные, регулятивные"],
    ["Постановка учебной задачи", `${t[2]} мин`, "Помогает учащимся определить место и причину затруднения, сформулировать цель урока.", "Определяют цель урока и план выхода из затруднения.", "Регулятивные, познавательные"],
    ["Открытие «нового знания»", `${t[3]} мин`, "Организует работу по построению проекта выхода из затруднения; представляет новый материал о " + k.topik + ".", "Строят план, открывают новое знание о " + k.topik + ", фиксируют его в речи и в записи.", "Познавательные, коммуникативные"],
    ["Первичное закрепление", `${t[4]} мин`, "Организует фронтальную и групповую работу по закреплению " + k.topik + " с проговариванием вслух.", "Выполняют задания по " + k.topik + ", проговаривают алгоритм вслух.", "Познавательные, коммуникативные"],
    ["Самостоятельная работа с самопроверкой по эталону", `${t[5]} мин`, "Предлагает самостоятельную работу по " + k.topik + " и эталон для самопроверки.", "Выполняют работу самостоятельно, проверяют себя по эталону, оценивают результат.", "Регулятивные, познавательные"],
    ["Включение нового знания в систему знаний и повторение", `${t[6]} мин`, "Организует задания на применение " + k.topik + " в новых ситуациях.", "Применяют новое знание о " + k.topik + ", повторяют изученное.", "Познавательные, регулятивные"],
    ["Рефлексия учебной деятельности", `${t[7]} мин`, "Организует самооценку: соотношение цели и результата урока.", "Оценивают свою работу на уроке, называют, что получилось, и ставят цели на будущее.", "Личностные, регулятивные, коммуникативные"]
  ];
  const inner =
    cNote(k.code, "Технологическая карта урока", "Rusia", "ФГОС — Федеральный государственный образовательный стандарт (приказы Минпросвещения № 286/287 от 31.05.2021)",
      "Технологическая карта — формат, рекомендованный школой (локальный акт), а не федеральный бланк. Основа: системно-деятельностный подход. Тип урока ниже — урок «открытия» нового знания.", noteDraftFor(k.code)) +
    cSec("Технологическая карта урока", `<div class="tbl-wrap"><table class="identitas"><tr><td>Дата</td><td>${esc(k.tanggal)}</td></tr><tr><td>Предмет</td><td>${esc(k.subject)}</td></tr><tr><td>Класс</td><td>${esc(k.kelas)} класс</td></tr><tr><td>Учитель</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>Школа</td><td>${esc(k.sekolah || "................................")}</td></tr><tr><td>Тема урока</td><td>${esc(k.topik)}</td></tr><tr><td>Тип урока</td><td>Урок «открытия» нового знания</td></tr><tr><td>Длительность</td><td>${k.menit} минут (${k.jp} урока)</td></tr></table></div>`) +
    cSec("Цель урока", cP(`Создать условия для изучения ${k.topik}: учащиеся смогут объяснить ${k.topik} и применить полученные знания на практике.`)) +
    cSec("Задачи урока", `<p><strong>Образовательные:</strong> учащиеся узнают ${esc(k.topik)} и научатся применять знания о нём.</p><p><strong>Воспитательные:</strong> воспитывать интерес к изучению ${esc(k.topik)} и ответственное отношение к учёбе.</p><p><strong>Развивающие:</strong> развивать умение объяснять ${esc(k.topik)}, работать с информацией и оценивать свою работу.</p>`) +
    cSec("Планируемые результаты", `<p><strong>Личностные:</strong> проявляют интерес к изучению ${esc(k.topik)}, осознают значение темы.</p><p><strong>Метапредметные (УУД):</strong> умеют работать с информацией о ${esc(k.topik)}, планировать свою деятельность и оценивать результат.</p><p><strong>Предметные:</strong> знают ${esc(k.topik)} и умеют применять знания на практике.</p>`) +
    cSec("Формируемые УУД", cP("Универсальные учебные действия: личностные, регулятивные, познавательные, коммуникативные. УУД, формируемые на каждом этапе, указаны в таблице ниже.")) +
    cSec("Учебно-методическое обеспечение / Оборудование", cUl(k.media)) +
    cSec("Методы обучения", cP(`Рассказ, беседа, фронтальный опрос, демонстрация, инструктаж; работа в парах и группах; ИКТ. Методы подбираются под тему ${k.topik}.`)) +
    cSec("Организационная структура урока", cTbl(["Этап урока", "Время", "Деятельность учителя", "Деятельность учащихся", "Формируемые УУД"], stages.map(s => s.map(cCell)))) +
    cSec("Домашнее задание", cP(`Повторить материал о ${k.topik}; выполнить задание по учебнику. Объём и время выполнения указываются учителем.`)) +
    cAppendix(k, "Приложение: задания по теме", `Примеры заданий по теме «${k.topik}» (черновик на английском языке — переведите и адаптируйте).`);
  return cDoc(k, "Технологическая карта урока", `<strong>${esc(k.subject)}: ${esc(k.topik)}</strong><br>Класс ${esc(k.kelas)} · ${esc(k.tanggal)} · ${k.menit} минут`, inner, { lang: "ru" });
}

/* --- Ukraina: Конспект уроку (НУШ) --- */
function buildUA(k) {
  const t = splitMin(k.menit, [1, 1, 1, 1, 2, 3, 2, 1, 1, 1]);
  const stages = [
    ["I. Організаційний", `${t[0]} хв`, "Привітання, перевірка готовності класу до уроку з теми " + k.topik + "."],
    ["II. Перевірка домашнього завдання", `${t[1]} хв`, "Перевірка виконання домашнього завдання; виправлення помилок."],
    ["III. Формування мети й завдань уроку", `${t[2]} хв`, "Разом з учнями формулюємо мету уроку про " + k.topik + "."],
    ["IV. Мотивація навчальної діяльності", `${t[3]} хв`, "Створення проблемної ситуації: чому " + k.topik + " важливо вивчити?"],
    ["V. Актуалізація опорних знань, умінь, навичок", `${t[4]} хв`, "Повторення опорних знань, потрібних для вивчення " + k.topik + "."],
    ["VI. Вивчення нового матеріалу", `${t[5]} хв`, "Теорія і практика: учні опановують " + k.topik + " (пояснення вчителя, робота з джерелами, спостереження)."],
    ["VII. Первинне закріплення і корекція", `${t[6]} хв`, "Вправи на закріплення " + k.topik + "; корекція помилок."],
    ["VIII. Підсумки уроку", `${t[7]} хв`, "Узагальнення: що нового дізналися про " + k.topik + "?"],
    ["IX. Домашнє завдання", `${t[8]} хв`, "Диференційоване домашнє завдання про " + k.topik + " (усне, письмове, практичне) з обсягом і часом виконання."],
    ["X. Рефлексія", `${t[9]} хв`, "Самооцінка учнів: що вдалося, що ще важко, що робити далі."]
  ];
  const inner =
    cNote(k.code, "Конспект уроку", "Ukraina", "НУШ — Нова українська школа; Державний стандарт (компетентнісний підхід)",
      "Формат за методичними рекомендаціями (Na Urok) — «стандартний формат, що є звичним», а не бланк міністерства. Очікувані результати навчання — компетентнісні.", noteDraftFor(k.code)) +
    cSec("Конспект уроку", `<div class="tbl-wrap"><table class="identitas"><tr><td>Тема</td><td>${esc(k.topik)}</td></tr><tr><td>Предмет</td><td>${esc(k.subject)}</td></tr><tr><td>Клас</td><td>${esc(k.kelas)} клас</td></tr><tr><td>Дата</td><td>${esc(k.tanggal)}</td></tr><tr><td>Учитель</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>Школа</td><td>${esc(k.sekolah || "................................")}</td></tr><tr><td>Тривалість</td><td>${k.menit} хвилин</td></tr></table></div>`) +
    cSec("Мета", `<p><strong>а) Навчальна:</strong> учні зможуть пояснити ${esc(k.topik)} і застосувати знання на практиці.</p><p><strong>б) Розвивальна:</strong> розвивати логічні операції, критичне мислення, вміння працювати з інформацією про ${esc(k.topik)}.</p><p><strong>в) Виховна:</strong> виховувати інтерес до навчання, відповідальність, повагу до думки інших.</p>`) +
    cSec("Тип уроку", cP("Комбінований урок (вивчення нового матеріалу з закріпленням).")) +
    cSec("Форма проведення уроку", cP("Урок-бесіда з елементами практичної роботи; робота в парах і групах.")) +
    cSec("Методи і прийоми", cP(`Бесіда, пояснення, демонстрація, практична робота, робота з підручником — під тему ${k.topik}.`)) +
    cSec("Наочність та обладнання", cUl(k.media)) +
    cSec("Література", cP("Підручник і посібники з " + k.subject + " (автор, назва, рік, розділ/сторінки — заповнює вчитель).")) +
    cSec("Етапи уроку", cTbl(["Етап", "Час", "Зміст етапу"], stages.map(s => s.map(cCell)))) +
    cSec("Домашнє завдання", cP(`Диференційоване домашнє завдання про ${k.topik}: усне, письмове, практичне — з обсягом і часом виконання.`)) +
    cAppendix(k, "Додаток: завдання за темою", `Приклади завдань за темою «${k.topik}» (чернетка англійською мовою — перекладіть та адаптуйте).`);
  return cDoc(k, "Конспект уроку", `<strong>${esc(k.subject)}: ${esc(k.topik)}</strong><br>Клас ${esc(k.kelas)} · ${esc(k.tanggal)} · ${k.menit} хвилин`, inner, { lang: "uk" });
}

/* --- Polandia: Konspekt lekcji --- */
function buildPL(k) {
  const t = splitMin(k.menit, [1, 5, 2, 1]);
  const inner =
    cNote(k.code, "Konspekt lekcji", "Polandia", "Podstawa programowa (MEN, 2018, zmieniona 2024); kompetencje kluczowe UE",
      "Nie ma jednego obowiązkowego formularza krajowego — poniższy format jest standardowym, powszechnie stosowanym formatem. Cechy charakterystyczne: NaCoBeZU (cel w języku ucznia + kryteria sukcesu) oraz ocenianie kształtujące (bilet wyjścia, samoocena „światłami”).", noteDraftFor(k.code)) +
    cSec("Dane ogólne", `<div class="tbl-wrap"><table class="identitas"><tr><td>Klasa</td><td>Klasa ${esc(k.kelas)}</td></tr><tr><td>Data</td><td>${esc(k.tanggal)}</td></tr><tr><td>Czas trwania</td><td>${k.menit} minut</td></tr><tr><td>Nauczyciel</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>Szkoła</td><td>${esc(k.sekolah || "................................")}</td></tr><tr><td>Przedmiot</td><td>${esc(k.subject)}</td></tr></table></div>`) +
    cSec("Krąg tematyczny i temat dnia", cP(`Temat: ${k.topik}.`)) +
    cSec("Cel ogólny", cP(`Uczniowie poznają i zrozumieją ${k.topik} oraz potrafią zastosować zdobytą wiedzę w praktyce.`)) +
    cSec("Cele operacyjne", `<p>Uczeń:</p><ol><li>wymienia podstawowe pojęcia związane z tematem ${esc(k.topik)};</li><li>opisuje ${esc(k.topik)} własnymi słowami;</li><li>porównuje przykłady ${esc(k.topik)} i wskazuje różnice;</li><li>uzasadnia swoje zdanie na temat ${esc(k.topik)}.</li></ol>`) +
    cSec("Cel w języku ucznia i kryteria sukcesu (NaCoBeZU)", `<p><strong>NaCoBeZU:</strong> Umiem wyjaśnić, czym jest ${esc(k.topik)}.</p><p><strong>Kryteria sukcesu:</strong> potrafię podać przykład ${esc(k.topik)}, opisać go własnymi słowami i zastosować w zadaniu. Kryteria pokazywane na początku lekcji i przywoływane na końcu.</p>`) +
    cSec("Podstawa programowa i kompetencje kluczowe", cP("Wymagania podstawy programowej realizowane na lekcji (z kodami, np. I.8, II.5 — wypełnia nauczyciel) oraz kompetencje kluczowe UE.")) +
    cSec("Metody", cP("Rozmowa, pogadanka, burza mózgów, metoda zadań, praca z tekstem, metody aktywizujące.")) +
    cSec("Formy pracy", cP("Indywidualna, w parach, w grupach, zbiorowa.")) +
    cSec("Środki dydaktyczne", cUl(k.media)) +
    cSec("Przebieg zajęć / Tok lekcji", cTbl(["Ogniwo lekcji", "Czas", "Działania nauczyciela i uczniów"], [
      ["Wprowadzenie", `${t[0]} min`, "Powitanie, sprawdzenie obecności, przypomnienie poprzedniego tematu, przedstawienie celu lekcji o " + k.topik + "."].map(cCell),
      ["Część główna", `${t[1]} min`, "Praca z materiałem o " + k.topik + ": aktywizacja, ćwiczenia w parach, dyskusja. " + k.steps[0]].map(cCell),
      ["Utrwalenie", `${t[2]} min`, "Krótkie zadanie sprawdzające z " + k.topik + "; omówienie błędów. " + k.steps[1]].map(cCell),
      ["Podsumowanie", `${t[3]} min`, "Podsumowanie lekcji, praca domowa, ewaluacja. " + k.close].map(cCell)
    ])) +
    cSec("Ewaluacja", `<p><strong>Bilet wyjścia</strong> (exit ticket): na koniec lekcji uczniowie krótko odpowiadają, czego się nauczyli o ${esc(k.topik)}.</p><p><strong>Samoocena „światłami”:</strong> uczniowie oceniają się światłami — zielone (rozumiem), żółte (częściowo), czerwone (potrzebuję pomocy).</p>`) +
    cSec("Uwagi po zajęciach", cP("Miejsce na uwagi nauczyciela po lekcji.")) +
    cAppendix(k, "Załącznik: zadania do tematu", `Przykładowe zadania na temat „${k.topik}” (szkic w języku angielskim — przetłumacz i dostosuj).`);
  return cDoc(k, "Konspekt lekcji", cHeadSub(k, `Klasa ${k.kelas}`, k.semester === "2" ? "Semestr 2" : "Semestr 1", `${k.menit} minut`), inner, { lang: "pl" });
}

/* --- Jerman: Unterrichtsentwurf --- */
function buildDE(k) {
  const t = splitMin(k.menit, [1, 5, 2, 2, 1]);
  const verlauf = [
    ["Einstieg", `${t[0]} Min.`, "Begrüßung; Alltagsbezug zu " + k.topik + " herstellen; Vorwissen aktivieren; Fragestellung an die Klasse richten.", "Die Lernenden werden für " + k.topik + " motiviert, äußern ihr Vorwissen und formulieren erste Fragen.", "Plenum", "Tafel"],
    ["Erarbeitung I", `${Math.round(t[1] * 0.6)} Min.`, "Arbeitsauftrag zu " + k.topik + " stellen; Material austeilen; Hilfen anbieten.", "Die Lernenden erarbeiten " + k.topik + " angeleitet und notieren erste Ergebnisse.", "Partnerarbeit", "Arbeitsblatt"],
    ["Erarbeitung II", `${t[1] - Math.round(t[1] * 0.6)} Min.`, "Gruppenarbeit zu " + k.topik + " anleiten; beraten und beobachten.", "Die Lernenden erarbeiten " + k.topik + " selbstständig in Gruppen und halten Ergebnisse fest.", "Gruppenarbeit", "Material"],
    ["Sicherung / Ergebnissicherung", `${t[2]} Min.`, "Ergebnisse vorstellen lassen, vergleichen und korrigieren; Tafelbild festhalten.", "Die Lernenden stellen ihre Ergebnisse zu " + k.topik + " vor und korrigieren sie.", "Plenum", "Tafelbild"],
    ["Vertiefung / Transfer", `${t[3]} Min.`, "Anwendungsaufgabe zu " + k.topik + " in veränderter Situation stellen.", "Die Lernenden wenden " + k.topik + " auf einen neuen Kontext an.", "Einzelarbeit", "Aufgabe"],
    ["Zusammenfassung / Ausblick", `${t[4]} Min.`, "Stunde zusammenfassen; Ausblick auf die nächste Stunde geben; Reserveaufgabe bereithalten.", "Die Lernenden fassen die Stunde zusammen und notieren offene Fragen.", "Plenum", "—"]
  ];
  const inner =
    cNote(k.code, "Unterrichtsentwurf", "Jerman", "KMK Bildungsstandards (2022) + Kernlehrplan / Bildungsplan des Landes",
      "Es gibt kein allgemeinverbindliches Schema für die Unterrichtsplanung — bindend sind die Vorgaben der Universität bzw. des Studienseminars. Dieses ausführliche Dokument wird in der Lehrerausbildung (Referendariat) und bei Lehrproben verwendet; berufstätige Lehrkräfte nutzen in der Regel nur den Verlaufsplan.", noteDraftFor(k.code)) +
    cSec("Deckblatt", `<div class="tbl-wrap"><table class="identitas"><tr><td>Name</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>Schule</td><td>${esc(k.sekolah || "................................")}</td></tr><tr><td>Datum / Zeit / Raum</td><td>${esc(k.tanggal)} · ${k.menit} Minuten</td></tr><tr><td>Fach</td><td>${esc(k.subject)}</td></tr><tr><td>Klasse</td><td>Klasse ${esc(k.kelas)}</td></tr><tr><td>Thema</td><td>${esc(k.topik)}</td></tr></table></div>`) +
    cSec("Bedingungsanalyse", `<p>Lerngruppe: Klasse ${esc(k.kelas)}. Die Schülerinnen und Schüler bringen unterschiedliche Vorkenntnisse zu ${esc(k.topik)} mit; Leistungsstand, Arbeits- und Sozialverhalten sowie diagnostizierte Förderbedarfe sind zu berücksichtigen. Jede Feststellung hat eine didaktische Konsequenz: Aufgaben zu ${esc(k.topik)} werden in zwei Niveaus angeboten, schwächere Lernende erhalten Bildhilfen.</p><p>Stellung der Stunde in der Unterrichtsreihe: Diese Stunde führt ${esc(k.topik)} ein und bereitet die folgenden Stunden der Reihe vor.</p>`) +
    cSec("Sachanalyse", `<p>Das Thema ${esc(k.topik)} wird auf akademischem Niveau analysiert: zentrale Begriffe, fachliche Struktur, Theorien und Kontroversen. Die Sachanalyse bildet die fachliche Grundlage der gesamten Planung; bewusst Ausgelassenes wird benannt. (Entwurf: Bitte ergänzen Sie diese Sachanalyse vor der Verwendung aus der Fachliteratur.)</p>`) +
    cSec("Didaktische Analyse", `<p><strong>Einordnung im Lehrplan:</strong> ${esc(k.topik)} ist im Kernlehrplan des Faches ${esc(k.subject)} verankert.</p><p><strong>Bedeutung des Themas</strong> (nach Klafki): ${esc(k.topik)} ist für die Gegenwart und Zukunft der Lernenden bedeutsam, weil es ihr Verständnis der Welt und ihr Handeln im Alltag betrifft.</p><p><strong>Didaktische Reduktion:</strong> Die fachliche Komplexität von ${esc(k.topik)} wird auf den wesentlichen Kern reduziert.</p><p><strong>Antizipierte Schwierigkeiten:</strong> Fachbegriffe und abstrakte Zusammenhänge zu ${esc(k.topik)}; Gegenmaßnahme: anschauliche Beispiele und gestufte Aufgaben.</p>`) +
    cSec("Lernziele / Stundenziel + Teilziele", `<p><strong>Stundenziel:</strong> Die Schülerinnen und Schüler können ${esc(k.topik)} erklären und anwenden.</p><ol><li>Die Schülerinnen und Schüler nennen zentrale Begriffe zu ${esc(k.topik)}.</li><li>Die Schülerinnen und Schüler beschreiben ${esc(k.topik)} anhand von Beispielen.</li><li>Die Schülerinnen und Schüler begründen ihre Aussagen zu ${esc(k.topik)} mit Fachwissen.</li></ol>`) +
    cSec("Methodische Analyse / Methodische Überlegungen", `<p><strong>Sozialformen:</strong> Plenum, Partnerarbeit, Gruppenarbeit, Einzelarbeit — gewählt nach Phase (siehe Verlaufsplan).</p><p><strong>Medien:</strong> Tafelbild, Arbeitsblätter, ${esc(k.subject)}-Lehrbuch, digitale Medien.</p><p><strong>Alternativen / Differenzierung:</strong> Falls die Erarbeitung schneller geht, steht eine Vertiefungsaufgabe bereit; falls sie länger dauert, wird die Vertiefung zur Hausaufgabe.</p>`) +
    cSec("Verlaufsplan", cTbl(["Phase", "Zeit", "Lehreraktivität", "Schüleraktivität", "Sozialform", "Medien"], verlauf.map(r => r.map(cCell)))) +
    cSec("Reflexion", cP("Nach der Stunde auszufüllen: Zielerreichung, Abweichungen vom Plan und ihr Umgang, Perspektive der Lernenden, was funktioniert hat — und Schlussfolgerungen für die nächste Stunde.")) +
    cSec("Anhang", cP("Sitzplan, Arbeitsblätter mit Musterlösungen, Folien, Tafelbild, Zusatzaufgaben, Quellen.")) +
    cSec("Literaturverzeichnis", cP("Fachliteratur und Lehrwerke zu " + k.subject + " — alphabetisch (auszufüllen).")) +
    cAppendix(k, "Anhang: Beispielaufgaben zum Thema", `Beispielaufgaben zum Thema „${k.topik}” (Entwurf auf Englisch — bitte übersetzen und anpassen).`);
  return cDoc(k, "Unterrichtsentwurf", cHeadSub(k, `Klasse ${k.kelas}`, k.semester === "2" ? "2. Halbjahr" : "1. Halbjahr", `${k.menit} Minuten`), inner, { lang: "de" });
}

/* --- Prancis: Fiche de préparation --- */
function buildFR(k) {
  const t = splitMin(k.menit, [1, 2, 3, 2, 2, 2, 1, 1]);
  const deroulement = [
    ["Mise en route / Lancement", `${t[0]} min`, "Rappel de la séance précédente ; présentation de l'objectif de la séance sur " + k.topik + ".", "Ce que l'on sait déjà ; ce que l'on cherche.", "Collectif", "L'enseignant présente et questionne.", "Tableau"],
    ["Découverte", `${t[1]} min`, "Premier contact avec la situation sur " + k.topik + " : observation du matériel, questions, hypothèses.", "Observer, questionner, émettre des hypothèses.", "Collectif", "L'enseignant présente la situation.", "Supports, affichages"],
    ["Recherche", `${t[2]} min`, "Travail sur la situation-problème liée à " + k.topik + " : " + k.steps[0], "Chercher des procédures, essayer, discuter.", "Individuel / binômes", "L'enseignant observe et relance.", "Fiches, matériel"],
    ["Mise en commun", `${t[3]} min`, "Comparaison des procédures et des résultats ; discussion collective sur " + k.topik + ".", "Présenter sa démarche, écouter les autres.", "Collectif", "L'enseignant anime la discussion.", "Tableau"],
    ["Institutionnalisation", `${t[4]} min`, "Le savoir découvert est fixé comme savoir commun : trace écrite dans le cahier sur " + k.topik + ".", "Reformuler et noter le savoir officiel.", "Collectif", "L'enseignant institutionnalise.", "Cahier, trace écrite"],
    ["Entraînement", `${t[5]} min`, "Application du savoir dans des exercices sur " + k.topik + " : " + k.steps[1], "S'entraîner, appliquer les procédures.", "Individuel", "L'enseignant aide et corrige.", "Exercices, ardoise"],
    ["Réinvestissement", `${t[6]} min`, "Application de " + k.topik + " dans un nouveau contexte.", "Réinvestir le savoir.", "Individuel / binômes", "L'enseignant observe.", "Exercices"],
    ["Évaluation / Vérification", `${t[7]} min`, "Vérification formative de l'objectif : " + k.steps[2], "Montrer ce que l'on a appris.", "Individuel", "L'enseignant évalue et note.", "Ardoise, exercice"]
  ];
  const inner =
    cNote(k.code, "Fiche de préparation", "Prancis", "Socle commun de connaissances, de compétences et de culture (Décret n° 2015-372) + programmes par cycle",
      "Aucun texte n'impose un format de fiche de préparation ; la structure ci-dessous est le standard couramment utilisé en formation des enseignants. Une fiche = une séance, dans une séquence pédagogique.", noteDraftFor(k.code)) +
    cSec("En-tête", `<div class="tbl-wrap"><table class="identitas"><tr><td>Discipline / Domaine d'apprentissage</td><td>${esc(k.subject)}</td></tr><tr><td>Niveau</td><td>${esc(k.kelas)}e année</td></tr><tr><td>Titre de la séance</td><td>${esc(k.topik)}</td></tr><tr><td>Séance</td><td>Séance n° 1 / ${k.pertemuan} séances</td></tr><tr><td>Date</td><td>${esc(k.tanggal)}</td></tr><tr><td>Durée</td><td>${k.menit} minutes</td></tr><tr><td>Enseignant(e)</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>École</td><td>${esc(k.sekolah || "................................")}</td></tr></table></div>`) +
    cSec("Titre et objectif d'apprentissage de la séquence", cP(`Séquence : ${k.topik} — objectif général : les élèves comprennent ${k.topik} et savent l'utiliser dans des situations variées.`)) +
    cSec("Objectif(s) d'apprentissage (de la séance)", `<ol><li>À la fin de la séance, les élèves seront capables d'expliquer ${esc(k.topik)} avec leurs propres mots.</li><li>Les élèves seront capables d'appliquer ${esc(k.topik)} pour résoudre un problème ou réaliser une tâche.</li></ol>`) +
    cSec("Compétences visées", cP("Compétences du programme travaillées sur " + k.topik + " — à citer telles qu'elles sont écrites dans le programme en vigueur (relation avec les programmes et le socle commun).")) +
    cSec("Attendu de fin de cycle", cP("Attendu de fin de cycle correspondant à " + k.topik + " — à citer d'après le programme en vigueur pour l'année scolaire.")) +
    cSec("Prérequis", cP("Ce que les élèves doivent déjà maîtriser avant d'aborder " + k.topik + " ; vérification rapide en début de séance.")) +
    cSec("Matériel", cUl(["Tableau / vidéoprojecteur", "Fiches d'activités sur " + k.topik, "Exemples de textes / images / vidéos sur " + k.topik, "Manuel de " + k.subject + " — " + k.kelas + "e année"])) +
    cSec("Déroulement (par phases)", cTbl(["Durée", "Déroulement — étapes et consignes", "Activité de l'élève", "Dispositif", "Rôle de l'enseignant", "Matériel"], deroulement.map(r => r.map(cCell)))) +
    cSec("Différenciation", cP("Étayage et coup de pouce pour les élèves fragiles (aide ciblée sur " + k.topik + ") ; tâches d'approfondissement pour les élèves rapides — décidées avant la séance.")) +
    cSec("Évaluation et bilan", `<p><strong>Évaluation diagnostique</strong> (début de séquence), <strong>évaluation formative</strong> (fin de chaque séance, par observation, exercice, ardoise), <strong>évaluation sommative</strong> (fin de séquence).</p><p><strong>Critères de réussite :</strong> l'élève explique ${esc(k.topik)} avec un exemple ; il applique le savoir dans un exercice.</p><p><strong>Bilan (après la séance) :</strong> ce qui a fonctionné, ce qu'il faut changer, remédiation envisagée.</p>`) +
    cAppendix(k, "Annexe : exemples d'activités", `Exemples d'activités sur « ${k.topik} » (brouillon en anglais — à traduire et adapter).`);
  return cDoc(k, "Fiche de préparation", cHeadSub(k, `${k.kelas}e année`, k.semester === "2" ? "Semestre 2" : "Semestre 1", `${k.menit} minutes`), inner, { lang: "fr" });
}

/* --- Jepang: 学習指導案 --- */
function buildJP(k) {
  const t = splitMin(k.menit, [1, 4, 1]);
  const unitRows = [];
  for (let i = 1; i <= k.pertemuan; i++) {
    const act = i === 1 ? `${k.topik}の基本的な内容と例を理解する。` : i === k.pertemuan ? `${k.topik}を活用し、成果を発表する。` : `${k.topik}について深く学び、話し合う。`;
    unitRows.push([`第${i}時`, act, "知識・技能 / 思考・判断・表現", "記述の点検・行動の観察"].map(cCell));
  }
  const inner =
    cNote(k.code, "学習指導案", "Jepang", "学習指導要領 (Course of Study, MEXT, 2017–18 revision)",
      "「学習指導案には、定まった形式や基準はない」— 下の例は岡山県教育委員会の様式に沿っています。この文書は授業研究のための文書であり、同僚による参観と協議を前提に書かれています。", noteDraftFor(k.code)) +
    cSec("学習指導案", `<div class="tbl-wrap"><table class="identitas"><tr><td>教科（科目名）</td><td>${esc(k.subject)}</td></tr><tr><td>学校・年・組</td><td>${esc(k.sekolah || "................................")}・${esc(k.kelas)}年</td></tr><tr><td>日時・校時・教室</td><td>${esc(k.tanggal)}・${k.menit}分</td></tr><tr><td>指導者</td><td>${esc(k.guru || "................................")}</td></tr></table></div>`) +
    cSec("単元名", cP(k.topik)) +
    cSec("単元の目標", `<p><strong>知識及び技能：</strong>${esc(k.topik)}について理解できる。</p><p><strong>思考力・判断力・表現力等：</strong>${esc(k.topik)}について考え、判断し、表現できる。</p><p><strong>学びに向かう力・人間性等：</strong>${esc(k.topik)}の学習に主体的に取り組もうとする。</p>`) +
    cSec("本単元における言語活動", cP(`${k.topik}について、自分の考えを言葉で表現し、友達と伝え合う活動を中心とする。`)) +
    cSec("単元の評価規準", `<p><strong>知識・技能：</strong>${esc(k.topik)}について理解している。</p><p><strong>思考・判断・表現：</strong>${esc(k.topik)}について考え、表現している。</p><p><strong>主体的に学習に取り組む態度：</strong>粘り強く${esc(k.topik)}の学習に取り組み、自らの学習を調整しようとしている。</p>`) +
    cSec("指導上の立場", `<p><strong>単元観：</strong>${esc(k.topik)}は、学習指導要領において重要な内容であり、既習事項とのつながりと今後の学習への発展を踏まえて指導する。</p><p><strong>生徒観：</strong>${esc(k.kelas)}年の生徒は${esc(k.topik)}について部分的に知っているが、深い理解には課題がある。</p><p><strong>指導観：</strong>生徒一人一人が${esc(k.topik)}について考え、対話を通して理解を深められるよう、学習活動と手立てを工夫する。</p>`) +
    cSec("指導と評価の計画", cTbl(["次・時", "主たる学習活動", "評価する内容", "評価方法"], unitRows)) +
    cSec("本時案", `<p><strong>本時の目標：</strong>${esc(k.topik)}について説明することができる。</p>` +
      cTbl(["学習活動", "教師の指導・支援", "評価規準及び評価方法"], [
        [`導入（${t[0]}分）`, "前時の学習を振り返り、本時のめあてを示す。", "生徒は本時のめあてを理解している。／行動の観察"].map(cCell),
        [`展開（${t[1]}分）`, "生徒が" + k.topik + "について調べ、考え、表現できるよう支援する。「努力を要する」と評価される生徒には個別の手立てを行う。", "生徒は" + k.topik + "について考え、表現している。／記述の分析・行動の観察"].map(cCell),
        [`まとめ（${t[2]}分）`, "本時で学んだことをまとめ、振り返り（振り返り）を行う。", "生徒は本時の学びを振り返っている。／記述の点検"].map(cCell)
      ]) +
      `<p><strong>準備物：</strong>教科書、ワークシート、${esc(k.topik)}に関する資料。</p>`) +
    cAppendix(k, "付録：課題例", `「${k.topik}」に関する課題例（英語の下書き — 翻訳し、調整してください）。`);
  return cDoc(k, "学習指導案", `<strong>${esc(k.subject)}：${esc(k.topik)}</strong><br>${esc(k.kelas)}年 · ${esc(k.tanggal)} · ${k.menit}分`, inner, { lang: "ja" });
}

/* --- Korea Selatan: 수업 지도안 --- */
function buildKR(k) {
  const t = splitMin(k.menit, [1, 7, 1]);
  const unitRows = [];
  for (let i = 1; i <= k.pertemuan; i++) {
    const act = i === 1 ? `${k.topik}의 기본 개념과 예 이해하기` : i === k.pertemuan ? `${k.topik} 적용하고 결과 발표하기` : `${k.topik} 심화 학습: 연습과 토론`;
    unitRows.push([`${i}차시`, act, "진단·형성·총괄 평가"].map(cCell));
  }
  const inner =
    cNote(k.code, "수업 지도안", "Korea Selatan", "2015 개정 교육과정 / 2022 개정 교육과정 (Ministry of Education); 성취기준",
      "인용된 지도안의 예는 2015 개정 교육과정을 반영합니다. 2022 개정 교육과정은 2024년부터 단계적으로 적용됩니다. 세 가지 상세 수준: 세안(상세안) / 약안(약식안) / 절충안. 단계별 시간 배분 기준: 도입 10–15% / 전개 70–80% / 정리 10–15%.", noteDraftFor(k.code)) +
    cSec("수업 지도안", `<div class="tbl-wrap"><table class="identitas"><tr><td>교과</td><td>${esc(k.subject)}</td></tr><tr><td>학년·반</td><td>${esc(k.kelas)}학년</td></tr><tr><td>일시</td><td>${esc(k.tanggal)} · ${k.menit}분</td></tr><tr><td>지도 교사</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>학교</td><td>${esc(k.sekolah || "................................")}</td></tr></table></div>`) +
    cSec("I. 단원의 개관", `<p><strong>단원명：</strong>${esc(k.topik)}</p><p><strong>단원 설정의 이유：</strong>${esc(k.topik)}은(는) 학생들의 실생활과 밀접하며, 이후 학습의 기초가 되므로 단원으로 설정하였다。</p><p><strong>단원의 목표：</strong></p><ul><li><strong>이해면：</strong>학생은 ${esc(k.topik)}의 개념을 이해할 수 있다。</li><li><strong>기능면：</strong>학생은 ${esc(k.topik)}을(를) 활용하여 문제를 해결할 수 있다。</li><li><strong>태도면：</strong>학생은 ${esc(k.topik)} 학습에 적극적으로 참여하려는 태도를 가진다。</li></ul><p><strong>단원의 계열：</strong>이전 단원의 학습과 연계되며, 다음 단원의 기초가 된다。</p>` +
      cTbl(["차시", "학습 내용", "평가"], unitRows) +
      `<p><strong>단원의 평가 계획：</strong>진단 평가, 형성 평가, 총괄 평가를 단원 목표와 연계하여 실시하며, 학생의 행동을 관찰한다。</p><p><strong>지도상의 유의점：</strong>모든 학생이 참여할 수 있도록 수준별 활동을 준비하고, ${esc(k.topik)}에 대한 흥미를 유지한다。</p>`) +
    cSec("II. 본시 전개", `<p><strong>본시 학습：</strong>본시 학습 내용은 ${esc(k.topik)}이며, 학생의 준비도와 좌석 배치도를 고려하여 지도한다。</p><p><strong>본시 학습목표：</strong>학생은 ${esc(k.topik)}에 대해 설명할 수 있다。</p><p><strong>성취기준：</strong>성취기준 코드(예: [12고전03-02]) — 교사가 교육과정에서 기입한다。</p>` +
      cTbl(["학습 단계 (시간)", "학습 요소", "교수·학습 과정", "핵심역량", "자료 및 유의사항"], [
        [`도입 (${t[0]}분)`, "전시학습 상기, 동기 유발", "인사, 이전 학습 상기, 학습 목표 제시", "의사소통 역량", "노래, 영상, 사진"].map(cCell),
        [`전개 (${t[1]}분)`, "학생 중심 활동", k.steps[0] + " / " + k.steps[1], "창의적 사고 역량, 공동체 역량", "활동 자료, 모둠 활동"].map(cCell),
        [`정리 (${t[2]}분)`, "학습 내용 정리, 형성평가", "학습 내용 요약, 형성평가, 차시 예고, 인사. " + k.close, "자기관리 역량", "형성평가 문항"].map(cCell)
      ]) +
      `<p><strong>본시 평가：</strong>관점 — 학생이 ${esc(k.topik)}에 대해 설명할 수 있는가。방법 — 관찰, 형성평가, 발표 평가。</p>`) +
    cAppendix(k, "부록: 과제 예시", `「${k.topik}」 관련 과제 예시(영어 초안 — 번역하고 조정해 주세요).`);
  return cDoc(k, "수업 지도안", `<strong>${esc(k.subject)}：${esc(k.topik)}</strong><br>${esc(k.kelas)}학년 · ${esc(k.tanggal)} · ${k.menit}분`, inner, { lang: "ko" });
}

/* --- Vietnam: Kế hoạch bài dạy (Công văn 5512/2345) --- */
function buildVN(k) {
  const acts = [
    ["Hoạt động 1: Xác định vấn đề / nhiệm vụ học tập / Mở đầu", `Học sinh xác định vấn đề cần giải quyết về ${k.topik}.`, `Câu hỏi khởi động về ${k.topik}; học sinh nêu điều đã biết và điều cần tìm hiểu.`, `Câu trả lời của học sinh về vấn đề ${k.topik} cần giải quyết.`, "Chuyển giao nhiệm vụ → thực hiện nhiệm vụ → báo cáo, thảo luận → kết luận, nhận định/đánh giá"],
    ["Hoạt động 2: Hình thành kiến thức mới / giải quyết vấn đề", `Học sinh làm việc với SGK/thiết bị để nắm kiến thức mới về ${k.topik}.`, `Học sinh xử lí tình huống, câu hỏi, bài tập, thí nghiệm về ${k.topik}.`, `Kết quả làm việc với ${k.topik}: câu trả lời, kết quả thí nghiệm, bản trình bày.`, "Chuyển giao nhiệm vụ → thực hiện nhiệm vụ → báo cáo, thảo luận → kết luận, nhận định/đánh giá"],
    ["Hoạt động 3: Luyện tập", `Học sinh vận dụng kiến thức về ${k.topik} qua hệ thống câu hỏi/bài tập/thực hành.`, `Hệ thống câu hỏi, bài tập, thực hành về ${k.topik}.`, `Bài tập đã hoàn thành về ${k.topik}; đáp án và lời giải.`, "Chuyển giao nhiệm vụ → thực hiện nhiệm vụ → báo cáo, thảo luận → kết luận, nhận định/đánh giá"],
    ["Hoạt động 4: Vận dụng", `Học sinh vận dụng kiến thức về ${k.topik} vào tình huống thực tế (làm ngoài giờ học, nộp báo cáo).`, `Tình huống thực tế liên quan đến ${k.topik}.`, `Báo cáo/sản phẩm vận dụng ${k.topik} vào thực tế.`, "Chuyển giao nhiệm vụ → thực hiện nhiệm vụ → báo cáo, thảo luận → kết luận, nhận định/đánh giá"]
  ];
  const inner =
    cNote(k.code, "Kế hoạch bài dạy", "Vietnam", "Chương trình GDPT 2018; Công văn 5512/BGDĐT-GDTrH (2020, THCS/THPT) & 2345/BGDĐT-GDTH (2021, tiểu học)",
      "Khung CV 5512/2345 do Bộ GD&ĐT ban hành — đây là mẫu chính thức nhất trong 17 nước. Mỗi hoạt động BẮT BUỘC có 4 mục cố định (Mục tiêu / Nội dung / Sản phẩm / Tổ chức thực hiện) và phải tạo ra một sản phẩm được xác định rõ.", noteDraftFor(k.code)) +
    cSec("Kế hoạch bài dạy", `<div class="tbl-wrap"><table class="identitas"><tr><td>Ngày soạn</td><td>${esc(k.tanggal)}</td></tr><tr><td>Ngày dạy</td><td>................................</td></tr><tr><td>Bài / Chủ đề</td><td>${esc(k.topik)}</td></tr><tr><td>Môn học</td><td>${esc(k.subject)}</td></tr><tr><td>Lớp</td><td>Lớp ${esc(k.kelas)}</td></tr><tr><td>Giáo viên</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>Trường</td><td>${esc(k.sekolah || "................................")}</td></tr></table></div>`) +
    cSec("I. Mục tiêu", `<p><strong>1. Kiến thức:</strong> Học sinh hiểu khái niệm ${esc(k.topik)} và giải thích được bằng lời của mình.</p><p><strong>2. Năng lực:</strong> <em>Năng lực chung</em> — tự học, giải quyết vấn đề, tư duy, tự quản lý, hợp tác. <em>Năng lực đặc thù</em> — vận dụng ${esc(k.topik)} để giải quyết nhiệm vụ.</p><p><strong>3. Phẩm chất:</strong> chăm chỉ, trung thực, trách nhiệm; yêu nước, nhân ái.</p>`) +
    cSec("II. Thiết bị dạy học và học liệu", `<p><strong>1. GV (giáo viên):</strong> giáo án, tài liệu, phòng thực hành — ${esc(k.media[0])}.</p><p><strong>2. HS (học sinh):</strong> SGK ${esc(k.subject)}, dụng cụ học tập, phiếu học tập về ${esc(k.topik)}.</p>`) +
    cSec("III. Tiến trình dạy học", acts.map(a => `<p><strong>${esc(a[0])}</strong></p><p><strong>a) Mục tiêu:</strong> ${esc(a[1])}</p><p><strong>b) Nội dung:</strong> ${esc(a[2])}</p><p><strong>c) Sản phẩm:</strong> ${esc(a[3])}</p><p><strong>d) Tổ chức thực hiện:</strong> ${esc(a[4])}</p>`).join("")) +
    cSec("Đánh giá", cP("Đánh giá thường xuyên trong hoạt động (hỏi–đáp, viết, thực hành, thí nghiệm, thuyết trình, sản phẩm học tập); nếu chấm điểm, tiêu chí phải công bố trước; đánh giá nhấn mạnh nhận xét về quá trình và kết quả.")) +
    cSec("Điều chỉnh sau bài dạy", cP("Ghi lại điều chỉnh sau bài dạy về " + k.topik + " (đặc biệt ở tiểu học, theo Công văn 2345).")) +
    cAppendix(k, "Phụ lục: bài tập về chủ đề", `Ví dụ bài tập về «${k.topik}» (bản nháp bằng tiếng Anh — hãy dịch và điều chỉnh).`);
  return cDoc(k, "Kế hoạch bài dạy", `<strong>${esc(k.subject)}: ${esc(k.topik)}</strong><br>Lớp ${esc(k.kelas)} · ${esc(k.tanggal)} · ${k.menit} phút`, inner, { lang: "vi" });
}

/* --- Tiongkok: 教案 / 教学设计 --- */
function buildCN(k) {
  const t = splitMin(k.menit, [1, 3, 2, 2, 1, 1]);
  const process = [
    ["情境导入", `${t[0]}分钟`, "创设与" + k.topik + "相关的情境，激发学生兴趣，提出问题。", "观察情境，思考问题，进入学习状态。", "激发兴趣，明确学习任务。"],
    ["新知探究", `${t[1]}分钟`, "引导学生通过观察、讨论、实验等方式探究" + k.topik + "的新知识。", "自主探究" + k.topik + "，发现规律，提出猜想。", "培养学生的探究能力与合作意识。"],
    ["例题精讲或活动", `${t[2]}分钟`, "精讲典型例题，示范" + k.topik + "的解题思路与方法。", "认真听讲，记录要点，提出疑问。", "掌握" + k.topik + "的核心方法。"],
    ["巩固练习（分层）", `${t[3]}分钟`, "组织分层练习，巡视指导，及时反馈。", "独立完成分层练习，互相检查。", "巩固" + k.topik + "，发现并纠正错误。"],
    ["课堂小结", `${t[4]}分钟`, "引导学生总结本节课所学" + k.topik + "的主要内容。", "回顾总结，梳理知识结构。", "形成完整的知识体系。"],
    ["布置作业", `${t[5]}分钟`, "布置分层作业，说明要求与完成时间。", "记录作业，明确要求。", "延伸课堂学习。"]
  ];
  const inner =
    cNote(k.code, "教案 / 教学设计", "Tiongkok", "义务教育课程标准（2022年版）；普通高中课程标准（2017年版，2020年修订）",
      "本结构是多种模板的通用结构——未发现教育部统一印发的官方教案格式。特点：教学过程表设「设计意图」栏，区分重点与难点，板书设计为必备内容，分层作业须符合「双减」要求。", noteDraftFor(k.code)) +
    cSec("教案", `<div class="tbl-wrap"><table class="identitas"><tr><td>教学课题</td><td>${esc(k.topik)}</td></tr><tr><td>学科</td><td>${esc(k.subject)}</td></tr><tr><td>年级</td><td>${esc(k.kelas)}年级</td></tr><tr><td>课时</td><td>${k.jp}课时（${k.menit}分钟）</td></tr><tr><td>授课教师</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>学校</td><td>${esc(k.sekolah || "................................")}</td></tr><tr><td>日期</td><td>${esc(k.tanggal)}</td></tr></table></div>`) +
    cSec("一、教材分析", cP(`${k.topik}在本单元/本学年的位置：承接已学内容，为后续学习做准备。教材这样安排的意图是让学生逐步理解${k.topik}，并能运用所学解决实际问题。（教师根据所用教材版本补充具体分析。）`)) +
    cSec("二、学情分析", cP(`学生已有的知识基础：对${k.topik}已有初步了解。预计困难：${k.topik}中的抽象概念与术语；应对方法：结合生活实例、分层任务与小组合作。`)) +
    cSec("三、教学目标", `<p>学生能够理解${esc(k.topik)}，并能运用所学知识解决实际问题。</p><p><strong>核心素养：</strong>本课重点培养的核心素养——${esc(k.subject)}学科核心素养（如数学：抽象能力、运算能力、推理能力；语文：文化自信、语言运用、思维能力、审美创造）。教师根据学科标注。</p>`) +
    cSec("四、教学重点与难点", `<p><strong>重点：</strong>${esc(k.topik)}的核心内容，全体学生必须掌握。</p><p><strong>难点：</strong>${esc(k.topik)}中学生通常感到困难的部分及其原因。</p><p><strong>突破方法：</strong>通过情境导入、直观演示、分层练习突破难点。</p>`) +
    cSec("五、教学方法与准备", `<p><strong>教学方法：</strong>情境导入、问题驱动、小组合作、实验探究、讲练结合。</p><p><strong>教学准备：</strong>${esc(k.media.join("；"))}。</p>`) +
    cSec("六、教学过程", cTbl(["环节", "时间", "教师活动", "学生活动", "设计意图"], process.map(r => r.map(cCell)))) +
    cSec("七、板书设计", `<p><strong>标题：</strong>${esc(k.topik)}</p><p><strong>左侧：</strong>主要知识结构与核心概念。</p><p><strong>右侧：</strong>例题与学生优秀成果展示。板书力求简洁，便于学生抄写。</p>`) +
    cSec("八、作业设计", `<p><strong>基础题（全体）：</strong>巩固${esc(k.topik)}的基础知识（约15分钟）。</p><p><strong>提高题（多数）：</strong>运用${esc(k.topik)}解决稍复杂的问题（约15分钟）。</p><p><strong>拓展题（选做）：</strong>开放性、实践性任务（约15分钟）。</p><p>作业总量符合双减（双减）要求：小学1–2年级无书面作业，3–6年级约60分钟/天，初中约90分钟/天（跨学科合计——以学校规定为准）。</p>`) +
    cSec("九、教学反思", cP("课后填写：学生是否达成了各项目标、如何知道的；时间如何分配；下节课要改变什么。")) +
    cAppendix(k, "附录：练习题例", `关于「${k.topik}」的练习题例（英文草稿 — 请翻译并调整）。`);
  return cDoc(k, "教案 / 教学设计", `<strong>${esc(k.subject)}：${esc(k.topik)}</strong><br>${esc(k.kelas)}年级 · ${esc(k.tanggal)} · ${k.menit}分钟`, inner, { lang: "zh" });
}

/* --- Thailand: แผนการจัดการเรียนรู้ --- */
function buildTH(k) {
  const t = splitMin(k.menit, [1, 3, 2, 1]);
  const inner =
    cNote(k.code, "แผนการจัดการเรียนรู้", "Thailand", "Basic Education Core Curriculum B.E. 2551 (2008); OBEC (สพฐ.)",
      "ไม่มีแบบฟอร์มบังคับระดับชาติเพียงแบบเดียว — แหล่งข้อมูลไทยระบุว่าโครงสร้างนี้เป็นกรอบสำหรับตรวจสอบคุณภาพ ไม่ใช่แบบฟอร์มเดียวที่ผูกมัดทุกโรงเรียน OBEC ส่งเสริมการเรียนรู้ฐานสมรรถนะ / Active Learning (5E / GPAAS) การปรับหลักสูตรฐานสมรรถนะหลังปี 2025 ยังไม่ได้รับการยืนยัน", noteDraftFor(k.code)) +
    cSec("แผนการจัดการเรียนรู้", `<div class="tbl-wrap"><table class="identitas"><tr><td>บริบท</td><td>วิชา ${esc(k.subject)} · ชั้น ${esc(k.kelas)} · เวลา ${k.menit} นาที · วันที่ ${esc(k.tanggal)}</td></tr><tr><td>ครูผู้สอน</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>โรงเรียน</td><td>${esc(k.sekolah || "................................")}</td></tr><tr><td>เรื่อง</td><td>${esc(k.topik)}</td></tr></table></div>`) +
    cSec("มาตรฐาน / ตัวชี้วัด / ผลการเรียนรู้", cP(`มาตรฐานและตัวชี้วัดที่เลือกสำหรับเรื่อง ${k.topik} — เฉพาะที่จัดการและประเมินได้ภายในเวลาที่มี (ตามหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พ.ศ. 2551)。`)) +
    cSec("สาระสำคัญ", cP(`ความคิดรวบยอดที่นักเรียนต้องเข้าใจเกี่ยวกับ ${k.topik} — ไม่ใช่เพียงรายการหัวข้อ แต่คือความสัมพันธ์และความคิดใหญ่ของเรื่องนี้。`)) +
    cSec("จุดประสงค์การเรียนรู้", `<ol><li>นักเรียนสามารถอธิบาย ${esc(k.topik)} ด้วยคำพูดของตนเองได้</li><li>นักเรียนสามารถนำ ${esc(k.topik)} ไปใช้แก้ปัญหาหรือทำงานที่ได้รับมอบหมายได้</li><li>นักเรียนสามารถสื่อสารสิ่งที่เรียนรู้เกี่ยวกับ ${esc(k.topik)} ได้อย่างมั่นใจ</li></ol><p>เขียนด้วยคำกริยาที่สังเกตได้ (หลีกเลี่ยง “รู้/เข้าใจ” โดยไม่มีพฤติกรรมที่ปรากฏ) — พฤติกรรม + เงื่อนไข + เกณฑ์ (แบบ Mager)。</p>`) +
    cSec("สาระ / เนื้อหาการเรียนรู้", cP(`เนื้อหา ความรู้ และทักษะที่จำเป็นสำหรับ ${k.topik}。`)) +
    cSec("กิจกรรมการเรียนรู้ / กระบวนการจัดการเรียนรู้", cTbl(["ขั้น", "เวลา", "กิจกรรมการเรียนรู้"], [
      ["ขั้นนำเข้าสู่บทเรียน", `${t[0]} นาที`, "เตรียมความพร้อม ทบทวนบทเรียนที่แล้ว แจ้งผลการเรียนรู้ที่คาดหวังเกี่ยวกับ " + k.topik + "。"].map(cCell),
      ["ขั้นสอน", `${t[1]} นาที`, "การสอนโดยเน้นผู้เรียนเป็นสำคัญ: " + k.steps[0] + " / " + k.steps[1]].map(cCell),
      ["ขั้นฝึก", `${t[2]} นาที`, "ฝึกปฏิบัติ: " + k.steps[2] + " (ใบงาน นำเสนอกลุ่ม)"].map(cCell),
      ["ขั้นสรุป", `${t[3]} นาที`, "สรุปร่วมกันระหว่างครูกับนักเรียน ถาม-ตอบเกี่ยวกับ " + k.topik + "。 " + k.close].map(cCell)
    ]) +
    `<p>รูปแบบทางเลือกที่ OBEC ส่งเสริม: <strong>5E</strong> — Engagement (กระตุ้นความสนใจ) → Exploration (สำรวจและค้นหา) → Explanation (อธิบายและลงข้อสรุป) → Elaboration (ขยายความรู้) → Evaluation (ตรวจสอบผล)；หรือ <strong>GPAAS Active Learning</strong> — Gathering → Processing → Applying 1 → Applying 2 → Self-Regulating。</p>`) +
    cSec("สื่อการเรียนการสอน / แหล่งการเรียนรู้", cUl(["กระดาน / โปรเจกเตอร์", "ใบงานเกี่ยวกับ " + k.topik, "ตัวอย่างข้อความ/รูปภาพ/วิดีโอเกี่ยวกับ " + k.topik, "หนังสือเรียน " + k.subject + " ชั้น " + k.kelas])) +
    cSec("การวัดและประเมินผลการเรียนรู้", cP(`วิธีการ เครื่องมือ และเกณฑ์การประเมินสำหรับ ${k.topik} — หลักฐานที่แสดงว่าบรรลุจุดประสงค์ (แบบทดสอบ การสังเกต ผลงาน)。`)) +
    cSec("การช่วยเหลือ / ความแตกต่าง", cP(`การสนับสนุนนักเรียนที่ต้องการความช่วยเหลือเกี่ยวกับ ${k.topik} โดยไม่ลดจุดประสงค์ลงหากไม่จำเป็น。`)) +
    cSec("บันทึกหลังสอน", cP("บันทึกหลังการสอนตามหลักฐาน: เกิดอะไรขึ้น และจะปรับเปลี่ยนอะไร — ไม่ใช่เพียง “เป็นไปด้วยดี”。")) +
    cAppendix(k, "ภาคผนวก: ตัวอย่างกิจกรรม", `ตัวอย่างกิจกรรมเกี่ยวกับ «${k.topik}» (ร่างภาษาอังกฤษ — กรุณาแปลและปรับให้เหมาะสม)。`);
  return cDoc(k, "แผนการจัดการเรียนรู้", `<strong>${esc(k.subject)}: ${esc(k.topik)}</strong><br>ชั้น ${esc(k.kelas)} · ${esc(k.tanggal)} · ${k.menit} นาที`, inner, { lang: "th" });
}

/* --- Kamboja: Lesson Plan / ផែនការមេរៀន (contoh SEAMEO) --- */
function buildKH(k) {
  const t = splitMin(k.menit, [1, 4, 2, 1]);
  const inner =
    cNote(k.code, "Lesson Plan / ផែនការមេរៀន", "Kamboja", "Curriculum Framework of General Education and Technical Education (MoEYS, 2016)",
      "NOTE: no official MoEYS form was found in open sources. The structure below follows the SEAMEO example (Grade 4, Khmer, 60 minutes) — it is NOT an official MoEYS form. A distinctive feature of that example is the \"Human values addressed\" column.", noteDraftFor(k.code)) +
    cSec("Lesson Plan", `<div class="tbl-wrap"><table class="identitas"><tr><td>Subject Matter area</td><td>${esc(k.subject)}</td></tr><tr><td>Grade</td><td>Grade ${esc(k.kelas)}</td></tr><tr><td>Topic</td><td>${esc(k.topik)}</td></tr><tr><td>Time duration</td><td>${k.menit} minutes</td></tr><tr><td>Date</td><td>${esc(k.tanggal)}</td></tr><tr><td>Teacher</td><td>${esc(k.guru || "................................")}</td></tr></table></div>`) +
    cSec("Specific concepts covered", cP(`The specific concepts about ${k.topik} that this lesson covers.`)) +
    cSec("Human values addressed", cP(`The human values this lesson addresses through ${k.topik} (e.g. responsibility, care for others, wise use of resources).`)) +
    cSec("Lesson objectives", `<p>At the end of the lesson, learners will be able to:</p>${cOl(k.obj)}`) +
    cSec("Materials needed", cUl(k.media)) +
    cSec("Teaching-Learning Steps", cTbl(["Step", "Time", "Activity"], [
      ["Introductory / Motivational activities", `${t[0]} min`, "Check attendance, divide into small groups, present the importance of " + k.topik + ", tell a story to motivate. " + k.open].map(cCell),
      ["Lesson proper, Step 1: Understanding " + k.topik, `${t[1]} min`, "Observe and discuss " + k.topik + "; group presentation. " + k.steps[0] + " / " + k.steps[1]].map(cCell),
      ["Lesson proper, Step 2: Applying " + k.topik, `${t[2]} min`, "Group work and discussion on " + k.topik + ". " + k.steps[2]].map(cCell),
      ["Closure", `${t[3]} min`, "Summarize the importance of " + k.topik + " and how to use it. " + k.close].map(cCell)
    ])) +
    cSec("Assessment / Evaluation", `<p>Observation of student activities; results of group discussion on ${esc(k.topik)}.</p>`);
  return cDoc(k, "Lesson Plan / ផែនការមេរៀន", cHeadSub(k, `Grade ${k.kelas}`, k.semester === "2" ? "Semester 2" : "Semester 1", `${k.menit} minutes`), inner, { lang: "en" });
}

/* --- Arab Saudi: تحضير الدرس (bentuk kertas tradisional + catatan Madrasati) --- */
function buildSA(k) {
  const t = splitMin(k.menit, [1, 4, 2, 2, 1]);
  const inner =
    cNote(k.code, "تحضير الدرس", "Arab Saudi", "المنهج الوطني (وزارة التعليم); منصة مدرستي (Madrasati)",
      "لم يتم العثور على نموذج ورقي رسمي واحد صادر عن الوزارة في المصادر المفتوحة — النموذج الورقي أدناه هو الصيغة المتقاربة في مصادر سعودية متعددة. قائمة حقول منصة مدرستي مأخوذة من دليل استخدام ثانوي، وليست من المنصة نفسها (تتطلب تسجيل الدخول).", noteDraftFor(k.code)) +
    cSec("البيانات العامة", `<div class="tbl-wrap"><table class="identitas"><tr><td>المادة الدراسية</td><td>${esc(k.subject)}</td></tr><tr><td>الصف / المرحلة</td><td>الصف ${esc(k.kelas)}</td></tr><tr><td>عنوان الدرس</td><td>${esc(k.topik)}</td></tr><tr><td>المدة</td><td>${k.menit} دقيقة</td></tr><tr><td>التاريخ</td><td>${esc(k.tanggal)}</td></tr><tr><td>المعلم</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>المدرسة</td><td>${esc(k.sekolah || "................................")}</td></tr></table></div>`) +
    cSec("الأهداف التعليمية", `<p><strong>معرفية:</strong> أن يشرح الطالب ${esc(k.topik)} بكلماته الخاصة.</p><p><strong>مهارية:</strong> أن يطبق الطالب ${esc(k.topik)} لحل مشكلة أو إنجاز مهمة.</p><p><strong>وجدانية:</strong> أن يقدّر الطالب أهمية ${esc(k.topik)} وأن يشارك بمسؤولية في التعلم.</p>`) +
    cSec("المحتوى التعليمي", cP(`المفاهيم الأساسية والمهارات والقيم المتعلقة بـ ${k.topik}.`)) +
    cSec("إجراءات التدريس", cTbl(["المرحلة", "الوقت", "الإجراءات"], [
      ["التمهيد", `${t[0]} دقائق`, "تهيئة الطلاب للدرس، ربط " + k.topik + " بخبراتهم السابقة. " + k.open].map(cCell),
      ["العرض والشرح", `${t[1]} دقائق`, "عرض وشرح " + k.topik + ": " + k.steps[0]].map(cCell),
      ["التطبيق الموجه", `${t[2]} دقائق`, "تطبيق موجّه: " + k.steps[1] + " — المعلم يرشد ويصحح."].map(cCell),
      ["التطبيق المستقل", `${t[3]} دقائق`, "تطبيق مستقل: " + k.steps[2] + " — الطلاب يعملون بأنفسهم."].map(cCell),
      ["الختام والتقويم", `${t[4]} دقائق`, "ختام الدرس وتقويمه. " + k.close].map(cCell)
    ])) +
    cSec("الوسائل التعليمية", cUl(["السبورة / جهاز العرض", "أوراق عمل حول " + k.topik, "نصوص / صور / فيديو حول " + k.topik, "كتاب " + k.subject + " — الصف " + k.kelas])) +
    cSec("التقويم", `<p><strong>قبلي:</strong> أسئلة سريعة في بداية الدرس لقياس ما يعرفه الطلاب عن ${esc(k.topik)}.</p><p><strong>تكويني:</strong> ملاحظة المشاركة وأوراق العمل أثناء الدرس.</p><p><strong>ختامي:</strong> أسئلة شفهية ومراجعة الواجب المنزلي في نهاية الدرس.</p>`) +
    cSec("الواجب المنزلي", cP(`واجب منزلي حول ${k.topik} — يحدده المعلم.`)) +
    cSec("إعداد الدروس في منصة مدرستي (Madrasati)", `<p>في المنصة: الجدول الدراسي ← الجدول الأسبوعي ← إعداد الدروس. الحقول: <strong>معلومات الحصة، المسار التعليمي للحصة، نوع الحصة، نمط التعليم</strong>؛ ثم <strong>التهيئة، مفردات الدرس، الأهداف، المحتوى الرقمي، استراتيجيات الدرس، الوسائل التعليمية، مهارات التفكير، إغلاق الدرس، إثراء، واجب</strong>.</p><p><em>قائمة الحقول من دليل استخدام ثانوي — لم يتم الوصول إلى المنصة نفسها.</em></p>`) +
    cAppendix(k, "ملحق: أمثلة أنشطة", `أمثلة أنشطة حول «${k.topik}» (مسودة باللغة الإنجليزية — يرجى ترجمتها وتكييفها).`);
  return cDoc(k, "تحضير الدرس", `<strong>${esc(k.subject)}: ${esc(k.topik)}</strong><br>الصف ${esc(k.kelas)} · ${esc(k.tanggal)} · ${k.menit} دقيقة`, inner, { rtl: true });
}

/* --- Palestina: دليل المعلم — نموذج درس مقترح --- */
function buildPS(k) {
  const inner =
    cNote(k.code, "دليل المعلم — نموذج درس مقترح", "Palestina", "المنهاج الوطني الفلسطيني (MoEHE — وزارة التربية والتعليم العالي، مركز المناهج الفلسطينية)",
      "تنبيه: فلسطين لا تخطط عبر نموذج لكل درس، بل عبر دليل المعلم لكل مبحث، ويتضمن نماذج دروس جاهزة لكل وحدة. الهيكل أدناه مأخوذ من دليل المعلم لمبحث الفيزياء للصف العاشر، الطبعة التجريبية 2018 (اعتُمدت 2018/2019). حالة سريان الدليل بعد عام 2023 (حرب غزة) غير موثقة — لا تدَّعِ أن الدليل ما زال ساريًا حاليًا.", noteDraftFor(k.code)) +
    cSec("دليل المعلم", `<div class="tbl-wrap"><table class="identitas"><tr><td>المبحث</td><td>${esc(k.subject)}</td></tr><tr><td>الصف</td><td>الصف ${esc(k.kelas)}</td></tr><tr><td>الوحدة / الدرس</td><td>${esc(k.topik)}</td></tr><tr><td>المعلم</td><td>${esc(k.guru || "................................")}</td></tr><tr><td>المدرسة</td><td>${esc(k.sekolah || "................................")}</td></tr><tr><td>التاريخ</td><td>${esc(k.tanggal)}</td></tr><tr><td>المدة</td><td>${k.menit} دقيقة</td></tr></table></div>`) +
    cSec("الخطة الدراسية للوحدة التعليمية", cP(`توزيع أولي لدروس الوحدة المتعلقة بـ ${k.topik}، مع المواد الداعمة المقترحة.`)) +
    cSec("تحليل محتوى الوحدة التعليمية", `<p>أهداف الوحدة على <strong>ثلاثة مستويات</strong>:</p><p><strong>فهم واستيعاب:</strong> أن يفهم الطالب ${esc(k.topik)} ويستوعب مفاهيمه.</p><p><strong>تطبيق:</strong> أن يطبق الطالب ${esc(k.topik)} في مواقف جديدة.</p><p><strong>استدلال:</strong> أن يستدل الطالب ويستنتج من ${esc(k.topik)}.</p><p>تحقيق هذه الأهداف يعني تحقيق الهدف العام للمنهاج؛ ويساعد المعلم في بناء الاختبارات.</p>`) +
    cSec("الأخطاء الشائعة وصعوبات التعلم", cP(`الأخطاء الشائعة والمفاهيم الخاطئة حول ${k.topik} وصعوبات التعلم المتوقعة، مع طرق مقترحة للتعامل معها — يمكن للمعلم تبنيها أو تطويرها أو استبدالها.`)) +
    cSec("نموذج درس مقترح", `<p><strong>1) مرحلة الاستعداد:</strong></p><ul><li><strong>أهداف الدرس المقترح:</strong> أن يشرح الطالب ${esc(k.topik)} وأن يطبقه.</li><li><strong>الخبرات السابقة:</strong> ما يجب أن يمتلكه الطلاب قبل الدرس — على المعلم التحقق من إتقانها قبل الشرح.</li><li><strong>المهارات:</strong> المهارات اللازمة لفهم ${esc(k.topik)}.</li><li><strong>المفاهيم الخاطئة:</strong> المفاهيم الخاطئة الشائعة حول ${esc(k.topik)}.</li></ul><p><strong>2) مرحلة التنفيذ:</strong></p><ul><li><strong>التهيئة لجو الفصل الدراسي:</strong> ${esc(k.open)}</li><li><strong>عرض مادة الدرس:</strong> ${esc(k.steps[0])} / ${esc(k.steps[1])}</li><li><strong>الخاتمة وقفل الموقف التعليمي:</strong> ${esc(k.close)}</li></ul><p>داخل التنفيذ: المصطلحات العلمية الأساسية، واستراتيجيات التدريس، وتنمية <strong>مهارات التفكير العليا</strong> والتحفيز.</p><p><strong>3) مشروع:</strong> مشروع مقترح في نهاية كل درس — لعبة أو تصميم جهاز حول ${esc(k.topik)} — لتوفير جهد المعلم في التفكير بمشروع للطلاب.</p>`) +
    cSec("آليات مقترحة لتقويم الدرس", cP("الملاحظة، الأسئلة الشفهية، الاختبار القصير، المشروع، أوراق العمل — يختار المعلم منها ويطوّرها.")) +
    cSec("مصفوفة أهداف الوحدة", cP("مصفوفة أهداف الوحدة وجدول مواصفات ونموذج اختبار — في دليل المعلم لكل وحدة.")) +
    cAppendix(k, "ملحق: أمثلة أنشطة", `أمثلة أنشطة حول «${k.topik}» (مسودة باللغة الإنجليزية — يرجى ترجمتها وتكييفها).`);
  return cDoc(k, "دليل المعلم — نموذج درس مقترح", `<strong>${esc(k.subject)}: ${esc(k.topik)}</strong><br>الصف ${esc(k.kelas)} · ${esc(k.tanggal)} · ${k.menit} دقيقة`, inner, { rtl: true });
}

/* --- Korea Utara: TIDAK TERVERIFIKASI — jangan dibuatkan format --- */
function buildKP(k) {
  const universal = [
    ["머리말", `교과 ${k.subject}, ${k.kelas}학년, ${k.tanggal}, ${k.menit}분, 교사 ${k.guru || "(교사 이름)"}, 단원: ${k.topik}, 단원 내 위치.`],
    ["교육과정 연계", "성취기준(코드와 내용, 아는 경우) — 모르면 비워 둘 것. 지어낸 코드를 채우지 말 것."],
    ["학습 목표", `수업이 끝나면 학생은 다음을 할 수 있다: ${k.obj.join(" ")}`],
    ["선수 학습 및 학생 특성", `${k.topik}을(를) 배우기 전에 학생이 이미 갖추어야 할 내용.`],
    ["자료 및 매체", k.media.join("； ")],
    ["수업 흐름(시간 배당 표)", `도입 → 전개 → 연습 → 정리·성찰. ${k.open} ${k.steps.join(" ")} ${k.close}`],
    ["평가", "수업 중 형성 평가 + 마무리 확인(exit ticket) + 성공 기준."],
    ["수준별 지도", `${k.topik}에 대한 지원 / 기본 / 심화 활동.`],
    ["수업 후 성찰 및 숙제", `${k.topik}에 대해 잘된 점, 바꿀 점, 후속 과제를 적는다.`]
  ];
  const inner =
    `<div class="country-note" contenteditable="true"><strong>북한(조선민주주의인민공화국)의 수업 지도안 양식은 공개 자료에서 검증할 수 없습니다.</strong><br>영어와 한국어로 검색해도 DPRK의 공식 수업 지도안 양식, 교육성 문서, 공개된 <em>교수안 / 수업지도안</em>을 찾을 수 없었습니다. 검색 결과는 오히려 북한에 대한 미국의 수업 지도안을 보여줄 뿐이며, 이는 DPRK 문서가 아니므로 북한 양식으로 사용할 수 없습니다.<br><strong>따라서 RPP AI는 북한 양식을 만들어 내지 않습니다.</strong> 아래에는 검증된 제도 맥락과 역량 기반 일반 템플릿(UNESCO IBE)만 싣습니다. 이 템플릿은 <strong>북한 양식이 아닙니다</strong>.</div>` +
    cSec("북한 교육 제도 맥락(검증됨)", `<ul><li>의무교육 <strong>12년</strong>, 무상, 철저히 중앙집권적이며, 교육과정은 위에서 정하고 지역·개인의 변형 여지가 없습니다.</li><li>명시된 목표: 세대를 “굳건한 혁명가”이자 “새로운 주체형 인간”으로 키우는 것 — <strong>조선민주주의인민공화국 헌법 제43조</strong>.</li><li><strong>주체</strong>사상(자주)과 <strong>수령</strong>론이 모든 교과를 관통합니다. 김 일가 어린 시절과 혁명 활동에 관한 별도 교과가 있습니다.</li><li>탈북 교사 4명과의 인터뷰에 기초한 Springer(2025) 질적 연구: 초등교육은 김 일가를 찬양하는 이념 주입이 특징이며, 교사는 <strong>엄격한 이념 통제 아래에서 교육적 자율성이 제한</strong>됩니다.</li></ul><p class="muted">출처: Springer, Child &amp; Youth Care Forum (2025); PSCORE, “Forced to Hate”; Borgen Project.</p>`) +
    cSec("역량 기반 일반 템플릿(UNESCO IBE) — 북한 양식이 아닙니다", `<p>이 중립 템플릿은 아직 연구되지 않은 국가를 위한 UNESCO IBE의 일반적 양식을 따릅니다. 북한의 국가 양식으로 제시해서는 안 됩니다.</p>` + cTbl(["항목", "내용"], universal.map(r => r.map(cCell))));
  return cDoc(k, "북한 — 양식 검증 불가", `<strong>${esc(k.subject)}：${esc(k.topik)}</strong><br>${esc(k.kelas)}학년 · ${esc(k.tanggal)} · ${k.menit}분`, inner, { lang: "ko" });
}

/* ---------- pemetaan negara → pembangun ---------- */
const COUNTRY_BUILDERS = {
  us: buildUS, ru: buildRU, de: buildDE, fr: buildFR, my: buildMY, th: buildTH, jp: buildJP,
  au: buildAU, vn: buildVN, kh: buildKH, cn: buildCN, ua: buildUA, pl: buildPL, kr: buildKR,
  kp: buildKP, sa: buildSA, ps: buildPS
};

/* bangun dokumen negara; mengembalikan null bila kode tidak dikenal (pemanggil memakai Indonesia) */
function buildCountryDoc(input) {
  const code = input.country || "id";
  const build = COUNTRY_BUILDERS[code];
  if (!build) return null;
  const k = countryKit(input);
  let html = build(k);
  /* seksi model negara itu (nama lokal + fase) — kecuali Korea Utara */
  if (code !== "kp") html = html.replace('<p class="doc-foot">', cModelSec(k) + '<p class="doc-foot">');
  return {
    meta: {
      subject: k.subject, kelas: k.kelas, fase: PHASE_OF(Number(k.kelas)), topik: k.topik,
      jp: k.jp, menit: k.menit, pertemuan: k.pertemuan, menitPerPertemuan: k.mpp,
      model: input.model || "pbl", semester: k.semester, guru: input.guru || "",
      sekolah: input.sekolah || "", mode: input.mode || "id", tanggal: k.tanggal, country: code
    },
    countryDoc: html
  };
}

/* ---------- rendering ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- logo sekolah: upload, downscale, simpan di localStorage (tanpa server) ---------- */
const LOGO_KEY = "rpp_school_logo";
const LOGO_MAX_PX = 512;            /* sisi terpanjang hasil downscale */
const LOGO_MAX_BYTES = 200 * 1024;   /* target ukuran simpan */
let schoolLogo = "";

/* label 18 bahasa; yang belum yakin memakai fallback Inggris (seperti pola v4) */
const LOGO_LBL = {
  id: { schoolLogo: "Logo sekolah", removeLogo: "Hapus logo" },
  en: { schoolLogo: "School logo", removeLogo: "Remove logo" },
  us: { schoolLogo: "School logo", removeLogo: "Remove logo" },
  au: { schoolLogo: "School logo", removeLogo: "Remove logo" },
  ru: { schoolLogo: "Логотип школы", removeLogo: "Удалить логотип" },
  de: { schoolLogo: "Schullogo", removeLogo: "Logo entfernen" },
  fr: { schoolLogo: "Logo de l'école", removeLogo: "Supprimer le logo" },
  my: { schoolLogo: "Logo sekolah", removeLogo: "Buang logo" },
  th: { schoolLogo: "โลโก้โรงเรียน", removeLogo: "ลบโลโก้" },
  jp: { schoolLogo: "学校のロゴ", removeLogo: "ロゴを削除" },
  vn: { schoolLogo: "Logo trường", removeLogo: "Xóa logo" },
  cn: { schoolLogo: "学校标志", removeLogo: "删除标志" },
  ua: { schoolLogo: "Логотип школи", removeLogo: "Видалити логотип" },
  pl: { schoolLogo: "Logo szkoły", removeLogo: "Usuń logo" },
  kr: { schoolLogo: "학교 로고", removeLogo: "로고 삭제" },
  kp: { schoolLogo: "School logo", removeLogo: "Remove logo" }, /* FALLBACK EN */
  sa: { schoolLogo: "شعار المدرسة", removeLogo: "حذف الشعار" },
  ps: { schoolLogo: "شعار المدرسة", removeLogo: "حذف الشعار" },
  kh: { schoolLogo: "School logo", removeLogo: "Remove logo" }  /* FALLBACK EN */
};
const logoLbl = code => LOGO_LBL[code === "id" ? mode : code] || LOGO_LBL.en;

function readLogoFile(file) {
  return new Promise(res => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result);
    fr.onerror = () => res("");
    fr.readAsDataURL(file);
  });
}
/* perkecil ke maksimal 512px sisi terpanjang, jaga rasio; PNG dulu (transparansi), lalu JPEG */
function downscaleLogo(dataUrl) {
  return new Promise(res => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, LOGO_MAX_PX / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const cv = document.createElement("canvas");
      cv.width = w; cv.height = h;
      const cx = cv.getContext("2d");
      if (!cx) { res(""); return; }
      cx.drawImage(img, 0, 0, w, h);
      let out = cv.toDataURL("image/png");
      /* base64 ~4/3 dari ukuran berkas; kalau terlalu besar, JPEG 0.85 */
      if (out.length > LOGO_MAX_BYTES * 1.37) out = cv.toDataURL("image/jpeg", 0.85);
      res(out);
    };
    img.onerror = () => res("");
    img.src = dataUrl;
  });
}
function applyLogoToUI() {
  const prev = $("logoPreview"), clr = $("logoClearBtn");
  if (prev) { prev.src = schoolLogo || ""; prev.hidden = !schoolLogo; }
  if (clr) clr.hidden = !schoolLogo;
}
function loadLogo() {
  try { schoolLogo = localStorage.getItem(LOGO_KEY) || ""; } catch (e) { schoolLogo = ""; }
  applyLogoToUI();
}
async function handleLogoFile(e) {
  const f = e.target && e.target.files && e.target.files[0];
  if (!f) return;
  if (!/^image\/(png|jpeg|webp)$/.test(f.type)) return;
  const raw = await readLogoFile(f);
  const out = raw ? await downscaleLogo(raw) : "";
  if (!out) return;
  schoolLogo = out;
  try { localStorage.setItem(LOGO_KEY, out); } catch (err) { /* mode privat: penyimpanan bisa gagal */ }
  applyLogoToUI();
  insertLogoIntoDoc();
}
function clearLogo() {
  schoolLogo = "";
  try { localStorage.removeItem(LOGO_KEY); } catch (e) {}
  const inp = $("logoInput"); if (inp) inp.value = "";
  applyLogoToUI();
  insertLogoIntoDoc();
}
/* masukkan logo ke kop dokumen tanpa menyusun ulang isi dokumen */
function insertLogoIntoDoc() {
  const doc = $("doc");
  if (!doc) return;
  const head = doc.querySelector(".doc-head");
  if (!head) return;
  let img = head.querySelector(".doc-logo");
  if (!schoolLogo) { if (img) img.remove(); return; }
  if (!img) {
    img = document.createElement("img");
    img.className = "doc-logo";
    img.alt = "";
    head.insertBefore(img, head.firstChild);
  }
  img.src = schoolLogo;
}

function renderRPP(rpp, scroll = true) {
  /* dokumen negara: HTML sudah lengkap dari pembangun negaranya */
  if (rpp.countryDoc) {
    $("output").innerHTML = rpp.countryDoc;
    $("toolbar").hidden = false;
    insertLogoIntoDoc();
    lastRenderedText = $("doc") ? $("doc").innerText : "";
    updatePrintHeader();
    scheduleDraftSave();
    if (scroll) $("output").scrollIntoView({ behavior: "smooth" });
    return;
  }
  const m = rpp.meta;
  const en = m.mode === "en";
  const d = DOC[m.mode || "id"];
  const min = en ? "min" : "menit";
  const rows = rpp.identitas.map(([k, v]) => `<tr><td>${esc(en ? (ID_LABEL_EN[k] || k) : k)}</td><td>${esc(v)}</td></tr>`).join("");
  const rubrikRows = rpp.rubrik.map(r =>
    `<tr><td><strong>${esc(r[0])}</strong></td>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
  const soalHtml = rpp.soal.map((s, i) => {
    const hots = s.hots ? ` (HOTS - ${esc(s.hots)})` : "";
    const head = `<p><strong>${i + 1}. ${esc(s.q)}${hots}</strong></p>`;
    if (s.type === "mc") return `
    <div class="soal">${head}
    <ol type="a">${s.opts.map((o, j) => `<li${j === s.key ? ' class="key"' : ""}>${esc(o)}</li>`).join("")}</ol>
    <p class="kunci">${d.kunci} ${"abcd"[s.key]}. ${esc(s.opts[s.key])}</p></div>`;
    const label = s.type === "essay" ? d.kunciEssay : d.kunci;
    return `<div class="soal">${head}<p class="kunci">${label} ${esc(s.key)}</p></div>`;
  }).join("");
  const kktpRows = (rpp.kktp || []).map(r => `<tr>${r.map((c, j) => j === 0 ? `<td><strong>${esc(c)}</strong></td>` : `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
  const progsemRows = (rpp.progsem || []).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
  /* jurnal kosong: 4 baris untuk diisi guru saat mengajar */
  const jurnalRows = [1, 2, 3, 4].map(() => `<tr><td>............</td><td>............</td><td>............</td><td>............</td><td>............</td></tr>`).join("");
  const headSub = en
    ? `Grade ${esc(m.kelas)} / ${esc(PHASE_NAME_EN[m.fase])} · ${esc(semLabel(m.semester, "en"))} · ${esc(m.jp)} ${Number(m.jp) === 1 ? "period" : "periods"}`
    : `Kelas ${esc(m.kelas)} / ${esc(PHASE_NAME[m.fase])} · Semester ${esc(semLabel(m.semester, "id"))} · ${esc(m.jp)} JP`;
  const signName = esc(m.guru || "................................");
  const signBlock = `
    <div class="sign-date" contenteditable="true">${d.signPlace}${esc(m.tanggal)}</div>
    <div class="sign">
      <div contenteditable="true"><p>${d.signLeft}</p><br><br><br><p class="sign-name">( ................................ )</p><p>${d.signNip} ................................</p></div>
      <div contenteditable="true"><p>${d.signRight}</p><br><br><br><p class="sign-name">( ${signName} )</p><p>${d.signNip} ................................</p></div>
    </div>`;
  $("output").innerHTML = `
  <div class="doc" id="doc">
    <div class="doc-head" contenteditable="true">
      <h2>${d.title}</h2>
      <p><strong>${esc(m.subject)}: ${esc(m.topik)}</strong><br>${headSub}</p>
    </div>
    <section contenteditable="true"><h3>${d.a}</h3><div class="tbl-wrap"><table class="identitas">${rows}</table></div></section>
    <section contenteditable="true"><h3>${d.b}</h3><p>${esc(rpp.cp)}</p></section>
    <section contenteditable="true"><h3>${d.c}</h3><ol>${rpp.tp.map(t => `<li>${esc(t)}</li>`).join("")}</ol></section>
    <section contenteditable="true"><h3>${d.d}</h3><ol>${rpp.atp.map(t => `<li>${esc(t)}</li>`).join("")}</ol></section>
    <section contenteditable="true"><h3>${d.e}</h3><ul>${rpp.ppp.map(p => `<li>${esc(p)}</li>`).join("")}</ul></section>
    <section contenteditable="true"><h3>${d.f}</h3><p>${esc(rpp.model)}</p>
    <p><strong>${d.media}</strong></p><ul>${rpp.media.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>
    <section contenteditable="true"><h3>${d.g} (${esc(m.menit)} ${min})</h3>
      <p><strong>1. ${d.steps[0]} (±10 ${min})</strong></p><p>${esc(rpp.pendahuluan)}</p>
      <p><strong>2. ${d.steps[1]} (±${esc(m.menit - 20)} ${min})</strong></p><ol>${rpp.inti.map(a => `<li>${esc(a)}</li>`).join("")}</ol>
      <p><strong>3. ${d.steps[2]} (±10 ${min})</strong></p><p>${esc(rpp.penutup)}</p></section>
    <section contenteditable="true"><h3>${d.h}</h3><p>${esc(rpp.asesmen)}</p>
      <p><strong>${d.diag}</strong></p><ol>${rpp.diagnostik.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
      <p><strong>${d.rubrik}</strong></p>
      <div class="tbl-wrap"><table class="rubrik"><tr>${d.rubrikHead.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${rubrikRows}</table></div></section>
    <section contenteditable="true"><h3>${d.i}</h3><p>${esc(d.kktpIntro.replaceAll("{topik}", m.topik))}</p>
      <div class="tbl-wrap"><table><tr>${d.kktpHead.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${kktpRows}</table></div></section>
    <section contenteditable="true"><h3>${d.j}</h3>
      <div class="tbl-wrap"><table><tr>${d.progsemHead.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${progsemRows}</table></div></section>
    <section contenteditable="true"><h3>${d.k}</h3>
      <div class="tbl-wrap"><table><tr>${d.jurnalHead.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${jurnalRows}</table></div></section>
    <section contenteditable="true"><h3>${d.l}</h3><ol>${rpp.lkpd.map(l => `<li>${esc(l.t)}</li>`).join("")}</ol></section>
    <section contenteditable="true"><h3>${d.m}</h3><ol>${rpp.lkpd.map(l => `<li>${esc(l.t)}<br><strong>${d.kunci}</strong> ${esc(l.a)}</li>`).join("")}</ol></section>
    <section contenteditable="true"><h3>${d.n}</h3>${soalHtml}</section>
    <section contenteditable="true"><h3>${d.o}</h3>
      <p><strong>${d.refGuru}</strong> ${d.refGuruText}</p>
      <p><strong>${d.refSiswa}</strong> ${d.refSiswaText.replaceAll("{topik}", esc(m.topik))}</p></section>
    ${signBlock}
    <p class="doc-foot">${d.foot}</p>
  </div>`;
  $("toolbar").hidden = false;
  /* logo sekolah di kop (semua negara), isi dokumen tidak disentuh */
  insertLogoIntoDoc();
  /* catat teks hasil render, supaya editan guru bisa dideteksi sebelum ditimpa */
  lastRenderedText = $("doc") ? $("doc").innerText : "";
  updatePrintHeader();
  scheduleDraftSave();
  if (scroll) $("output").scrollIntoView({ behavior: "smooth" });
}

/* ---------- history ---------- */
function loadHistory() {
  try {
    const h = JSON.parse(localStorage.getItem("rpp_history") || "[]");
    return Array.isArray(h) ? h : [];
  } catch { return []; }
}
/* mengembalikan false kalau peramban menolak menyimpan (mode privat / ruang penuh) */
function saveHistory(h) { try { localStorage.setItem("rpp_history", JSON.stringify(h)); return true; } catch (e) { return false; } }
function renderHistory() {
  const h = loadHistory();
  const q = ($("histSearch") && $("histSearch").value ? $("histSearch").value : "").trim().toLowerCase();
  const rows = h.map((x, i) => ({ x, i })).filter(({ x }) => !q || `${x.topik || ""} ${x.subject || ""} ${x.kelas || ""}`.toLowerCase().includes(q));
  $("historyList").innerHTML = rows.length ? rows.map(({ x, i }) =>
    `<div class="hist-row"><div><strong>${esc(x.topik || "-")}</strong><span class="muted"> · ${esc(subjectLabel(x.subject, x.country || "id"))} · ${esc(U().gradeFmt(x.kelas || "7"))} · ${esc(countryLabel(x.country || "id", uiLangCode()))} · ${esc(x.tanggal || "")}</span></div>
    <button class="btn btn-ghost" onclick="loadSaved(${i})">${U().openBtn}</button>
    <button class="btn btn-ghost" onclick="deleteSaved(${i})">${U().delBtn}</button></div>`).join("")
    : `<p class="empty">${q ? U().histEmptySearch : U().emptyHist}</p>`;
}
async function clearHistory() {
  if (!loadHistory().length) return;
  if (!(await confirmDlg(U().confirmClearHist))) return;
  const hs = $("histSearch"); if (hs) hs.value = "";
  saveHistory([]);
  renderHistory();
}

/* ---------- draf sesi (pulih otomatis setelah muat ulang) ---------- */
const DRAFT_KEY = "rpp_draft";
let draftTimer = null;
function collectDraft() {
  const doc = $("doc");
  return { form: readForm(), mode, doc: doc ? doc.outerHTML : null };
}
function scheduleDraftSave() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(saveDraftNow, 500);
}
function saveDraftNow() {
  try { localStorage.setItem(DRAFT_KEY, JSON.stringify(collectDraft())); } catch (e) {}
}
function clearDraft() {
  clearTimeout(draftTimer);
  try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
  const n = $("draftNote");
  if (n) n.hidden = true;
}
function restoreDraft() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null"); } catch (e) {}
  if (!d || !d.form) return;
  const f = d.form;
  if (f.mode && f.mode !== mode) applyMode(f.mode, true);
  const setSel = (id, val, ok) => { const el = $(id); if (!el) return; if (ok.includes(String(val))) el.value = String(val); };
  if (f.subject) { $("subject").value = subjectKey(f.subject); if ($("subject").selectedIndex < 0) $("subject").selectedIndex = 0; }
  setSel("country", f.country, COUNTRY_CODES);
  applyUILanguage($("country").value || "id");
  setSel("kelas", f.kelas, ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]);
  setSel("jp", f.jp, ["1", "2", "3", "4"]);
  setSel("pertemuan", f.pertemuan, ["2", "3", "4", "5", "6"]);
  if (!f.pertemuan) $("pertemuan").value = String(Math.min(6, Math.max(2, Number($("jp").value) || 2)));
  setSel("modelSel", f.model, ["pbl", "pjbl", "discovery", "inquiry"]);
  setSel("qCount", f.qCount, ["3", "5", "10"]);
  setSel("qType", f.qType, ["mc", "short", "essay", "mixed"]);
  setSel("semester", semNum(f.semester), ["1", "2"]);
  $("topik").value = f.topik || "";
  $("guru").value = f.guru || "";
  $("sekolah").value = f.sekolah || "";
  currentInput = readForm();
  currentRPP = generateRPP(currentInput, currentInput.mode);
  if (typeof d.doc === "string" && d.doc) {
    $("output").innerHTML = d.doc;
    $("toolbar").hidden = false;
    insertLogoIntoDoc();
    lastRenderedText = $("doc") ? $("doc").innerText : "";
  } else {
    renderRPP(currentRPP, false);
  }
  updatePrintHeader();
  const n = $("draftNote");
  if (n) n.hidden = false;
}

/* ---------- header/footer cetak (diisi dari formulir + dokumen aktif) ---------- */
function updatePrintHeader() {
  const school = ($("sekolah") && $("sekolah").value.trim()) || (currentInput && currentInput.sekolah) || "";
  const title = currentInput ? `${subjectLabel(currentInput.subject, currentInput.country)}: ${currentInput.topik}` : "RPP AI";
  const sEl = $("printHeaderSchool"); if (sEl) sEl.textContent = school || U().schoolWord;
  const tEl = $("printHeaderTitle"); if (tEl) tEl.textContent = title;
  const fEl = $("printFooterDate"); if (fEl) fEl.textContent = currentRPP ? currentRPP.meta.tanggal : new Date().toLocaleDateString(U().locale || "id-ID");
}

/* ---------- actions ---------- */
let currentInput = null, currentRPP = null;
let mode = "id";
/* teks dokumen saat terakhir dirender: dipakai untuk tahu apakah guru sudah mengedit */
let lastRenderedText = "";

const docIsEdited = () => {
  const doc = $("doc");
  return !!doc && lastRenderedText !== "" && doc.innerText !== lastRenderedText;
};
function openModal(id) {
  const n = $(id);
  if (!n) return;
  n.hidden = false;
  document.body.classList.add("modal-open");
}
function closeModal(id) {
  const n = $(id);
  if (n) n.hidden = true;
  if (!document.querySelector(".modal-backdrop:not([hidden])")) document.body.classList.remove("modal-open");
}
function showTopicError() {
  const t = $("topik");
  t.focus();
  t.setAttribute("aria-invalid", "true");
  const e = $("topikError");
  if (e) { e.textContent = U().errTopic; e.hidden = false; }
}
function clearTopicError() {
  $("topik").removeAttribute("aria-invalid");
  const e = $("topikError");
  if (e) e.hidden = true;
}

/* ---------- dialog konfirmasi in-page (pengganti window.confirm) ---------- */
let confirmResolve = null;
function confirmDlg(msg) {
  return new Promise(res => {
    confirmResolve = res;
    $("confirmMsg").textContent = msg;
    openModal("confirmModal");
  });
}
function closeConfirm(val) {
  closeModal("confirmModal");
  if (confirmResolve) { const r = confirmResolve; confirmResolve = null; r(val); }
}

/* ---------- lokalisasi UI mengikuti negara ---------- */
function applyUILanguage(code) {
  code = COUNTRY_CODES.includes(code) ? code : "id";
  /* negara = Indonesia -> bahasa mengikuti toggle id/en; negara lain -> bahasa negara itu */
  const langCode = code === "id" ? mode : code;
  const u = UIL[langCode] || UIL.id;
  document.querySelectorAll("[data-i18n]").forEach(n => {
    const k = n.dataset.i18n;
    if (typeof u[k] === "string") n.textContent = u[k];
  });
  /* label upload logo mengikuti bahasa negara; Khmer memakai fallback Inggris */
  const lg = logoLbl(langCode);
  document.querySelectorAll("[data-logo-i18n]").forEach(n => {
    const k = n.dataset.logoI18n;
    if (lg[k]) n.textContent = lg[k];
  });
  document.documentElement.lang = u.lang || "id";
  document.documentElement.dir = u.dir || "ltr";
  document.title = u.title || document.title;
  const heroImg = $("heroTeacher"); if (heroImg) heroImg.alt = u.heroAlt;
  $("topik").placeholder = u.topicPh;
  $("guru").placeholder = u.teacherPh;
  $("sekolah").placeholder = u.schoolPh;
  const hs = $("histSearch"); if (hs) hs.placeholder = u.histSearchPh;
  /* toggle ID-EN hanya aktif saat negara = Indonesia */
  const mt = $("modeToggle");
  mt.textContent = mode === "id" ? "🌐 English" : "🌐 Indonesia";
  const toggleOff = code !== "id";
  mt.disabled = toggleOff;
  mt.title = toggleOff ? u.toggleNote : "";
  const ln = $("langNote"); if (ln) ln.hidden = !toggleOff;
  /* opsi negara: label mengikuti bahasa UI (nama asli bila bukan id/en) */
  const countryEl = $("country");
  if (countryEl) {
    const curCountry = countryEl.value || "id";
    countryEl.innerHTML = COUNTRY_LIST.map(c => `<option value="${c.code}">${langCode === "id" ? c.label : (langCode === "us" || langCode === "au" ? c.labelEn : c.labelNative)}</option>`).join("");
    countryEl.value = COUNTRY_CODES.includes(curCountry) ? curCountry : "id";
  }
  /* opsi mapel ikut berbahasa negara yang dipilih (nilai tetap kunci internal) */
  buildSubjectOptions();
  const curKelas = $("kelas").value || "7";
  $("kelas").innerHTML = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${u.gradeFmt(i + 1)}</option>`).join("");
  $("kelas").value = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].includes(curKelas) ? curKelas : "7";
  const curJp = $("jp").value || "2";
  $("jp").innerHTML = [1, 2, 3, 4].map(n => `<option value="${n}">${u.jpFmt(n)}</option>`).join("");
  $("jp").value = ["1", "2", "3", "4"].includes(curJp) ? curJp : "2";
  const curSem = semNum($("semester").value);
  $("semester").innerHTML = `<option value="1">${u.sem1}</option><option value="2">${u.sem2}</option>`;
  $("semester").value = curSem;
  const curPert = $("pertemuan").value || "2";
  $("pertemuan").innerHTML = [2, 3, 4, 5, 6].map(n => `<option value="${n}">${n}</option>`).join("");
  $("pertemuan").value = ["2", "3", "4", "5", "6"].includes(curPert) ? curPert : "2";
  /* dropdown model mengikuti tradisi negara itu */
  const ms = $("modelSel");
  const curModel = ms.value || "pbl";
  if (code === "kp") {
    ms.innerHTML = `<option value="">${u.modelNone}</option>`;
    ms.value = ""; ms.disabled = true;
  } else {
    const models = COUNTRY_MODELS[code] || COUNTRY_MODELS.us;
    const topicNow = $("topik").value.trim() || "…";
    ms.innerHTML = ["pbl", "pjbl", "discovery", "inquiry"].map(k => `<option value="${k}" title="${esc(models[k].desc.replaceAll("{topik}", topicNow))}">${esc(models[k].label)}</option>`).join("");
    ms.disabled = false;
    ms.value = ["pbl", "pjbl", "discovery", "inquiry"].includes(curModel) ? curModel : "pbl";
  }
  const curQc = $("qCount").value || "3";
  $("qCount").innerHTML = [3, 5, 10].map(n => `<option value="${n}">${n}</option>`).join("");
  $("qCount").value = ["3", "5", "10"].includes(curQc) ? curQc : "3";
  const curQt = $("qType").value || "mc";
  $("qType").innerHTML = `<option value="mc">${u.qMc}</option><option value="short">${u.qShort}</option><option value="essay">${u.qEssay}</option><option value="mixed">${u.qMixed}</option>`;
  $("qType").value = ["mc", "short", "essay", "mixed"].includes(curQt) ? curQt : "mc";
  renderHistory();
}

/* ganti negara: UI langsung berganti bahasa; dokumen yang belum diedit ikut berganti */
function onCountryChange() {
  const code = $("country") ? $("country").value : "id";
  applyUILanguage(code);
  if (currentRPP && $("topik").value.trim() && !docIsEdited()) {
    currentInput = readForm();
    currentRPP = generateRPP(currentInput, mode);
    renderRPP(currentRPP, false);
  }
  scheduleDraftSave();
}

async function applyMode(m, force) {
  /* jangan buang editan guru tanpa peringatan */
  if (!force && m !== mode && currentRPP && docIsEdited() && !(await confirmDlg(U().confirmMode))) return;
  mode = m;
  /* daftar mata pelajaran mengikuti mode id/en + bahasa negara yang dipilih */
  buildSubjectOptions();
  const code = $("country") ? $("country").value : "id";
  applyUILanguage(code);
  /* the document itself switches language too: re-render from the form (or the last input if the topic field was cleared) */
  if (currentRPP && currentInput) {
    const input = $("topik").value.trim() ? readForm() : { ...currentInput, mode };
    currentInput = { ...input, mode };
    currentRPP = generateRPP(currentInput, mode);
    renderRPP(currentRPP, false);
  }
}

function readForm() {
  return {
    subject: $("subject").value,
    country: $("country") ? $("country").value : "id",
    kelas: $("kelas").value,
    topik: $("topik").value.trim(),
    jp: $("jp").value,
    semester: semNum($("semester").value),
    pertemuan: $("pertemuan").value,
    model: $("modelSel").value,
    qCount: $("qCount").value,
    qType: $("qType").value,
    guru: $("guru").value.trim(),
    sekolah: $("sekolah").value.trim(),
    mode
  };
}
async function doGenerate() {
  const input = readForm();
  if (!input.topik) { showTopicError(); return; }
  clearTopicError();
  /* dokumen lama yang sudah diedit tidak ditimpa tanpa izin */
  if (currentRPP && docIsEdited() && !(await confirmDlg(U().confirmNew))) return;
  currentInput = input;
  currentRPP = generateRPP(input, mode);
  const dn = $("draftNote"); if (dn) dn.hidden = true;
  renderRPP(currentRPP);
}
function loadSaved(i) {
  const h = loadHistory(), x = h[i];
  if (!x) return;
  if ((x.mode || "id") !== mode) applyMode(x.mode || "id", true);
  const KELAS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
  const JP = ["1", "2", "3", "4"];
  $("subject").value = subjectKey(x.subject);
  if ($("subject").selectedIndex < 0) $("subject").selectedIndex = 0;
  const countryEl = $("country");
  if (countryEl) countryEl.value = COUNTRY_CODES.includes(x.country) ? x.country : "id";
  applyUILanguage(countryEl ? countryEl.value : "id");
  $("kelas").value = KELAS.includes(String(x.kelas)) ? String(x.kelas) : "7";
  $("topik").value = x.topik || "";
  $("jp").value = JP.includes(String(x.jp)) ? String(x.jp) : "2";
  $("semester").value = semNum(x.semester);
  $("pertemuan").value = ["2", "3", "4", "5", "6"].includes(String(x.pertemuan)) ? String(x.pertemuan) : String(Math.min(6, Math.max(2, Number($("jp").value) || 2)));
  $("modelSel").value = ["pbl", "pjbl", "discovery", "inquiry"].includes(x.model) ? x.model : "pbl";
  $("qCount").value = ["3", "5", "10"].includes(String(x.qCount)) ? String(x.qCount) : "3";
  $("qType").value = ["mc", "short", "essay", "mixed"].includes(x.qType) ? x.qType : "mc";
  $("guru").value = x.guru || "";
  $("sekolah").value = x.sekolah || "";
  currentInput = {
    subject: $("subject").value, country: countryEl ? countryEl.value : "id", kelas: $("kelas").value, topik: $("topik").value,
    jp: $("jp").value, semester: semNum(x.semester),
    pertemuan: $("pertemuan").value, model: $("modelSel").value,
    qCount: $("qCount").value, qType: $("qType").value,
    guru: $("guru").value, sekolah: $("sekolah").value, mode: x.mode || "id"
  };
  currentRPP = generateRPP(currentInput, currentInput.mode);
  /* pulihkan dokumen persis seperti saat disimpan, termasuk semua editan guru */
  if (typeof x.doc === "string" && x.doc) {
    $("output").innerHTML = x.doc;
    $("toolbar").hidden = false;
    lastRenderedText = $("doc") ? $("doc").innerText : "";
    $("output").scrollIntoView({ behavior: "smooth" });
  } else {
    renderRPP(currentRPP);
  }
  updatePrintHeader();
  scheduleDraftSave();
  const dn = $("draftNote"); if (dn) dn.hidden = true;
}
async function deleteSaved(i) {
  const h = loadHistory();
  if (!h[i]) return;
  if (!(await confirmDlg(U().confirmDelete))) return;
  h.splice(i, 1);
  saveHistory(h);
  renderHistory();
}
function saveCurrent() {
  if (!currentInput) return;
  const doc = $("doc");
  const entry = {
    ...currentInput,
    tanggal: new Date().toLocaleDateString(U().locale || "id-ID"),
    /* simpan hasil yang sudah diedit guru, bukan hanya isian formulir */
    doc: doc ? doc.outerHTML : null
  };
  const h = loadHistory();
  /* satu RPP per topik/kelas/bahasa/negara: simpan ulang menimpa versi lama */
  const same = e => e.subject === entry.subject && e.kelas === entry.kelas && e.topik === entry.topik && (e.mode || "id") === (entry.mode || "id") && (e.country || "id") === (entry.country || "id");
  const at = h.findIndex(same);
  if (at >= 0) h.splice(at, 1);
  h.unshift(entry);
  const dropped = h.length > 20;
  const saved = saveHistory(h.slice(0, 20));
  renderHistory();
  const histNote = $("histNote");
  if (histNote) {
    if (saved && dropped) { histNote.textContent = U().histDropped; histNote.hidden = false; }
    else histNote.hidden = true;
  }
  if (saved) clearDraft();
  if (!saved) {
    /* jangan bilang "Tersimpan" kalau peramban menolaknya */
    const note = document.querySelector(".toolbar .note");
    if (note) {
      note.textContent = U().saveFailed;
      setTimeout(() => { note.textContent = U().note; }, 5000);
    }
  }
  const btn = $("saveBtn");
  if (btn) {
    btn.textContent = saved ? U().saved : U().save;
    setTimeout(() => { btn.textContent = U().save; }, 1500);
  }
}
function docToMarkdown() {
  const doc = $("doc");
  if (!doc) return "";
  const flat = t => t.replace(/\s+/g, " ").trim();
  const headTitle = doc.querySelector(".doc-head h2");
  let md = `# ${flat(headTitle ? headTitle.textContent : "MODUL AJAR")}\n\n`;
  const headLine = doc.querySelector(".doc-head p");
  /* innerText mempertahankan <br> sebagai baris baru, jadi mata pelajaran dan kelas tidak menempel */
  if (headLine) md += `${flat(headLine.innerText || headLine.textContent)}\n\n`;
  doc.querySelectorAll("section").forEach(s => {
    const h = s.querySelector("h3");
    md += `## ${flat(h ? h.textContent : "")}\n\n`;
    s.querySelectorAll("p, li, tr").forEach(n => {
      const t = flat(n.textContent);
      if (!t) return;
      if (n.tagName === "LI") md += `- ${t}\n`;
      else if (n.tagName === "TR") {
        const cells = [...n.children].map(c => flat(c.textContent));
        md += `| ${cells.join(" | ")} |\n`;
        /* baris judul tabel butuh baris pemisah agar tabel Markdown terbaca */
        if (n.querySelector("th")) md += `| ${cells.map(() => "---").join(" | ")} |\n`;
      } else md += `${t}\n\n`;
    });
    md += "\n";
  });
  /* tanda tangan ada di luar <section>, jadi ditambahkan terpisah */
  const signDate = doc.querySelector(".sign-date");
  if (signDate) md += `${flat(signDate.textContent)}\n\n`;
  doc.querySelectorAll(".sign > div").forEach(d => {
    d.querySelectorAll("p").forEach(p => {
      const t = flat(p.textContent);
      if (t) md += `${t}\n`;
    });
    md += "\n";
  });
  return md;
}
function downloadMD() {
  if (!currentRPP || !currentInput) return;
  const md = docToMarkdown();
  if (!md) return;
  const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${currentInput.mode === "en" ? "Lesson-Plan" : "RPP"}-${currentInput.subject}-${currentInput.topik}`.replace(/[^\w\-]+/g, "-") + ".md";
  document.body.appendChild(a);
  a.click();
  /* Safari membatalkan unduhan jika URL dicabut terlalu cepat */
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
}
/* ---------- ekspor .docx (ZIP STORED murni JS + CRC32, tanpa library) ---------- */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
function crc32(buf) { let c = 0xFFFFFFFF; for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zipStore(files) {
  const enc = new TextEncoder();
  const out = [];
  const central = [];
  const push16 = v => { out.push(v & 0xFF, (v >> 8) & 0xFF); };
  const push32 = v => { out.push(v & 0xFF, (v >> 8) & 0xFF, (v >> 16) & 0xFF, (v >> 24) & 0xFF); };
  const now = new Date();
  const dosTime = ((now.getHours() & 0x1F) << 11) | ((now.getMinutes() & 0x3F) << 5) | (Math.floor(now.getSeconds() / 2) & 0x1F);
  const dosDate = (((now.getFullYear() - 1980) & 0x7F) << 9) | (((now.getMonth() + 1) & 0xF) << 5) | (now.getDate() & 0x1F);
  for (const f of files) {
    const name = enc.encode(f.name);
    const data = typeof f.data === "string" ? enc.encode(f.data) : f.data;
    const crc = crc32(data);
    const offset = out.length;
    push32(0x04034B50); push16(20); push16(0x0800); push16(0); push16(dosTime); push16(dosDate);
    push32(crc); push32(data.length); push32(data.length); push16(name.length); push16(0);
    out.push(...name, ...data);
    central.push({ name, crc, size: data.length, offset });
  }
  const cdOffset = out.length;
  for (const c of central) {
    push32(0x02014B50); push16(20); push16(20); push16(0x0800); push16(0); push16(dosTime); push16(dosDate);
    push32(c.crc); push32(c.size); push32(c.size); push16(c.name.length); push16(0); push16(0); push16(0); push16(0); push32(0); push32(c.offset);
    out.push(...c.name);
  }
  const cdSize = out.length - cdOffset;
  push32(0x06054B50); push16(0); push16(0); push16(central.length); push16(central.length); push32(cdSize); push32(cdOffset); push16(0);
  return new Blob([new Uint8Array(out)], { type: "application/zip" });
}
const escXml = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function docxPara(text, style) {
  return `<w:p>${style ? `<w:pPr><w:pStyle w:val="${style}"/></w:pPr>` : ""}<w:r><w:t xml:space="preserve">${escXml(text)}</w:t></w:r></w:p>`;
}
function docxTable(rows) {
  const cols = rows.length ? rows[0].length : 1;
  const grid = Array.from({ length: cols }, () => `<w:gridCol w:w="${Math.floor(9360 / cols)}"/>`).join("");
  const body = rows.map((r, ri) => `<w:tr>${r.map(c => `<w:tc><w:tcPr><w:tcW w:w="0" w:type="auto"/></w:tcPr><w:p><w:r>${ri === 0 ? "<w:rPr><w:b/></w:rPr>" : ""}<w:t xml:space="preserve">${escXml(c)}</w:t></w:r></w:p></w:tc>`).join("")}</w:tr>`).join("");
  return `<w:tbl><w:tblPr><w:tblStyle w:val="TableGrid"/><w:tblW w:w="0" w:type="auto"/><w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:left w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:right w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="000000"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="000000"/></w:tblBorders></w:tblPr><w:tblGrid>${grid}</w:tblGrid>${body}</w:tbl>`;
}
/* ubah dokumen di halaman menjadi WordprocessingML: judul, paragraf, daftar, tabel, tanda tangan */
function docToDocxBlob() {
  const doc = $("doc");
  if (!doc) return null;
  const parts = [];
  const textOf = n => (n.innerText || n.textContent || "").replace(/\s+\n/g, "\n").trim();
  for (const child of doc.children) {
    if (child.classList.contains("doc-head")) {
      const h = child.querySelector("h2");
      if (h) parts.push(docxPara(textOf(h), "Heading1"));
      const pp = child.querySelector("p");
      if (pp) pp.innerText.split("\n").forEach(line => { const t = line.trim(); if (t) parts.push(docxPara(t)); });
    } else if (child.tagName === "SECTION") {
      const h = child.querySelector("h3");
      if (h) parts.push(docxPara(textOf(h), "Heading2"));
      for (const n of child.children) {
        if (n.tagName === "H3") continue;
        if (n.tagName === "P") { const t = textOf(n); if (t) parts.push(docxPara(t)); }
        else if (n.tagName === "OL" || n.tagName === "UL") {
          [...n.children].forEach((li, i) => { const t = textOf(li); if (t) parts.push(docxPara(n.tagName === "OL" ? `${i + 1}. ${t}` : `- ${t}`)); });
        } else if (n.classList && n.classList.contains("tbl-wrap")) {
          const table = n.querySelector("table");
          if (table) {
            const rows = [...table.querySelectorAll("tr")].map(tr => [...tr.children].map(c => (c.innerText || c.textContent || "").replace(/\s+/g, " ").trim()));
            if (rows.length) parts.push(docxTable(rows));
          }
        } else if (n.classList && n.classList.contains("soal")) {
          n.querySelectorAll("p, li").forEach(x => { const t = textOf(x); if (t) parts.push(docxPara(t)); });
        }
      }
    } else if (child.classList.contains("sign-date")) {
      const t = textOf(child); if (t) parts.push(docxPara(t));
    } else if (child.classList.contains("sign")) {
      [...child.children].forEach(d => d.querySelectorAll("p").forEach(pp => { const t = textOf(pp); if (t) parts.push(docxPara(t)); }));
    }
  }
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${parts.join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman"/><w:sz w:val="24"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:rPr><w:b/><w:sz w:val="32"/></w:rPr></w:style><w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:rPr><w:b/><w:sz w:val="28"/></w:rPr></w:style></w:styles>`;
  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`;
  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`;
  const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
  const zip = zipStore([
    { name: "[Content_Types].xml", data: contentTypes },
    { name: "_rels/.rels", data: rels },
    { name: "word/_rels/document.xml.rels", data: docRels },
    { name: "word/document.xml", data: documentXml },
    { name: "word/styles.xml", data: stylesXml }
  ]);
  return new Blob([zip], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  /* Safari membatalkan unduhan jika URL dicabut terlalu cepat */
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
}
function docBaseName() {
  return `${currentInput.mode === "en" ? "Lesson-Plan" : "RPP"}-${currentInput.subject}-${currentInput.topik}`.replace(/[^\w\-]+/g, "-");
}
function exportDownloadDocx() {
  const blob = docToDocxBlob();
  if (!blob) return;
  downloadBlob(blob, docBaseName() + ".docx");
  exportMsg(U().exportDocxDownloaded);
}

/* ---------- bagikan lewat Web Share API (tidak pernah throw kalau API tidak ada) ---------- */
function showToolbarNote(text) {
  const note = document.querySelector(".toolbar .note");
  if (!note) return;
  note.textContent = text;
  setTimeout(() => { note.textContent = U().note; }, 5000);
}
async function shareDoc() {
  if (!currentRPP || !currentInput) return;
  const title = `${currentInput.subject}: ${currentInput.topik}`;
  try {
    if (typeof navigator.share === "function") {
      const md = docToMarkdown();
      const file = new File([md], docBaseName() + ".md", { type: "text/markdown;charset=utf-8" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title });
        exportMsg(U().sharedOk); showToolbarNote(U().sharedOk);
        return;
      }
      const doc = $("doc");
      await navigator.share({ title, text: `${title}\n\n${doc ? doc.innerText.slice(0, 2000) : ""}` });
      exportMsg(U().sharedOk); showToolbarNote(U().sharedOk);
      return;
    }
  } catch (e) {
    if (e && e.name === "AbortError") return; /* dibatalkan pengguna: jangan unduh apa-apa */
  }
  downloadMD();
  exportMsg(U().exportDownloaded); showToolbarNote(U().exportDownloaded);
}

/* ---------- export preview modal ---------- */
function exportMsg(t) { const n = $("exportMsg"); if (n) n.textContent = t || ""; }
function openExport() {
  if (!currentRPP || !currentInput) return;
  const src = $("doc");
  if (!src) return;
  const clone = src.cloneNode(true);
  clone.removeAttribute("id");
  clone.querySelectorAll("[contenteditable]").forEach(n => n.removeAttribute("contenteditable"));
  const prev = $("exportPreview");
  prev.innerHTML = "";
  prev.appendChild(clone);
  exportMsg("");
  openModal("exportModal");
}
function closeExport() { closeModal("exportModal"); }
function exportCopy() {
  const doc = $("doc");
  if (!doc) return;
  const t = doc.innerText;
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(
    () => exportMsg(U().exportCopied),
    () => {
      const r = document.createRange(); r.selectNode(doc);
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      const copied = document.execCommand("copy");
      s.removeAllRanges();
      exportMsg(copied ? U().exportCopied : U().copyFailed);
    });
}
function exportDownload() { downloadMD(); exportMsg(U().exportDownloaded); }
function exportPrint() { exportMsg(U().exportPrintHint); }

/* ---------- theme + info modal ---------- */
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem("rpp_theme", t); } catch (e) {}
  const b = $("themeBtn");
  if (b) b.textContent = t === "dark" ? "☀️" : "🌙";
  /* warna bilah status iOS ikut tema */
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t === "dark" ? "#111827" : "#1d4ed8");
}

/* ---------- contoh per negara untuk tombol "Coba contoh" ----------
   Contoh mengikuti negara yang SEDANG DIPILIH: mapel + topik + nama guru +
   nama sekolah dalam bahasa negara itu, wajar untuk kelas 7. subject adalah
   kunci internal Indonesia (labelnya dilokalisasi oleh buildSubjectOptions).
   Korea Utara: isinya tetap contoh berbahasa Korea, tetapi dokumen yang
   dihasilkan tetap pemberitahuan "tidak terverifikasi" + template umum. */
const COUNTRY_SAMPLES = {
  id: { subject: "Bahasa Indonesia", kelas: "7", topik: "Teks Deskripsi", topikEn: "Descriptive Text", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "Ibu Sari Wijaya, S.Pd.", sekolah: "SMP Negeri 1 Baturaja" },
  us: { subject: "Bahasa Indonesia", kelas: "7", topik: "Descriptive Text", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "Ms. Sarah Johnson", sekolah: "Lincoln Middle School" },
  au: { subject: "Bahasa Indonesia", kelas: "7", topik: "Descriptive Text", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "Ms. Emily Carter", sekolah: "Brisbane State High School" },
  ru: { subject: "Bahasa Indonesia", kelas: "7", topik: "Описание природы", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "Анна Сергеевна Иванова", sekolah: "Средняя школа № 5, Москва" },
  de: { subject: "Bahasa Indonesia", kelas: "7", topik: "Personenbeschreibung", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "Frau Anna Müller", sekolah: "Gymnasium am Stadtpark" },
  fr: { subject: "Bahasa Indonesia", kelas: "7", topik: "Le portrait", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "Mme Marie Dupont", sekolah: "Collège Jean Moulin" },
  my: { subject: "Bahasa Indonesia", kelas: "7", topik: "Karangan Deskriptif", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "Cikgu Ahmad bin Ali", sekolah: "SMK Taman Jaya" },
  th: { subject: "Bahasa Indonesia", kelas: "7", topik: "การเขียนบรรยาย", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "ครูสมชาย ใจดี", sekolah: "โรงเรียนมัธยมวัดสุทธิ" },
  jp: { subject: "Bahasa Indonesia", kelas: "7", topik: "説明文を書く", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "佐藤花子", sekolah: "東京都立第一中学校" },
  vn: { subject: "Bahasa Indonesia", kelas: "7", topik: "Văn miêu tả", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "Cô Nguyễn Thị Lan", sekolah: "Trường THCS Nguyễn Trãi" },
  kh: { subject: "Bahasa Indonesia", kelas: "7", topik: "ការសរសេរបរិយាយ", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "លោកគ្រូ សុខ សុវណ្ណ", sekolah: "វិទ្យាល័យព្រះសីហនុ" },
  cn: { subject: "Bahasa Indonesia", kelas: "7", topik: "写景状物", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "李明老师", sekolah: "北京市第一中学" },
  ua: { subject: "Bahasa Indonesia", kelas: "7", topik: "Опис природи", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "Олена Петрівна Шевченко", sekolah: "Середня школа № 5, Київ" },
  pl: { subject: "Bahasa Indonesia", kelas: "7", topik: "Opis postaci", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "Pani Anna Kowalska", sekolah: "Szkoła Podstawowa nr 5 w Warszawie" },
  kr: { subject: "Bahasa Indonesia", kelas: "7", topik: "묘사하는 글쓰기", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "김민수 선생님", sekolah: "서울중학교" },
  kp: { subject: "Bahasa Indonesia", kelas: "7", topik: "설명문", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "김철수 선생님", sekolah: "평양제1중학교" },
  sa: { subject: "Bahasa Indonesia", kelas: "7", topik: "الوصف", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "الأستاذ محمد العتيبي", sekolah: "مدرسة الرياض المتوسطة" },
  ps: { subject: "Bahasa Indonesia", kelas: "7", topik: "الوصف", jp: "2", semester: "1", pertemuan: "2", model: "pbl", qCount: "3", qType: "mc", guru: "الأستاذ أحمد النجار", sekolah: "مدرسة غزة الأساسية" }
};

document.addEventListener("DOMContentLoaded", () => {
  applyMode("id");
  /* ikuti tema perangkat kalau guru belum pernah memilih */
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("rpp_theme"); } catch (e) {}
  const prefersDark = !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  setTheme(savedTheme || (prefersDark ? "dark" : "light"));
  $("themeBtn").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
  $("infoBtn").addEventListener("click", () => openModal("infoModal"));
  $("infoClose").addEventListener("click", () => closeModal("infoModal"));
  $("infoModal").addEventListener("click", e => { if (e.target === $("infoModal")) closeModal("infoModal"); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { if (!$("confirmModal").hidden) closeConfirm(false); closeModal("infoModal"); closeModal("exportModal"); } });
  $("modeToggle").addEventListener("click", () => { if ($("country") && $("country").value !== "id") return; applyMode(mode === "id" ? "en" : "id"); });
  $("country").addEventListener("change", onCountryChange);
  $("confirmOkBtn").addEventListener("click", () => closeConfirm(true));
  $("confirmCancelBtn").addEventListener("click", () => closeConfirm(false));
  $("confirmModal").addEventListener("click", e => { if (e.target === $("confirmModal")) closeConfirm(false); });
  /* logo bukan hiasan: kembali ke formulir dan fokus ke kolom pertama */
  const logo = $("logoBtn");
  if (logo) {
    const backToForm = () => {
      const card = document.querySelector(".form-card");
      if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
      $("subject").focus({ preventScroll: true });
    };
    logo.addEventListener("click", backToForm);
    logo.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); backToForm(); }
    });
  }
  $("genBtn").addEventListener("click", doGenerate);
  $("topik").addEventListener("keydown", e => { if (e.key === "Enter") doGenerate(); });
  $("topik").addEventListener("input", clearTopicError);
  ["guru", "sekolah"].forEach(id => $(id).addEventListener("keydown", e => { if (e.key === "Enter") doGenerate(); }));
  $("saveBtn").addEventListener("click", saveCurrent);
  /* pertemuan mengikuti JP sampai guru mengubahnya sendiri */
  let pertemuanManual = false;
  $("pertemuan").addEventListener("change", () => { pertemuanManual = true; scheduleDraftSave(); });
  $("jp").addEventListener("change", () => { if (!pertemuanManual) $("pertemuan").value = String(Math.min(6, Math.max(2, Number($("jp").value) || 2))); scheduleDraftSave(); });
  /* autosave draf: isian formulir + editan dokumen */
  ["subject", "country", "kelas", "modelSel", "qCount", "qType", "semester"].forEach(id => { const el = $(id); if (el) el.addEventListener("change", scheduleDraftSave); });
  $("topik").addEventListener("input", scheduleDraftSave);
  ["guru", "sekolah"].forEach(id => $(id).addEventListener("input", scheduleDraftSave));
  $("output").addEventListener("input", scheduleDraftSave);
  $("discardDraftBtn").addEventListener("click", clearDraft);
  $("histSearch").addEventListener("input", renderHistory);
  $("clearHistBtn").addEventListener("click", clearHistory);
  window.addEventListener("beforeprint", updatePrintHeader);
  /* service worker hanya saat disajikan lewat http(s): file:// dan single-file tidak pernah throw */
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch (e) {}
  }
  restoreDraft();
  /* logo sekolah: dimuat saat halaman dibuka, tetap ada setelah reload/ganti negara */
  loadLogo();
  const logoInput = $("logoInput");
  if (logoInput) logoInput.addEventListener("change", handleLogoFile);
  const logoClear = $("logoClearBtn");
  if (logoClear) logoClear.addEventListener("click", clearLogo);
  $("copyBtn").addEventListener("click", openExport);
  $("dlBtn").addEventListener("click", openExport);
  $("printBtn").addEventListener("click", openExport);
  $("exportCopyBtn").addEventListener("click", exportCopy);
  $("exportDlBtn").addEventListener("click", exportDownload);
  $("exportPrintBtn").addEventListener("click", exportPrint);
  $("exportDocxBtn").addEventListener("click", exportDownloadDocx);
  $("exportShareBtn").addEventListener("click", shareDoc);
  $("shareBtn").addEventListener("click", shareDoc);
  $("exportClose").addEventListener("click", closeExport);
  $("exportDoneBtn").addEventListener("click", closeExport);
  $("exportModal").addEventListener("click", e => { if (e.target === $("exportModal")) closeExport(); });
  $("sampleBtn").addEventListener("click", () => {
    /* contoh mengikuti negara yang sedang dipilih (bukan selalu Indonesia) */
    const code = ($("country") && $("country").value) || "id";
    const s = COUNTRY_SAMPLES[code] || COUNTRY_SAMPLES.id;
    applyUILanguage(code); /* pastikan dropdown mapel/model sesuai negara */
    $("subject").value = s.subject;
    $("kelas").value = s.kelas;
    $("topik").value = (code === "id" && mode === "en" && s.topikEn) ? s.topikEn : s.topik;
    $("jp").value = s.jp; $("semester").value = s.semester; $("pertemuan").value = s.pertemuan;
    $("modelSel").value = s.model; $("qCount").value = s.qCount; $("qType").value = s.qType;
    $("guru").value = s.guru; $("sekolah").value = s.sekolah;
    doGenerate();
  });
});
