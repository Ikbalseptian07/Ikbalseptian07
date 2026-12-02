// RPP AI — Generator Modul Ajar Kurikulum Merdeka.
// Draf otomatis dari basis pengetahuan terstruktur (tanpa API key): guru meninjau
// dan mengedit sebelum dipakai. Semua bagian hasil bisa diedit langsung di halaman.

const JP_MINUTES = { "1": 35, "2": 35, "3": 35, "4": 35, "5": 35, "6": 35, "7": 40, "8": 40, "9": 40, "10": 45, "11": 45, "12": 45 };
const PHASE_OF = k => (k <= 2 ? "A" : k <= 4 ? "B" : k <= 6 ? "C" : k <= 9 ? "D" : k === 10 ? "E" : "F");
const PHASE_NAME = { A: "Fase A (Kelas 1–2)", B: "Fase B (Kelas 3–4)", C: "Fase C (Kelas 5–6)", D: "Fase D (Kelas 7–9)", E: "Fase E (Kelas 10)", F: "Fase F (Kelas 11–12)" };

const SUBJECTS = {
  "Bahasa Indonesia": {
    cp: {
      SD: "Peserta didik mampu membaca dan memahami teks sederhana, menyampaikan gagasan secara lisan dan tulis dengan bahasa yang santun, serta menulis teks pendek dengan ejaan yang tepat.",
      SMP: "Peserta didik mampu memahami, menganalisis, dan mengevaluasi teks deskripsi, narasi, dan eksposisi; menyampaikan gagasan secara kritis; serta menulis teks dengan struktur dan kaidah bahasa yang tepat.",
      SMA: "Peserta didik mampu menganalisis dan mengevaluasi berbagai jenis teks secara kritis, mengapresiasi karya sastra, serta menghasilkan teks akademis dan kreatif yang komunikatif."
    },
    inti: [
      "Siswa membaca contoh teks tentang {topik}, lalu mengidentifikasi gagasan pokok dan gagasan pendukung pada setiap paragraf.",
      "Siswa berdiskusi kelompok: membandingkan dua contoh teks tentang {topik} dan menilai mana yang lebih efektif serta alasannya.",
      "Siswa menyusun kerangka tulisan tentang {topik} (pembuka – isi – penutup), lalu mengembangkan satu paragraf dengan kalimat topik yang jelas.",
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
      "Siswa mengerjakan latihan bertingkat tentang {topik} (mudah – sedang – menantang) dan memeriksa jawabannya dengan teman sebangku."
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

function generateRPP(input) {
  const { subject, kelas, topik, jp, semester, guru, sekolah } = input;
  const fase = PHASE_OF(Number(kelas));
  const sub = SUBJECTS[subject];
  const level = Number(kelas) <= 6 ? "SD" : Number(kelas) <= 9 ? "SMP" : "SMA";
  const menit = JP_MINUTES[kelas] * Number(jp);
  const seed = hash(topik + subject + kelas);
  const inti = sub.inti.map(a => a.replaceAll("{topik}", topik));
  const pendahuluan = pick(PENDAHULUAN, seed).replaceAll("{topik}", topik);
  const penutup = pick(PENUTUP, seed + 7).replaceAll("{topik}", topik);
  const ppp = [PPP[seed % 6], PPP[(seed + 2) % 6], PPP[(seed + 4) % 6]];
  const tp = [
    `Peserta didik mampu memahami konsep ${topik} dan menjelaskan dengan bahasa sendiri.`,
    `Peserta didik mampu menerapkan ${topik} untuk menyelesaikan masalah atau tugas yang diberikan.`,
    `Peserta didik mampu mengomunikasikan hasil belajar tentang ${topik} secara lisan dan/atau tertulis dengan percaya diri.`
  ];
  return {
    meta: { subject, kelas, fase, topik, jp, menit, semester, guru, sekolah, tanggal: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) },
    identitas: [
      ["Nama Sekolah", sekolah || "................................"],
      ["Mata Pelajaran", subject],
      ["Kelas / Fase", `Kelas ${kelas} / ${PHASE_NAME[fase]}`],
      ["Semester", semester],
      ["Alokasi Waktu", `${jp} JP x ${JP_MINUTES[kelas]} menit (${menit} menit)`],
      ["Materi / Topik", topik],
      ["Guru", guru || "................................"],
      ["Tanggal", new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })]
    ],
    cp: sub.cp[level],
    tp,
    atp: [
      `Pertemuan 1: Mengenal ${topik} — memahami konsep dasar dan contohnya.`,
      `Pertemuan 2: Mendalami ${topik} — berlatih dan berdiskusi dalam kelompok.`,
      `Pertemuan 3: Menerapkan ${topik} — mengerjakan tugas/proyek dan mempresentasikan hasilnya.`
    ],
    ppp,
    model: "Pembelajaran Berbasis Masalah (Problem Based Learning) dengan pendekatan berdiferensiasi — konten, proses, dan produk disesuaikan dengan kesiapan belajar siswa.",
    media: ["Papan tulis / proyektor", "Lembar Kerja Peserta Didik (LKPD) — lihat Lampiran", "Contoh teks/gambar/video tentang " + topik, "Buku paket " + subject + " kelas " + kelas],
    pendahuluan, inti, penutup,
    asesmen: sub.asesmen.replaceAll("{topik}", topik),
    diagnostik: [
      `Apa yang sudah kamu ketahui tentang ${topik}?`,
      `Pernahkah kamu menemukan ${topik} dalam kehidupan sehari-hari? Ceritakan.`,
      `Menurutmu, mengapa ${topik} penting untuk dipelajari?`
    ],
    rubrik: [
      ["Pemahaman konsep", "Belum memahami konsep " + topik, "Memahami sebagian konsep " + topik, "Memahami konsep " + topik + " dengan baik", "Memahami konsep " + topik + " secara mendalam dan bisa menjelaskan kepada orang lain"],
      ["Keterampilan", "Belum mampu menyelesaikan tugas", "Menyelesaikan tugas dengan banyak bantuan", "Menyelesaikan tugas secara mandiri", "Menyelesaikan tugas secara mandiri dan kreatif"],
      ["Sikap & partisipasi", "Pasif, tidak terlibat", "Terlibat jika diminta", "Aktif berpartisipasi dan bekerja sama", "Aktif, inisiatif, dan membantu teman"]
    ],
    lkpd: [
      `Amati contoh tentang ${topik} yang diberikan guru, lalu tuliskan 3 hal penting yang kamu temukan.`,
      `Diskusikan dengan teman sebangkumu: apa tantangan dalam memahami ${topik} dan bagaimana cara mengatasinya?`,
      `Kerjakan tugas tentang ${topik} secara mandiri, lalu tukarkan dengan teman untuk saling memeriksa.`,
      `Tuliskan satu pertanyaan tentang ${topik} yang masih membuatmu penasaran.`
    ],
    soal: [
      { q: `Manakah pernyataan yang paling tepat tentang ${topik}?`, opts: [`${topik} hanya dipelajari di sekolah dan tidak ada kaitannya dengan kehidupan sehari-hari.`, `${topik} dapat dipahami melalui contoh, latihan, dan penerapannya dalam situasi nyata.`, `${topik} tidak perlu dipelajari karena sudah dikuasai sejak lahir.`, `${topik} hanya penting bagi siswa yang ingin menjadi guru.`], key: 1 },
      { q: `Jika kamu diminta menjelaskan ${topik} kepada temanmu, langkah pertama yang paling tepat adalah …`, opts: ["Langsung memberi jawaban tanpa penjelasan.", "Menjelaskan dengan contoh yang dekat dengan pengalaman teman.", "Menyuruh teman membaca buku sendiri.", "Mengatakan bahwa topik itu terlalu sulit."], key: 1 },
      { q: `Contoh penerapan ${topik} dalam kehidupan sehari-hari adalah …`, opts: ["Mengabaikan masalah yang berkaitan dengan topik tersebut.", "Menggunakan pemahaman tentang topik tersebut untuk mengambil keputusan.", "Menghafal definisi tanpa memahami maknanya.", "Menunggu orang lain menjelaskan setiap saat."], key: 1 }
    ]
  };
}

