# Akses Area

Find the right room or area, book it in seconds, and walk in with a personal access code.

Built for **SLAY HACKS 2026** — a global AI hackathon (7 Nov – 7 Dec 2026).

## The problem

Finding a room is slow: you scroll listings, message owners, wait for replies, and still
don't know if the place fits your people, your budget, or your gear. Small teams, creators
and event organisers lose hours before the meeting even starts.

## The solution

Akses Area matches you with meeting rooms, coworking desks, studios and halls, then gives
you a personal access code to get in:

1. **Describe or browse** — tell the AI Finder what you need in plain words
   ("meeting room for 8 people, budget 200 ribu, needs a projector"), or filter by
   type, capacity, price and facilities.
2. **Book in seconds** — pick a date, time and duration. The price is shown up front.
3. **Walk in with your code** — every booking comes with a personal access code
   (`AA-XXXXXX`) and an access pass. Show it at the door and the area is yours.

## AI implementation

The AI Finder is a client-side recommendation engine (`app.js`):

- **Understanding** — it parses the request with pattern matching: headcount
  ("8 people"), budget ("200 ribu", "Rp 500.000", "1 juta"), area type
  (meeting / coworking / studio / podcast / event / classroom / outdoor) and
  facilities (projector, Wi-Fi, coffee, sound, parking, ...).
- **Scoring** — every area gets a match score: +40 for the right type, up to +30 for
  fitting the headcount, +20 for staying in budget, +10 per matched facility,
  plus its rating. Results are ranked with a plain-language reason for each pick
  ("fits 8 people", "Rp150.000/hour is within your budget").
- No API key and no server: the whole thing runs in the browser, so the demo works
  anywhere, including offline after first load.

## Demo

- Live demo (GitHub Pages): https://ikbalseptian07.github.io/ — enable Pages in the
  repo settings (Deploy from branch: `main`, folder: `/ (root)`) if the link is not live yet.
- Run locally: open `index.html` in any browser, or `python3 -m http.server` in this folder.

## Tech

- Plain HTML + CSS + JavaScript. No framework, no build step, no backend.
- Bookings are stored in `localStorage` (`aa_bookings`).
- Prices are sample rates in Indonesian Rupiah (IDR) for demonstration.

## Files

- `index.html` — page structure
- `styles.css` — styling
- `app.js` — area catalogue, filters, AI Finder, booking + access codes

## License

MIT.
