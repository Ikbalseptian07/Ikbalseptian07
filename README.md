# RPP AI — Generator Modul Ajar Kurikulum Merdeka

Ketik mata pelajaran, kelas, dan topik — dapatkan Modul Ajar lengkap yang siap diedit guru.

Built for **SLAY HACKS 2026** — a global AI hackathon (7 Nov – 7 Dec 2026).

## The problem

Indonesian teachers spend hours every week on lesson-plan administration. One good
Modul Ajar (RPP) takes 1–3 hours: learning outcomes (CP), objectives (TP), learning
flow (ATP), lesson steps, assessments, rubrics, worksheets (LKPD), and answer keys —
per topic, per class, per semester. On top of that come semester programs, grade
criteria (KKTP), teaching journals, and grade analysis, all due for accreditation and
supervision. The result: teachers write plans late at night, in a rush, or copy
someone else's — even though the plan determines the quality of the teaching.

## The solution

RPP AI drafts the whole Modul Ajar in seconds, and the teacher stays in control:

1. **Fill in the need** — subject, grade, topic, time allocation, semester.
2. **Draft appears** — CP, TP, ATP, Profil Pelajar Pancasila, model & methods,
   media, lesson steps (Pendahuluan–Inti–Penutup with time splits), assessment
   (diagnostic, formative, summative), a 4-level rubric, LKPD, and quiz questions
   with answer keys.
3. **Teacher decides** — every section is editable in place; save, copy, download
   (.md), or print to PDF. AI drafts, the teacher approves.

## AI implementation

The generator (`app.js`) is a structured knowledge-based engine that runs fully
client-side — no API key, no server. It works offline after the first load
when served over http(s) (the app shell is cached by a service worker); the
single-file `rpp-ai.html` works fully offline by itself; Google Fonts falls
back to system fonts when offline:

- **Understanding** — maps grade → phase (A–F) and subject → the matching Capaian
  Pembelajaran, time allocation (35/40/45 min per JP by level), and a
  subject-specific activity bank.
- **Generation** — assembles the document from pedagogically structured templates:
  objectives derived from the topic, activities that weave the topic into each
  step, diagnostic questions, a rubric with four developmental levels, an LKPD,
  and topic-framed quiz items with keys. A seeded pick varies the opening/closing
  per topic so repeated generations don't read identical.
- **Teacher-in-the-loop** — `contenteditable` sections, save-to-history
  (localStorage), copy/download/print. History saves the full document HTML,
  including the teacher's edits. The interface makes clear this is a draft
  the teacher reviews.

Upgrade path: plug a free Gemini API key into the generator to replace template
assembly with live LLM drafting while keeping the same structure, validation, and
teacher review flow.

## Demo

- **Two modes**: *Indonesia (Kurikulum Merdeka)* — Modul Ajar in Indonesian with CP/TP/ATP,
  Profil Pelajar Pancasila, and LKPD; and *Global (English)* — a lesson plan in English
  with learning standards, objectives, procedure, assessment, rubric, worksheet, and
  quiz, using 45-minute periods. Switch with the toggle at the top of the form.
- **17 countries** — the "Negara" dropdown generates the lesson plan in that country's
  own authentic format (not one generic template with translated headings): USA (Madeline
  Hunter Lesson Plan, CCSS), Russia (Технологическая карта урока, FGOS, UUD table),
  Germany (Unterrichtsentwurf: Sachanalyse + Verlaufsplan), France (Fiche de préparation:
  Déroulement table, institutionnalisation), Malaysia (RPH: DSKP + Refleksi with
  pemulihan/pengukuhan/pengayaan), Thailand (แผนการจัดการเรียนรู้), Japan (学習指導案:
  単元観/生徒観/指導観 + 本時案), Australia (AC v9.0: Learning Intention + Success
  Criteria), Vietnam (Kế hoạch bài dạy: 4 fixed sub-parts per activity + product),
  Cambodia (SEAMEO example — official MoEYS form not verified), China (教案:
  板书设计 + layered homework), Ukraine (Конспект уроку, НУШ), Poland (Konspekt
  lekcji: NaCoBeZU + bilet wyjścia), South Korea (수업 지도안: 단원의 개관 + 본시 전개),
  Saudi Arabia (تحضير الدرس + Madrasati fields, RTL), Palestine (دليل المعلم —
  نموذج درس مقترح, 2018 guide), and North Korea — **no fabricated format**: shows an
  explicit "not verifiable" notice with verified system context plus a clearly labelled
  UNESCO IBE universal competency template. Each country document carries an honest
  note about its governing standard, verification status, and draft language
  (activity text is an English draft — Indonesian for Malaysia — to adapt locally).
  Sources: `~/workspace/research_notes/lesson-plan-formats-4-countries-20261204-1357/`.
  Key research finding: no country has one nationally mandated blank form — the
  binding element is always the curriculum/standards.

