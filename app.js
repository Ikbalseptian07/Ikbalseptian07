// RPP AI — Generator Modul Ajar Kurikulum Merdeka.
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
    g: "G. Langkah-Langkah Pembelajaran", h: "H. Asesmen", i: "I. Lampiran 1: LKPD", j: "J. Lampiran 2: Soal & Kunci Jawaban",
    k: "K. Refleksi", media: "Media & Sumber Belajar:", steps: ["Pendahuluan", "Kegiatan Inti", "Penutup"],
    diag: "Asesmen Diagnostik (awal pembelajaran):", rubrik: "Rubrik Penilaian",
    rubrikHead: ["Aspek", "1. Belum Berkembang", "2. Mulai Berkembang", "3. Berkembang Sesuai Harapan", "4. Sangat Berkembang"],
    foot: "Dibuat dengan RPP AI. Draf otomatis, guru meninjau dan menyesuaikan sebelum digunakan.",
    refGuru: "Refleksi Guru:", refGuruText: "Apa yang berjalan baik dalam pembelajaran hari ini? Bagian mana yang perlu diperbaiki pada pertemuan berikutnya?",
    refSiswa: "Refleksi Siswa:", refSiswaText: "Apa satu hal baru yang kamu pelajari tentang {topik} hari ini? Apa yang masih membuatmu penasaran?",
    kunci: "Kunci:",
    signPlace: "...................., ", signLeft: "Mengetahui,<br>Kepala Sekolah", signRight: "Guru Mata Pelajaran", signNip: "NIP."
  },
  en: {
    title: "LESSON PLAN", a: "A. Lesson Information", b: "B. Learning Standards", c: "C. Learning Objectives",
    d: "D. Learning Sequence", e: "E. Learner Profile", f: "F. Model & Methods",
    g: "G. Lesson Procedure", h: "H. Assessment", i: "I. Appendix 1: Worksheet", j: "J. Appendix 2: Quiz & Answer Key",
    k: "K. Reflection", media: "Media & Resources:", steps: ["Opening", "Main Activities", "Closing"],
    diag: "Diagnostic Assessment (start of lesson):", rubrik: "Scoring Rubric",
    rubrikHead: ["Aspect", "1. Beginning", "2. Developing", "3. Proficient", "4. Advanced"],
    foot: "Created with RPP AI. An automatic draft; the teacher reviews and adapts it before use.",
    refGuru: "Teacher Reflection:", refGuruText: "What went well in today's lesson? What should be improved next time?",
    refSiswa: "Student Reflection:", refSiswaText: "What is one new thing you learned about {topik} today? What are you still curious about?",
    kunci: "Answer:",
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
    infoDesc1: "RPP AI adalah aplikasi web gratis yang membantu guru menyusun Modul Ajar Kurikulum Merdeka dalam hitungan detik. Guru cukup memilih mata pelajaran dan kelas, lalu mengetik topik yang mau diajarkan. Aplikasi akan menyusun dokumen lengkap yang terdiri dari identitas pembelajaran, Capaian Pembelajaran (CP), Tujuan Pembelajaran (TP), Alur Tujuan Pembelajaran (ATP), Profil Pelajar Pancasila, model dan metode pembelajaran, media dan sumber belajar, langkah-langkah pembelajaran (Pendahuluan, Kegiatan Inti, dan Penutup) beserta pembagian waktunya, asesmen diagnostik, formatif, dan sumatif, rubrik penilaian empat level, Lembar Kerja Peserta Didik (LKPD), serta soal dan kunci jawaban.",
    infoDesc2: "Semua dokumen yang dihasilkan adalah draf otomatis yang disusun dari basis pengetahuan terstruktur Kurikulum Merdeka, tanpa perlu kunci API atau pendaftaran akun. Setiap bagian hasil bisa diklik dan diedit langsung di halaman, sehingga guru dapat menyesuaikan isinya dengan kondisi kelas, karakteristik siswa, dan kebijakan sekolah masing-masing. RPP AI juga tersedia dalam dua bahasa: mode Indonesia untuk Modul Ajar Kurikulum Merdeka, dan mode Global (English) untuk lesson plan berbahasa Inggris. Hasil yang disimpan hanya tersimpan di peramban Anda sendiri dan tidak dikirim ke server mana pun.",
    infoStepsTitle: "Cara Penggunaan",
    infoS1: "Pilih bahasa terlebih dahulu: tekan tombol 🌐 untuk beralih antara Indonesia (Kurikulum Merdeka) dan Global (English). Tekan tombol 🌙 untuk mengganti tampilan gelap atau terang.",
    infoS2: "Isi formulir: pilih mata pelajaran, kelas (1-12), ketik topik atau materi yang mau diajarkan, atur jumlah Jam Pelajaran (JP) dan semester, lalu isi nama guru dan sekolah bila perlu.",
    infoS3: "Tekan tombol “Buatkan RPP-nya”. Dokumen Modul Ajar lengkap akan langsung tersusun di bawah formulir. Periksa setiap bagiannya dari atas ke bawah.",
    infoS4: "Edit bila perlu: klik teks mana pun di dalam dokumen untuk mengubahnya langsung, misalnya menyesuaikan langkah kegiatan atau soal dengan kondisi kelas Anda.",
    infoS5: "Simpan hasilnya: tekan “Simpan” untuk menyimpan ke riwayat di peramban, “Salin” untuk menyalin seluruh dokumen, “Unduh (.md)” untuk mengunduh sebagai berkas teks, atau “Cetak / PDF” untuk mencetak. RPP yang tersimpan bisa dibuka lagi kapan saja dari bagian “RPP tersimpan”.",
    infoNote: "Penting: dokumen yang dihasilkan adalah draf otomatis. Guru wajib meninjau dan menyesuaikannya sebelum digunakan mengajar, karena hanya guru yang memahami kondisi nyata kelasnya. RPP AI tidak menggantikan pertimbangan profesional guru. Ia hanya mempercepat pekerjaan administrasi agar guru punya lebih banyak waktu untuk mengajar.",
    subject: "Mata Pelajaran", grade: "Kelas", topic: "Topik / Materi", topicPh: "misal: Teks Deskripsi",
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
    exportPrintHint: "Tekan Ctrl+P (Windows) atau ⌘+P (Mac) di peramban untuk menyimpan PDF. Di iPhone: Bagikan → Cetak → Simpan ke PDF.",
    note: "Draf otomatis. Periksa dan sesuaikan sebelum dipakai mengajar.",
    how: "Cara kerja", howSub: "Tiga langkah dari topik ke dokumen siap pakai.",
    hist: "RPP tersimpan", histSub: "Tersimpan di peramban Anda (localStorage).",
    emptyHist: "Belum ada RPP tersimpan. Buat satu, lalu tekan \"Simpan\".",
    sem1: "Ganjil", sem2: "Genap", jp: "JP",
    step1t: "Isi kebutuhan", step1x: "Pilih mata pelajaran dan kelas, ketik topiknya. RPP AI memetakan fase dan Capaian Pembelajaran yang sesuai.",
    step2t: "Draf tersusun", step2x: "Modul Ajar lengkap tersusun: CP, TP, ATP, Profil Pelajar Pancasila, langkah pembelajaran, asesmen, rubrik, LKPD, soal + kunci.",
    step3t: "Guru yang memutuskan", step3x: "Edit bagian mana pun langsung di halaman, simpan, salin, unduh, atau cetak ke PDF. AI menyusun draf, guru tetap pemegang kendali.",
    footer: "Dibuat untuk SLAY HACKS 2026. Draf dihasilkan dari basis pengetahuan terstruktur Kurikulum Merdeka (tanpa API key); guru wajib meninjau dan menyesuaikan sebelum digunakan.",
    errTopic: "Tulis topiknya dulu, misal: Teks Deskripsi",
    confirmNew: "Dokumen yang sedang dibuka akan disusun ulang dan editan di halaman akan hilang. Lanjut?",
    confirmMode: "Ganti bahasa akan menyusun ulang dokumen dalam bahasa lain dan editan di halaman akan hilang. Lanjut?",
    confirmDelete: "Hapus RPP ini dari riwayat?",
    confirmTitle: "Konfirmasi", confirmYes: "Lanjut", confirmNo: "Batal",
    copyFailed: "Gagal menyalin otomatis. Tekan lama dokumen, lalu pilih Salin.",
    saveFailed: "Riwayat gagal disimpan. Peramban menolak penyimpanan (mode privat atau ruang penuh). Unduh .md sebagai cadangan."
  },
  en: {
    hero: "A lesson plan before your coffee gets cold.",
    heroSub: "Type the subject, grade, and topic. A complete lesson plan, ready in seconds.",
    tagline: "Kurikulum Merdeka lesson plans, made easy",
    heroNote: "Free, no sign-up. Edit, save, and print right away.",
    heroAlt: "Illustration of five teachers in uniform in the school yard",
    infoTitle: "RPP AI Description and Usage",
    infoDesc1: "RPP AI is a free web app that helps teachers draft a complete Kurikulum Merdeka teaching module (Modul Ajar) in seconds. The teacher only needs to pick a subject and grade, then type the topic to be taught. The app then assembles a full document containing the lesson identity, Learning Outcomes (CP), Learning Objectives (TP), Learning Objective Sequence (ATP), Pancasila Student Profile, teaching model and methods, media and learning resources, step-by-step lesson procedures (Opening, Main Activities, and Closing) with time allocations, diagnostic, formative, and summative assessments, a four-level scoring rubric, a Student Worksheet (LKPD), and a quiz with an answer key.",
    infoDesc2: "Every generated document is an automatic draft built from a structured Kurikulum Merdeka knowledge base, with no API key or account registration required. Each section of the result can be clicked and edited right on the page, so teachers can adapt the content to their classroom conditions, their students' characteristics, and their school's policies. RPP AI is also available in two languages: Indonesian mode for Kurikulum Merdeka teaching modules, and Global (English) mode for English lesson plans. Anything you save is stored only in your own browser and is never sent to any server.",
    infoStepsTitle: "How to Use",
    infoS1: "First, choose your language: press the 🌐 button to switch between Indonesia (Kurikulum Merdeka) and Global (English). Press the 🌙 button to switch between dark and light appearance.",
    infoS2: "Fill in the form: pick the subject and grade (1-12), type the topic or material you want to teach, set the number of periods and the semester, then fill in the teacher and school names if needed.",
    infoS3: "Press the “Generate My Lesson Plan” button. The complete lesson plan will appear right below the form. Read through every section from top to bottom.",
    infoS4: "Edit if needed: click any text inside the document to change it directly, for example to adapt an activity or a question to your classroom.",
    infoS5: "Save your result: press “Save” to keep it in your browser history, “Copy” to copy the whole document, “Download (.md)” to download it as a text file, or “Print / PDF” to print it. Saved plans can be reopened anytime from the “Saved lesson plans” section.",
    infoNote: "Important: the generated document is an automatic draft. Teachers must review and adapt it before using it in class, because only the teacher truly understands their classroom. RPP AI does not replace a teacher's professional judgment. It only speeds up administrative work so teachers have more time to teach.",
    subject: "Subject", grade: "Grade", topic: "Topic", topicPh: "e.g. Descriptive Text",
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
    exportPrintHint: "Press Ctrl+P (Windows) or ⌘+P (Mac) in the browser to save a PDF. On iPhone: Share → Print → Save to PDF.",
    note: "Automatic draft. Review and adapt before teaching.",
    how: "How it works", howSub: "Three steps from topic to ready document.",
    hist: "Saved lesson plans", histSub: "Saved in your browser (localStorage).",
    emptyHist: "No saved plans yet. Create one, then press \"Save\".",
    sem1: "Semester 1", sem2: "Semester 2", jp: "period",
    step1t: "Fill in the need", step1x: "Pick the subject and grade, type the topic. RPP AI maps the stage and the matching learning standards.",
    step2t: "Draft assembled", step2x: "A complete lesson plan: standards, objectives, sequence, learner profile, procedure, assessment, rubric, worksheet, quiz + key.",
    step3t: "Teacher decides", step3x: "Edit any section right on the page, save, copy, download, or print to PDF. AI drafts, the teacher stays in charge.",
    footer: "Built for SLAY HACKS 2026. Drafts come from a structured curriculum knowledge base (no API key); teachers must review and adapt before use.",
    errTopic: "Type the topic first, e.g. Descriptive Text",
    confirmNew: "The document that is open will be rebuilt and your edits on the page will be lost. Continue?",
    confirmMode: "Switching the language rebuilds the document in the other language and your edits on the page will be lost. Continue?",
    confirmDelete: "Delete this lesson plan from the history?",
    confirmTitle: "Confirm", confirmYes: "Continue", confirmNo: "Cancel",
    copyFailed: "Could not copy automatically. Press and hold the document, then choose Copy.",
    saveFailed: "Could not save to history. The browser refused storage (private mode or full). Download the .md as a backup."
  }
};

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

