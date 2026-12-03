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
client-side — no API key, no server, works offline after first load:

- **Understanding** — maps grade → phase (A–F) and subject → the matching Capaian
  Pembelajaran, time allocation (35/40/45 min per JP by level), and a
  subject-specific activity bank.
- **Generation** — assembles the document from pedagogically structured templates:
  objectives derived from the topic, activities that weave the topic into each
  step, diagnostic questions, a rubric with four developmental levels, an LKPD,
  and topic-framed quiz items with keys. A seeded pick varies the opening/closing
  per topic so repeated generations don't read identical.
- **Teacher-in-the-loop** — `contenteditable` sections, save-to-history
  (localStorage), copy/download/print. The interface makes clear this is a draft
  the teacher reviews.

Upgrade path: plug a free Gemini API key into the generator to replace template
assembly with live LLM drafting while keeping the same structure, validation, and
teacher review flow.

## Demo

- **Two modes**: *Indonesia (Kurikulum Merdeka)* — Modul Ajar in Indonesian with CP/TP/ATP,
  Profil Pelajar Pancasila, and LKPD; and *Global (English)* — a lesson plan in English
  with learning standards, objectives, procedure, assessment, rubric, worksheet, and
  quiz, using 45-minute periods. Switch with the toggle at the top of the form.
- Live demo (GitHub Pages): https://ikbalseptian07.github.io/ — enable Pages in the
  repo settings (Deploy from branch: `main`, folder: `/ (root)`) if the link is not live yet.
- Run locally: open `index.html` in any browser, or `python3 -m http.server` in this folder.
- Try: Bahasa Indonesia, Kelas 7, topik "Teks Deskripsi", 2 JP — or press "Coba contoh".

## Tech

- Plain HTML + CSS + JavaScript. No framework, no build step, no backend.
- History stored in `localStorage` (`rpp_history`), including the teacher's edits.
- The single-file build (`rpp-ai.html`) inlines `styles.css` and `app.js`; after
  editing any of them, keep the two builds identical.

## Test

```bash
node --check app.js          # sintaks
node tests/generator.test.js  # generator mode Indonesia + Global, tanpa DOM
node tools/check-single.js    # rpp-ai.html harus sama dengan versi multi-file
node tools/build-single.js    # rebuild rpp-ai.html dari styles.css + app.js
```

CI (`.github/workflows/ci.yml`) menjalankan ketiganya di setiap push dan pull request.

## Files

- `index.html` — page structure
- `styles.css` — styling
- `app.js` — subject knowledge base, generator, rendering, history
- `rpp-ai.html` — single-file build (CSS + JS inlined) for easy sharing

## License

MIT.