/* ---------- rendering ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function renderRPP(rpp) {
  const m = rpp.meta;
  const rows = rpp.identitas.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("");
  const rubrikRows = rpp.rubrik.map(r =>
    `<tr><td><strong>${esc(r[0])}</strong></td>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
  const soalHtml = rpp.soal.map((s, i) => `
    <div class="soal"><p><strong>${i + 1}. ${esc(s.q)}</strong></p>
    <ol type="a">${s.opts.map((o, j) => `<li${j === s.key ? ' class="key"' : ""}>${esc(o)}</li>`).join("")}</ol>
    <p class="kunci">Kunci: ${"abcd"[s.key]} — ${esc(s.opts[s.key])}</p></div>`).join("");
  $("output").innerHTML = `
  <div class="doc" id="doc">
    <div class="doc-head" contenteditable="true">
      <h2>MODUL AJAR</h2>
      <p><strong>${esc(m.subject)} — ${esc(m.topik)}</strong><br>Kelas ${esc(m.kelas)} / ${esc(PHASE_NAME[m.fase])} · Semester ${esc(m.semester)} · ${esc(m.jp)} JP</p>
    </div>
    <section><h3>A. Identitas</h3><table class="identitas">${rows}</table></section>
    <section contenteditable="true"><h3>B. Capaian Pembelajaran (CP)</h3><p>${esc(rpp.cp)}</p></section>
    <section contenteditable="true"><h3>C. Tujuan Pembelajaran (TP)</h3><ol>${rpp.tp.map(t => `<li>${esc(t)}</li>`).join("")}</ol></section>
    <section contenteditable="true"><h3>D. Alur Tujuan Pembelajaran (ATP)</h3><ol>${rpp.atp.map(t => `<li>${esc(t)}</li>`).join("")}</ol></section>
    <section contenteditable="true"><h3>E. Profil Pelajar Pancasila</h3><ul>${rpp.ppp.map(p => `<li>${esc(p)}</li>`).join("")}</ul></section>
    <section contenteditable="true"><h3>F. Model &amp; Metode Pembelajaran</h3><p>${esc(rpp.model)}</p>
    <p><strong>Media &amp; Sumber Belajar:</strong></p><ul>${rpp.media.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>
    <section contenteditable="true"><h3>G. Langkah-Langkah Pembelajaran (${esc(m.menit)} menit)</h3>
      <p><strong>1. Pendahuluan (±10 menit)</strong></p><p>${esc(rpp.pendahuluan)}</p>
      <p><strong>2. Kegiatan Inti (±${esc(m.menit - 20)} menit)</strong></p><ol>${rpp.inti.map(a => `<li>${esc(a)}</li>`).join("")}</ol>
      <p><strong>3. Penutup (±10 menit)</strong></p><p>${esc(rpp.penutup)}</p></section>
    <section contenteditable="true"><h3>H. Asesmen</h3><p>${esc(rpp.asesmen)}</p>
      <p><strong>Asesmen Diagnostik (awal pembelajaran):</strong></p><ol>${rpp.diagnostik.map(d => `<li>${esc(d)}</li>`).join("")}</ol>
      <p><strong>Rubrik Penilaian</strong></p>
      <table class="rubrik"><tr><th>Aspek</th><th>1 — Belum Berkembang</th><th>2 — Mulai Berkembang</th><th>3 — Berkembang Sesuai Harapan</th><th>4 — Sangat Berkembang</th></tr>${rubrikRows}</table></section>
    <section contenteditable="true"><h3>I. Lampiran 1 — LKPD</h3><ol>${rpp.lkpd.map(l => `<li>${esc(l)}</li>`).join("")}</ol></section>
    <section contenteditable="true"><h3>J. Lampiran 2 — Soal &amp; Kunci Jawaban</h3>${soalHtml}</section>
    <section contenteditable="true"><h3>K. Refleksi</h3>
      <p><strong>Refleksi Guru:</strong> Apa yang berjalan baik dalam pembelajaran hari ini? Bagian mana yang perlu diperbaiki pada pertemuan berikutnya?</p>
      <p><strong>Refleksi Siswa:</strong> Apa satu hal baru yang kamu pelajari tentang ${esc(m.topik)} hari ini? Apa yang masih membuatmu penasaran?</p></section>
    <p class="doc-foot">Dibuat dengan RPP AI — draf otomatis, guru meninjau dan menyesuaikan sebelum digunakan.</p>
  </div>`;
  $("toolbar").hidden = false;
  $("output").scrollIntoView({ behavior: "smooth" });
}

/* ---------- history ---------- */
function loadHistory() { try { return JSON.parse(localStorage.getItem("rpp_history") || "[]"); } catch { return []; } }
function saveHistory(h) { localStorage.setItem("rpp_history", JSON.stringify(h)); }
function renderHistory() {
  const h = loadHistory();
  $("historyList").innerHTML = h.length ? h.map((x, i) =>
    `<div class="hist-row"><div><strong>${esc(x.topik)}</strong><span class="muted"> · ${esc(x.subject)} · Kelas ${esc(x.kelas)} · ${esc(x.tanggal)}</span></div>
    <button class="btn btn-ghost" onclick="loadSaved(${i})">Buka</button>
    <button class="btn btn-ghost" onclick="deleteSaved(${i})">Hapus</button></div>`).join("")
    : `<p class="empty">Belum ada RPP tersimpan. Buat satu, lalu tekan "Simpan".</p>`;
}