## Per-country UI language + learning models (i18n, Dec 2026)

- Choosing a country switches the **whole app** to that country's main language:
  all labels, placeholders, buttons, hero, export modal, history, and status
  messages (`UIL` table in `app.js`, applied by `applyUILanguage(code)`). The
  generated document is also fully in that language (`DOC_STR` draft text:
  objectives, opening/closing, assessment, diagnostics, media). User-entered
  content (subject/topic/teacher/school) stays as typed.
- 17 languages: Indonesian, English (US + Australia, with Australian spelling),
  Russian, German, French, Malay, Thai, Japanese, Vietnamese, Khmer, Mandarin,
  Ukrainian, Polish, Korean, Arabic (Saudi + Palestine). **Khmer is a partial
  fallback**: short labels are Khmer; long texts (hero, info modal, step texts,
  confirm messages, footer, print hint) are honestly English, marked
  `/* FALLBACK EN */` in the source. The Cambodia document itself is in English
  (the verified SEAMEO example language).
- The ID-EN toggle only applies when country = Indonesia; for other countries it
  is disabled with a short explanation (`#langNote`). Saudi Arabia and Palestine
  switch the form to RTL as well as the document.
- **Learning models follow the country** (`COUNTRY_MODELS` in `app.js`): the
  model dropdown and the model section in the document use each country's own
  local model names, descriptions, and phases — e.g. US Gold Standard PBL
  (Buck Institute / PBLWorks), German Projektunterricht (Peterssen phases),
  French démarche d'investigation (official science programmes), Japanese
  課題解決型学習 / 探究的な学習 (Course of Study), Russian проблемное обучение
  (Makhmutov / FGOS), Chinese 问题导向学习 / 探究式学习 (2022 curriculum
  standards), Thai 5E + GPAAS (OBEC). **North Korea has no verified model** —
  the model dropdown is disabled with a single "no verified model" option, and
  the document keeps the Korean "format not verifiable" notice + verified
  context + a clearly labelled UNESCO IBE competency template (NOT a North
  Korean format). **Cambodia's model names are English** (SEAMEO example is
  English — nearest verified equivalent, labelled as such).
- Dialogs: native `confirm()` is replaced by an in-page dialog (`confirmDlg`);
  the Print button shows an in-page Ctrl+P/Cmd+P → Save as PDF hint and never
  calls `window.print()`. Both are kept in the single-file build.
- "Coba contoh" still loads the Indonesian example and resets the country to
  Indonesia. Save/history/draft restore/.md download/.docx export still work.
- Rebuild: `node build-single.mjs` (then `node build-single.mjs --check`).
- Verify: `node ~/workspace/makefun/browser-tools/rpp-i18n-verify.mjs`
  (78 checks, incl. screenshots in /tmp) and
  `node ~/workspace/makefun/browser-tools/rpp-country-verify.mjs` (54 checks).
- Live demo (GitHub Pages): https://ikbalseptian07.github.io/Ikbalseptian07/
- Run locally: open `index.html` in any browser, or `python3 -m http.server` in this folder.
- Try: Bahasa Indonesia, Kelas 7, topik "Teks Deskripsi", 2 JP — or press "Coba contoh".

## Tech

- Plain HTML + CSS + JavaScript. No framework, no build step, no backend.
- History stored in `localStorage` (`rpp_history`); session drafts in
  `rpp_draft`. PWA: `manifest.json` + `sw.js` (offline after first load).

## Files

- `index.html` — page structure
- `styles.css` — styling
- `app.js` — subject knowledge base, generator, rendering, history
- `rpp-ai.html` — single-file build (CSS + JS inlined) for easy sharing
- `manifest.json` + `sw.js` — PWA manifest and service worker (offline shell)
- `favicon.png` + `apple-touch-icon.png` — site icon and PWA icon (generated)

## License

MIT.