/* subject mapping across languages (same subject area, different list order) */
const SUBJECT_MAP_ID_EN = { "Bahasa Indonesia": "English Language Arts", "Matematika": "Mathematics", "IPA": "Science", "IPS": "Social Studies", "Bahasa Inggris": "World Languages", "Informatika": "Computer Science", "PPKn": "Civics", "PJOK": "Physical Education", "Seni Budaya": "Arts" };
const SUBJECT_MAP_EN_ID = Object.fromEntries(Object.entries(SUBJECT_MAP_ID_EN).map(([a, b]) => [b, a]));
/* semester is stored as "1"/"2" regardless of language; old saves may hold labels */
const semNum = v => (v === "Genap" || v === "2" || v === "Semester 2" ? "2" : "1");
const semLabel = (v, m) => { const n = semNum(v); return m === "en" ? (n === "2" ? "Semester 2" : "Semester 1") : (n === "2" ? "Genap" : "Ganjil"); };

function generateRPP(input, mode) {
  mode = mode || "id";
  const en = mode === "en";
  const { subject, kelas, topik, jp, semester, guru, sekolah } = input;
  const sem = semNum(semester);
  const KB = en ? SUBJECTS_EN : SUBJECTS_ID;
  /* never crash on a subject/grade that is not in the knowledge base (old saves, typo) */
  const subjectName = KB[subject] ? subject : Object.keys(KB)[0];
  const sub = KB[subjectName];
  const safeKelas = JP_MINUTES[kelas] ? String(kelas) : "7";
  const fase = PHASE_OF(Number(safeKelas));
  const jpNum = Math.min(4, Math.max(1, Number(jp) || 1));
  const level = Number(safeKelas) <= 6 ? "SD" : Number(safeKelas) <= 9 ? "SMP" : "SMA";
  const perJP = en ? 45 : JP_MINUTES[safeKelas];
  const menit = perJP * jpNum;
  const seed = Math.abs(hash(topik + subjectName + safeKelas));
  const inti = sub.inti.map(a => a.replaceAll("{topik}", topik));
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
  const atp = en ? [
    `Meeting 1: Getting to know ${topik}: understanding the basic concept and examples.`,
    `Meeting 2: Going deeper into ${topik}: practice and group discussion.`,
    `Meeting 3: Applying ${topik}: completing a task/project and presenting the result.`
  ] : [
    `Pertemuan 1: Mengenal ${topik}: memahami konsep dasar dan contohnya.`,
    `Pertemuan 2: Mendalami ${topik}: berlatih dan berdiskusi dalam kelompok.`,
    `Pertemuan 3: Menerapkan ${topik}: mengerjakan tugas/proyek dan mempresentasikan hasilnya.`
  ];
  const model = en
    ? "Problem Based Learning with a differentiated approach: content, process, and product adapted to students' readiness."
    : "Pembelajaran Berbasis Masalah (Problem Based Learning) dengan pendekatan berdiferensiasi: konten, proses, dan produk disesuaikan dengan kesiapan belajar siswa.";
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
    `Look at the sample about ${topik} from the teacher, then write down 3 important things you found.`,
    `Discuss with your deskmate: what is challenging about ${topik} and how can it be overcome?`,
    `Complete the task about ${topik} on your own, then swap with a classmate to check each other's work.`,
    `Write down one question about ${topik} that still makes you curious.`
  ] : [
    `Amati contoh tentang ${topik} yang diberikan guru, lalu tuliskan 3 hal penting yang kamu temukan.`,
    `Diskusikan dengan teman sebangkumu: apa tantangan dalam memahami ${topik} dan bagaimana cara mengatasinya?`,
    `Kerjakan tugas tentang ${topik} secara mandiri, lalu tukarkan dengan teman untuk saling memeriksa.`,
    `Tuliskan satu pertanyaan tentang ${topik} yang masih membuatmu penasaran.`
  ];
  const soal = en ? [
    { q: `Which statement about ${topik} is most accurate?`, opts: [`${topik} is only learned at school and has nothing to do with everyday life.`, `${topik} can be understood through examples, practice, and real-life application.`, `${topik} needs no study because everyone is born knowing it.`, `${topik} only matters for students who want to become teachers.`], key: 1 },
    { q: `If you had to explain ${topik} to a friend, what is the best first step?`, opts: ["Give the answer right away with no explanation.", "Explain it with an example close to your friend's experience.", "Tell your friend to read the book alone.", "Say the topic is too hard."], key: 1 },
    { q: `Which is an example of applying ${topik} in everyday life?`, opts: ["Ignoring problems related to the topic.", "Using your understanding of the topic to make a decision.", "Memorizing a definition without understanding it.", "Waiting for someone else to explain every time."], key: 1 }
  ] : [
    { q: `Manakah pernyataan yang paling tepat tentang ${topik}?`, opts: [`${topik} hanya dipelajari di sekolah dan tidak ada kaitannya dengan kehidupan sehari-hari.`, `${topik} dapat dipahami melalui contoh, latihan, dan penerapannya dalam situasi nyata.`, `${topik} tidak perlu dipelajari karena sudah dikuasai sejak lahir.`, `${topik} hanya penting bagi siswa yang ingin menjadi guru.`], key: 1 },
    { q: `Jika kamu diminta menjelaskan ${topik} kepada temanmu, langkah pertama yang paling tepat adalah …`, opts: ["Langsung memberi jawaban tanpa penjelasan.", "Menjelaskan dengan contoh yang dekat dengan pengalaman teman.", "Menyuruh teman membaca buku sendiri.", "Mengatakan bahwa topik itu terlalu sulit."], key: 1 },
    { q: `Contoh penerapan ${topik} dalam kehidupan sehari-hari adalah …`, opts: ["Mengabaikan masalah yang berkaitan dengan topik tersebut.", "Menggunakan pemahaman tentang topik tersebut untuk mengambil keputusan.", "Menghafal definisi tanpa memahami maknanya.", "Menunggu orang lain menjelaskan setiap saat."], key: 1 }
  ];
  const dateStr = new Date().toLocaleDateString(en ? "en-US" : "id-ID", { day: "numeric", month: "long", year: "numeric" });
  return {
    meta: { subject: subjectName, kelas: safeKelas, fase, topik, jp: jpNum, menit, semester: sem, guru, sekolah, mode, tanggal: dateStr },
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
    asesmen: sub.asesmen.replaceAll("{topik}", topik),
    diagnostik, rubrik, lkpd, soal
  };
}

