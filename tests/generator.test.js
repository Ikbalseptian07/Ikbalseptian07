// Test generator RPP AI tanpa DOM (dijalankan di CI: node tests/generator.test.js)
const assert = require("node:assert/strict");
const { generateRPP, semNum, PHASE_OF } = require("../app.js");

let passed = 0;
function check(name, fn) {
  try {
    fn();
    passed++;
  } catch (err) {
    console.error(`GAGAL: ${name}`);
    throw err;
  }
}
const has = (list, text) => list.every(item => item.includes(text));

/* ---------- mode Indonesia: SMP kelas 7, Teks Deskripsi, 2 JP ---------- */
const id = generateRPP({
  subject: "Bahasa Indonesia", kelas: "7", topik: "Teks Deskripsi", jp: "2",
  semester: "1", guru: "Ikbal Septian", sekolah: "SMP Negeri 1 Baturaja", mode: "id"
}, "id");

check("ID: fase D dan 80 menit (2 JP x 40 menit)", () => {
  assert.equal(id.meta.fase, "D");
  assert.equal(id.meta.menit, 80);
  assert.equal(id.meta.kelas, "7");
  assert.equal(id.meta.jp, 2);
});

check("ID: identitas lengkap 8 baris", () => {
  assert.equal(id.identitas.length, 8);
  const map = Object.fromEntries(id.identitas);
  assert.equal(map["Semester"], "Ganjil");
  assert.equal(map["Materi / Topik"], "Teks Deskripsi");
  assert.equal(map["Alokasi Waktu"], "2 JP x 40 menit (80 menit)");
  assert.match(map["Kelas / Fase"], /Fase D/);
});

check("ID: CP, TP, ATP, PPP, model, media, langkah", () => {
  assert.ok(id.cp.length > 40, "CP kosong");
  assert.equal(id.tp.length, 3);
  assert.equal(id.atp.length, 3);
  assert.ok(has(id.tp, "Teks Deskripsi"), "TP tidak menyebut topik");
  assert.ok(has(id.atp, "Teks Deskripsi"), "ATP tidak menyebut topik");
  assert.equal(id.ppp.length, 3);
  id.ppp.forEach(p => assert.ok(typeof p === "string" && p.length > 3, "profil Pancasila kosong"));
  assert.ok(id.model.length > 20);
  assert.equal(id.media.length, 4);
  assert.ok(id.pendahuluan.includes("Teks Deskripsi"));
  assert.ok(id.penutup.length > 20);
});

check("ID: kegiatan inti memakai topik", () => {
  assert.equal(id.inti.length, 4);
  assert.ok(has(id.inti, "Teks Deskripsi"), "ada langkah inti tanpa topik");
});

check("ID: asesmen, rubrik 4 level, LKPD, soal + kunci", () => {
  assert.ok(id.asesmen.includes("Teks Deskripsi"));
  assert.equal(id.diagnostik.length, 3);
  assert.equal(id.rubrik.length, 3);
  id.rubrik.forEach(row => assert.equal(row.length, 5, "rubrik harus 5 kolom"));
  assert.equal(id.lkpd.length, 4);
  assert.ok(has(id.lkpd, "Teks Deskripsi"));
  assert.equal(id.soal.length, 3);
  id.soal.forEach(s => {
    assert.equal(s.opts.length, 4);
    assert.ok(s.q.includes("Teks Deskripsi"));
    assert.ok(Number.isInteger(s.key) && s.key >= 0 && s.key <= 3);
  });
});

/* ---------- mode Global (English): grade 7, Descriptive Text, 2 periods ---------- */
const en = generateRPP({
  subject: "English Language Arts", kelas: "7", topik: "Descriptive Text", jp: "2",
  semester: "1", guru: "", sekolah: "", mode: "en"
}, "en");

check("EN: Stage D dan 90 menit (2 x 45 min)", () => {
  assert.equal(en.meta.fase, "D");
  assert.equal(en.meta.menit, 90);
  assert.equal(en.meta.mode, "en");
  assert.equal(en.meta.jp, 2);
});

check("EN: identitas, CP, kegiatan, asesmen", () => {
  const map = Object.fromEntries(en.identitas);
  assert.equal(map["Kelas / Fase"], "Grade 7 / Stage D (Grades 7-9)");
  assert.equal(map["Alokasi Waktu"], "2 periods x 45 min (90 min)");
  assert.match(map["Semester"], /Semester 1/);
  assert.ok(en.cp.length > 40);
  assert.equal(en.inti.length, 4);
  assert.ok(has(en.inti, "Descriptive Text"));
  assert.equal(en.lkpd.length, 4);
  assert.ok(has(en.lkpd, "Descriptive Text"));
  assert.ok(en.asesmen.includes("Descriptive Text"));
  assert.equal(en.soal.length, 3);
});

/* ---------- ketahanan: data lama / input aneh tidak boleh membuat crash ---------- */
check("input aneh tidak crash dan tetap menghasilkan dokumen", () => {
  const odd = generateRPP({
    subject: "Biologi", kelas: "0", topik: "Sel", jp: "9",
    semester: "Genap", guru: "", sekolah: "", mode: "id"
  }, "id");
  assert.equal(odd.meta.subject, "Bahasa Indonesia", "subjek tak dikenal harus jatuh ke subjek pertama");
  assert.equal(odd.meta.kelas, "7");
  assert.equal(odd.meta.fase, "D");
  assert.equal(odd.meta.jp, 4);
  assert.equal(odd.meta.menit, 160);
  assert.equal(Object.fromEntries(odd.identitas)["Semester"], "Genap");
});

check("semester lama (label) tetap terbaca", () => {
  assert.equal(semNum("Genap"), "2");
  assert.equal(semNum("Semester 2"), "2");
  assert.equal(semNum("2"), "2");
  assert.equal(semNum("1"), "1");
  assert.equal(semNum(undefined), "1");
  assert.equal(PHASE_OF(7), "D");
});

console.log(`OK: ${passed} pemeriksaan lulus`);