/* ---------- actions ---------- */
let currentInput = null, currentRPP = null;

function doGenerate() {
  const input = {
    subject: $("subject").value,
    kelas: $("kelas").value,
    topik: $("topik").value.trim(),
    jp: $("jp").value,
    semester: $("semester").value,
    guru: $("guru").value.trim(),
    sekolah: $("sekolah").value.trim()
  };
  if (!input.topik) { $("topik").focus(); $("topik").placeholder = "Tulis topiknya dulu, misal: Teks Deskripsi"; return; }
  currentInput = input;
  currentRPP = generateRPP(input);
  renderRPP(currentRPP);
}
function loadSaved(i) {
  const h = loadHistory(), x = h[i];
  if (!x) return;
  $("subject").value = x.subject; $("kelas").value = x.kelas; $("topik").value = x.topik;
  $("jp").value = x.jp; $("semester").value = x.semester; $("guru").value = x.guru || ""; $("sekolah").value = x.sekolah || "";
  currentInput = x; currentRPP = generateRPP(x); renderRPP(currentRPP);
}
function deleteSaved(i) { const h = loadHistory(); h.splice(i, 1); saveHistory(h); renderHistory(); }
function saveCurrent() {
  if (!currentInput) return;
  const h = loadHistory();
  h.unshift({ ...currentInput, tanggal: new Date().toLocaleDateString("id-ID") });
  saveHistory(h.slice(0, 20)); renderHistory();
  $("saveBtn").textContent = "Tersimpan ✓"; setTimeout(() => $("saveBtn").textContent = "Simpan", 1500);
}
function docToMarkdown() {
  const doc = $("doc");
  let md = `# MODUL AJAR\n\n## ${currentInput.subject} — ${currentInput.topik}\nKelas ${currentInput.kelas} · Semester ${currentInput.semester} · ${currentInput.jp} JP\n\n`;
  doc.querySelectorAll("section").forEach(s => {
    const h = s.querySelector("h3");
    md += `## ${h ? h.textContent : ""}\n\n`;
    s.querySelectorAll("p, li, tr").forEach(n => {
      const t = n.textContent.trim();
      if (!t) return;
      if (n.tagName === "LI") md += `- ${t}\n`;
      else if (n.tagName === "TR") md += `| ${[...n.children].map(c => c.textContent.trim()).join(" | ")} |\n`;
      else md += `${t}\n\n`;
    });
    md += "\n";
  });
  return md;
}
function downloadMD() {
  if (!currentRPP) return;
  const blob = new Blob([docToMarkdown()], { type: "text/markdown;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `RPP-${currentInput.subject}-${currentInput.topik}`.replace(/[^\w\-]+/g, "-") + ".md";
  a.click();
  URL.revokeObjectURL(a.href);
}
function copyDoc() {
  const t = $("doc").innerText;
  (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(
    () => { $("copyBtn").textContent = "Tersalin ✓"; setTimeout(() => $("copyBtn").textContent = "Salin", 1500); },
    () => { const r = document.createRange(); r.selectNode($("doc")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand("copy"); s.removeAllRanges(); });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHistory();
  $("genBtn").addEventListener("click", doGenerate);
  $("topik").addEventListener("keydown", e => { if (e.key === "Enter") doGenerate(); });
  $("saveBtn").addEventListener("click", saveCurrent);
  $("dlBtn").addEventListener("click", downloadMD);
  $("copyBtn").addEventListener("click", copyDoc);
  $("printBtn").addEventListener("click", () => window.print());
  $("sampleBtn").addEventListener("click", () => {
    $("subject").value = "Bahasa Indonesia"; $("kelas").value = "7";
    $("topik").value = "Teks Deskripsi"; $("jp").value = "2"; $("semester").value = "Ganjil";
    doGenerate();
  });
});