/* ---------- rendering ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderRPP(rpp, scroll = true) {
  const m = rpp.meta;
  const en = m.mode === "en";
  const d = DOC[m.mode || "id"];
  const min = en ? "min" : "menit";
  const rows = rpp.identitas.map(([k, v]) => `<tr><td>${esc(en ? (ID_LABEL_EN[k] || k) : k)}</td><td>${esc(v)}</td></tr>`).join("");
  const rubrikRows = rpp.rubrik.map(r =>
    `<tr><td><strong>${esc(r[0])}</strong></td>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
  const soalHtml = rpp.soal.map((s, i) => `
    <div class="soal"><p><strong>${i + 1}. ${esc(s.q)}</strong></p>
    <ol type="a">${s.opts.map((o, j) => `<li${j === s.key ? ' class="key"' : ""}>${esc(o)}</li>`).join("")}</ol>
    <p class="kunci">${d.kunci} ${"abcd"[s.key]}. ${esc(s.opts[s.key])}</p></div>`).join("");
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
    <section contenteditable="true"><h3>${d.i}</h3><ol>${rpp.lkpd.map(l => `<li>${esc(l)}</li>`).join("")}</ol></section>
    <section contenteditable="true"><h3>${d.j}</h3>${soalHtml}</section>
    <section contenteditable="true"><h3>${d.k}</h3>
      <p><strong>${d.refGuru}</strong> ${d.refGuruText}</p>
      <p><strong>${d.refSiswa}</strong> ${d.refSiswaText.replaceAll("{topik}", esc(m.topik))}</p></section>
    ${signBlock}
    <p class="doc-foot">${d.foot}</p>
  </div>`;
  $("toolbar").hidden = false;
  /* catat teks hasil render, supaya editan guru bisa dideteksi sebelum ditimpa */
  lastRenderedText = $("doc") ? $("doc").innerText : "";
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
  $("historyList").innerHTML = h.length ? h.map((x, i) =>
    `<div class="hist-row"><div><strong>${esc(x.topik || "—")}</strong><span class="muted"> · ${esc(x.subject || "")} · ${x.mode === "en" ? "Grade" : "Kelas"} ${esc(x.kelas || "")} · ${esc(x.tanggal || "")}</span></div>
    <button class="btn btn-ghost" onclick="loadSaved(${i})">${x.mode === "en" ? "Open" : "Buka"}</button>
    <button class="btn btn-ghost" onclick="deleteSaved(${i})">${x.mode === "en" ? "Delete" : "Hapus"}</button></div>`).join("")
    : `<p class="empty">${UI[mode].emptyHist}</p>`;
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
/* dialog konfirmasi in-page: confirm() native mati di iframe Muse */
let confirmCallback = null;
function confirmDlg(message, onYes) {
  const t = $("confirmText");
  if (t) t.textContent = message;
  confirmCallback = onYes;
  openModal("confirmModal");
}
function closeConfirm(result) {
  closeModal("confirmModal");
  const cb = confirmCallback;
  confirmCallback = null;
  if (result && cb) cb();
}
function showTopicError() {
  const t = $("topik");
  t.focus();
  t.setAttribute("aria-invalid", "true");
  const e = $("topikError");
  if (e) { e.textContent = UI[mode].errTopic; e.hidden = false; }
}
function clearTopicError() {
  $("topik").removeAttribute("aria-invalid");
  const e = $("topikError");
  if (e) e.hidden = true;
}

function applyMode(m, force) {
  /* jangan buang editan guru tanpa peringatan (dialog in-page, bukan confirm native) */
  if (!force && m !== mode && currentRPP && docIsEdited()) {
    confirmDlg(UI[mode].confirmMode, () => applyMode(m, true));
    return;
  }
  mode = m;
  const u = UI[mode];
  document.querySelectorAll("[data-i18n]").forEach(n => {
    const k = n.dataset.i18n;
    if (u[k] !== undefined) n.textContent = u[k];
  });
  document.documentElement.lang = mode;
  document.title = mode === "en" ? "RPP AI: Lesson Plan Generator (Kurikulum Merdeka)" : "RPP AI: Generator Modul Ajar Kurikulum Merdeka";
  const heroImg = $("heroTeacher"); if (heroImg) heroImg.alt = u.heroAlt;
  $("topik").placeholder = u.topicPh;
  $("guru").placeholder = u.teacherPh;
  $("sekolah").placeholder = u.schoolPh;
  const subjects = mode === "en" ? Object.keys(SUBJECTS_EN) : Object.keys(SUBJECTS_ID);
  const curSubj = $("subject").value, curIdx = $("subject").selectedIndex;
  const map = mode === "en" ? SUBJECT_MAP_ID_EN : SUBJECT_MAP_EN_ID;
  $("subject").innerHTML = subjects.map(s => `<option>${s}</option>`).join("");
  if (subjects.includes(curSubj)) $("subject").value = curSubj;
  else if (map[curSubj] && subjects.includes(map[curSubj])) $("subject").value = map[curSubj];
  else $("subject").selectedIndex = Math.max(0, Math.min(curIdx || 0, subjects.length - 1));
  const curKelas = $("kelas").value || "7";
  $("kelas").innerHTML = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${mode === "en" ? "Grade " : "Kelas "}${i + 1}</option>`).join("");
  $("kelas").value = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].includes(curKelas) ? curKelas : "7";
  const curJp = $("jp").value || "2";
  $("jp").innerHTML = [1, 2, 3, 4].map(n => `<option value="${n}">${n} ${mode === "en" ? (n === 1 ? "period" : "periods") : "JP"}</option>`).join("");
  $("jp").value = ["1", "2", "3", "4"].includes(curJp) ? curJp : "2";
  const curSem = semNum($("semester").value);
  $("semester").innerHTML = `<option value="1">${u.sem1}</option><option value="2">${u.sem2}</option>`;
  $("semester").value = curSem;
  $("modeToggle").textContent = mode === "id" ? "🌐 English" : "🌐 Indonesia";
  renderHistory();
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
    kelas: $("kelas").value,
    topik: $("topik").value.trim(),
    jp: $("jp").value,
    semester: semNum($("semester").value),
    guru: $("guru").value.trim(),
    sekolah: $("sekolah").value.trim(),
    mode
  };
}
function runGenerate(input) {
  clearTopicError();
  currentInput = input;
  currentRPP = generateRPP(input, currentInput.mode || input.mode || mode);
  renderRPP(currentRPP);
}
function doGenerate() {
  const input = readForm();
  if (!input.topik) { showTopicError(); return; }
  /* dokumen lama yang sudah diedit tidak ditimpa tanpa izin */
  if (currentRPP && docIsEdited()) {
    confirmDlg(UI[mode].confirmNew, () => runGenerate(input));
    return;
  }
  runGenerate(input);
}
function loadSaved(i) {
  const h = loadHistory(), x = h[i];
  if (!x) return;
  if ((x.mode || "id") !== mode) applyMode(x.mode || "id", true);
  const KELAS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"];
  const JP = ["1", "2", "3", "4"];
  $("subject").value = x.subject;
  if ($("subject").selectedIndex < 0) $("subject").selectedIndex = 0;
  $("kelas").value = KELAS.includes(String(x.kelas)) ? String(x.kelas) : "7";
  $("topik").value = x.topik || "";
  $("jp").value = JP.includes(String(x.jp)) ? String(x.jp) : "2";
  $("semester").value = semNum(x.semester);
  $("guru").value = x.guru || "";
  $("sekolah").value = x.sekolah || "";
  currentInput = {
    subject: $("subject").value, kelas: $("kelas").value, topik: $("topik").value,
    jp: $("jp").value, semester: semNum(x.semester),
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
}
function deleteSaved(i) {
  if (!loadHistory()[i]) return;
  confirmDlg(UI[mode].confirmDelete, () => {
    /* baca ulang: indeks bisa bergeser kalau riwayat berubah */
    const h = loadHistory();
    h.splice(i, 1);
    saveHistory(h);
    renderHistory();
  });
}
function saveCurrent() {
  if (!currentInput) return;
  const doc = $("doc");
  const modeAtSave = mode;
  const entry = {
    ...currentInput,
    tanggal: new Date().toLocaleDateString(modeAtSave === "en" ? "en-US" : "id-ID"),
    /* simpan hasil yang sudah diedit guru, bukan hanya isian formulir */
    doc: doc ? doc.outerHTML : null
  };
  const h = loadHistory();
  /* satu RPP per topik/kelas/bahasa: simpan ulang menimpa versi lama */
  const same = e => e.subject === entry.subject && e.kelas === entry.kelas && e.topik === entry.topik && (e.mode || "id") === (entry.mode || "id");
  const at = h.findIndex(same);
  if (at >= 0) h.splice(at, 1);
  h.unshift(entry);
  const saved = saveHistory(h.slice(0, 20));
  renderHistory();
  if (!saved) {
    /* jangan bilang "Tersimpan" kalau peramban menolaknya */
    const note = document.querySelector(".toolbar .note");
    if (note) {
      note.textContent = UI[modeAtSave].saveFailed;
      setTimeout(() => { note.textContent = UI[mode].note; }, 5000);
    }
  }
  const btn = $("saveBtn");
  if (btn) {
    btn.textContent = saved ? UI[modeAtSave].saved : UI[modeAtSave].save;
    setTimeout(() => { btn.textContent = UI[mode].save; }, 1500);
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
    () => exportMsg(UI[mode].exportCopied),
    () => {
      const r = document.createRange(); r.selectNode(doc);
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      const copied = document.execCommand("copy");
      s.removeAllRanges();
      exportMsg(copied ? UI[mode].exportCopied : UI[mode].copyFailed);
    });
}
function exportDownload() { downloadMD(); exportMsg(UI[mode].exportDownloaded); }
/* di dalam iframe Muse, window.print() tidak jalan: tampilkan petunjuk Ctrl+P / ⌘+P */
function exportPrint() { exportMsg(UI[mode].exportPrintHint); }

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
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal("infoModal"); closeModal("exportModal"); closeConfirm(false); } });
  $("modeToggle").addEventListener("click", () => applyMode(mode === "id" ? "en" : "id"));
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
  $("copyBtn").addEventListener("click", openExport);
  $("dlBtn").addEventListener("click", openExport);
  $("printBtn").addEventListener("click", openExport);
  $("exportCopyBtn").addEventListener("click", exportCopy);
  $("exportDlBtn").addEventListener("click", exportDownload);
  $("exportPrintBtn").addEventListener("click", exportPrint);
  $("exportClose").addEventListener("click", closeExport);
  $("exportDoneBtn").addEventListener("click", closeExport);
  $("exportModal").addEventListener("click", e => { if (e.target === $("exportModal")) closeExport(); });
  $("confirmYes").addEventListener("click", () => closeConfirm(true));
  $("confirmNo").addEventListener("click", () => closeConfirm(false));
  $("confirmModal").addEventListener("click", e => { if (e.target === $("confirmModal")) closeConfirm(false); });
  $("sampleBtn").addEventListener("click", () => {
    if (mode === "en") {
      $("subject").value = "English Language Arts"; $("kelas").value = "7";
      $("topik").value = "Descriptive Text"; $("jp").value = "2"; $("semester").value = "1";
    } else {
      $("subject").value = "Bahasa Indonesia"; $("kelas").value = "7";
      $("topik").value = "Teks Deskripsi"; $("jp").value = "2"; $("semester").value = "1";
    }
    doGenerate();
  });
});
