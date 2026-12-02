// Akses Area — find, book, and access rooms & areas.
// Pure client-side app. No backend, no API keys. Bookings live in localStorage.

const AREAS = [
  { id: "merdeka", name: "Ruang Rapat Merdeka", type: "Meeting Room", location: "Jakarta Pusat", capacity: 10, price: 150000, rating: 4.9, facilities: ["projector", "whiteboard", "wifi", "coffee"], gradient: "linear-gradient(135deg,#6366f1,#8b5cf6)", blurb: "Bright meeting room with a long table, ideal for team syncs and client pitches." },
  { id: "sudirman", name: "Coworking Sudirman Desk", type: "Coworking", location: "Jakarta Selatan", capacity: 20, price: 50000, rating: 4.8, facilities: ["wifi", "coffee", "printer"], gradient: "linear-gradient(135deg,#0ea5e9,#22d3ee)", blurb: "Open hot-desk floor with fast wifi, bottomless coffee and a quiet focus corner." },
  { id: "kemang", name: "Studio Kreatif Kemang", type: "Photo Studio", location: "Jakarta Selatan", capacity: 6, price: 250000, rating: 4.9, facilities: ["lighting", "backdrop", "wifi"], gradient: "linear-gradient(135deg,#f59e0b,#f97316)", blurb: "Daylight studio with full lighting kit and backdrops for shoots and content days." },
  { id: "bandung-hall", name: "Aula Serbaguna Bandung", type: "Event Hall", location: "Bandung", capacity: 100, price: 500000, rating: 4.7, facilities: ["stage", "sound", "wifi", "parking"], gradient: "linear-gradient(135deg,#10b981,#34d399)", blurb: "Big multipurpose hall for seminars, weddings and community gatherings." },
  { id: "senopati-pod", name: "Podcast Room Senopati", type: "Podcast Studio", location: "Jakarta Selatan", capacity: 4, price: 200000, rating: 5.0, facilities: ["mics", "mixer", "soundproof", "wifi"], gradient: "linear-gradient(135deg,#ec4899,#a855f7)", blurb: "Soundproofed podcast room with 4 mics, a mixer and an engineer on call." },
  { id: "menteng-class", name: "Ruang Kelas Menteng", type: "Classroom", location: "Jakarta Pusat", capacity: 25, price: 180000, rating: 4.8, facilities: ["projector", "whiteboard", "wifi"], gradient: "linear-gradient(135deg,#14b8a6,#06b6d4)", blurb: "Classroom setup for workshops and training, seats 25 with full AV." },
  { id: "cikini-roof", name: "Rooftop Garden Cikini", type: "Outdoor Space", location: "Jakarta Pusat", capacity: 30, price: 300000, rating: 4.9, facilities: ["outdoor", "wifi", "catering"], gradient: "linear-gradient(135deg,#84cc16,#22c55e)", blurb: "Garden rooftop for sunset meetups, small launches and open-air classes." },
  { id: "tebet-small", name: "Meeting Room Kecil Tebet", type: "Meeting Room", location: "Jakarta Selatan", capacity: 4, price: 100000, rating: 4.6, facilities: ["wifi", "whiteboard", "coffee"], gradient: "linear-gradient(135deg,#64748b,#94a3b8)", blurb: "Small huddle room for 1-on-1s and quick calls, the cheapest room in town." },
  { id: "dago-cowork", name: "Coworking Space Dago", type: "Coworking", location: "Bandung", capacity: 15, price: 60000, rating: 4.7, facilities: ["wifi", "coffee", "printer", "meeting pod"], gradient: "linear-gradient(135deg,#f43f5e,#fb7185)", blurb: "Cosy Bandung coworking with a meeting pod, garden view and great coffee." },
];

const FACILITY_LABELS = { projector: "Projector", whiteboard: "Whiteboard", wifi: "Wi-Fi", coffee: "Coffee", printer: "Printer", lighting: "Lighting", backdrop: "Backdrop", stage: "Stage", sound: "Sound system", parking: "Parking", mics: "Mics", mixer: "Mixer", soundproof: "Soundproof", outdoor: "Outdoor", catering: "Catering", "meeting pod": "Meeting pod" };

const state = { type: "All", capacity: 0, maxPrice: 1000000, facilities: new Set(), bookings: loadBookings() };

function loadBookings() {
  try { return JSON.parse(localStorage.getItem("aa_bookings") || "[]"); } catch { return []; }
}
function saveBookings() { localStorage.setItem("aa_bookings", JSON.stringify(state.bookings)); }

const rp = n => "Rp" + n.toLocaleString("id-ID");
const el = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- catalogue ---------- */
function areaCard(a) {
  return `<article class="card">
    <div class="card-visual" style="background:${a.gradient}">
      <span class="card-type">${a.type}</span>
      <span class="card-rating">&#9733; ${a.rating.toFixed(1)}</span>
    </div>
    <div class="card-body">
      <h3>${a.name}</h3>
      <p class="card-loc">${a.location} &middot; up to ${a.capacity} people</p>
      <p class="card-blurb">${a.blurb}</p>
      <div class="tags">${a.facilities.map(f => `<span class="tag">${FACILITY_LABELS[f] || f}</span>`).join("")}</div>
      <div class="card-foot">
        <div><span class="price">${rp(a.price)}</span><span class="per">/hour</span></div>
        <button class="btn btn-primary" onclick="openBooking('${a.id}')">Book</button>
      </div>
    </div>
  </article>`;
}

function renderAreas() {
  const list = AREAS.filter(a =>
    (state.type === "All" || a.type === state.type) &&
    a.capacity >= state.capacity &&
    a.price <= state.maxPrice &&
    [...state.facilities].every(f => a.facilities.includes(f))
  );
  el("areaGrid").innerHTML = list.length
    ? list.map(areaCard).join("")
    : `<p class="empty">No areas match those filters. Try widening the price or capacity.</p>`;
  el("resultCount").textContent = list.length + (list.length === 1 ? " area" : " areas");
}

/* ---------- filters ---------- */
function initFilters() {
  const types = ["All", ...new Set(AREAS.map(a => a.type))];
  el("typeChips").innerHTML = types.map(t =>
    `<button class="chip${t === state.type ? " active" : ""}" data-type="${t}">${t}</button>`).join("");
  el("typeChips").addEventListener("click", e => {
    const b = e.target.closest("[data-type]"); if (!b) return;
    state.type = b.dataset.type;
    document.querySelectorAll("#typeChips .chip").forEach(c => c.classList.toggle("active", c === b));
    renderAreas();
  });
  const facs = [...new Set(AREAS.flatMap(a => a.facilities))];
  el("facilityChecks").innerHTML = facs.map(f =>
    `<label class="check"><input type="checkbox" value="${f}"> ${FACILITY_LABELS[f] || f}</label>`).join("");
  el("facilityChecks").addEventListener("change", e => {
    const v = e.target.value;
    e.target.checked ? state.facilities.add(v) : state.facilities.delete(v);
    renderAreas();
  });
  el("capacitySel").addEventListener("change", e => { state.capacity = Number(e.target.value); renderAreas(); });
  el("priceRange").addEventListener("input", e => {
    state.maxPrice = Number(e.target.value);
    el("priceLabel").textContent = "up to " + rp(state.maxPrice) + "/hour";
    renderAreas();
  });
}

/* ---------- AI finder ---------- */
const TYPE_WORDS = [
  [/meeting|rapat|rapat|pitch|sync|interview|wawancara/, "Meeting Room"],
  [/cowork|kerja|work|desk|ngantor|freelance/, "Coworking"],
  [/studio|foto|photo|shoot|konten|content/, "Photo Studio"],
  [/podcast|rekaman|recording/, "Podcast Studio"],
  [/acara|event|seminar|nikah|wedding|gathering|aula|hall/, "Event Hall"],
  [/kelas|class|training|pelatihan|workshop|belajar/, "Classroom"],
  [/outdoor|rooftop|taman|garden|sunset/, "Outdoor Space"],
];
const FACILITY_WORDS = [
  [/proyektor|projector/, "projector"], [/whiteboard|papan/, "whiteboard"],
  [/wifi|internet/, "wifi"], [/kopi|coffee/, "coffee"], [/printer|print/, "printer"],
  [/sound|suara|audio|speaker/, "sound"], [/parkir|parking/, "parking"],
  [/catering|makan|snack/, "catering"], [/mic|mikrofon/, "mics"], [/lighting|lampu|cahaya/, "lighting"],
];

function parseNeed(text) {
  const t = " " + text.toLowerCase() + " ";
  const need = { capacity: 0, budget: 0, type: null, facilities: [], location: null };
  const cap = t.match(/(\d+)\s*(orang|people|pax|person|peserta)/);
  if (cap) need.capacity = Number(cap[1]);
  const juta = t.match(/(\d+(?:[.,]\d+)?)\s*(juta|jt)\b/);
  const ribu = t.match(/(\d+(?:[.,]\d+)?)\s*(ribu|rb|k)\b/);
  const rpNum = t.match(/rp\.?\s*([\d.,]+)/);
  if (juta) need.budget = Number(juta[1].replace(",", ".")) * 1000000;
  else if (ribu) need.budget = Number(ribu[1].replace(",", ".")) * 1000;
  else if (rpNum) need.budget = Number(rpNum[1].replace(/[.,]/g, ""));
  for (const [re, type] of TYPE_WORDS) if (re.test(t)) { need.type = type; break; }
  for (const [re, f] of FACILITY_WORDS) if (re.test(t)) need.facilities.push(f);
  if (/bandung/.test(t)) need.location = "Bandung";
  else if (/jakarta pusat|jakpus/.test(t)) need.location = "Jakarta Pusat";
  else if (/jakarta selatan|jaksel/.test(t)) need.location = "Jakarta Selatan";
  else if (/jakarta/.test(t)) need.location = "Jakarta";
  return need;
}

function scoreArea(a, need) {
  let score = a.rating * 2, reasons = [];
  if (need.type) {
    if (a.type === need.type) { score += 40; reasons.push("matches the " + need.type.toLowerCase() + " you asked for"); }
    else score -= 25;
  }
  if (need.capacity) {
    if (a.capacity >= need.capacity) {
      score += 30 - Math.min(10, (a.capacity - need.capacity));
      reasons.push("fits " + need.capacity + " people (seats " + a.capacity + ")");
    } else { score -= 30; }
  }
  if (need.budget) {
    if (a.price <= need.budget) { score += 20; reasons.push(rp(a.price) + "/hour is within your budget"); }
    else score -= 20;
  }
  if (need.location) {
    if (a.location.includes(need.location) || need.location.includes(a.location)) { score += 15; reasons.push("located in " + a.location); }
    else score -= 10;
  }
  for (const f of need.facilities) {
    if (a.facilities.includes(f)) { score += 10; reasons.push("has " + (FACILITY_LABELS[f] || f).toLowerCase()); }
  }
  return { score, reasons };
}

function runAiFinder() {
  const q = el("aiInput").value.trim();
  const box = el("aiResults");
  if (!q) { box.innerHTML = `<p class="empty">Describe what you need first — try "meeting room for 8 people, budget 200 ribu, needs a projector".</p>`; return; }
  const need = parseNeed(q);
  const ranked = AREAS.map(a => ({ a, ...scoreArea(a, need) }))
    .sort((x, y) => y.score - x.score).slice(0, 3);
  box.innerHTML = `<p class="ai-note">Top matches for: <em>"${esc(q)}"</em></p>` + ranked.map(({ a, score, reasons }, i) => `
    <div class="ai-result">
      <div class="ai-rank">${i + 1}</div>
      <div class="ai-info">
        <strong>${a.name}</strong> <span class="muted">${a.type} &middot; ${a.location} &middot; ${rp(a.price)}/hour &middot; &#9733; ${a.rating.toFixed(1)}</span>
        <p>${reasons.length ? "Why: " + reasons.join("; ") + "." : "Best all-round pick for your request."}</p>
      </div>
      <div class="ai-score">${Math.round(score)}<span>match</span></div>
      <button class="btn btn-primary" onclick="openBooking('${a.id}')">Book</button>
    </div>`).join("");
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

/* ---------- booking ---------- */
let bookingArea = null;

function openBooking(id) {
  bookingArea = AREAS.find(a => a.id === id);
  el("bookTitle").textContent = "Book " + bookingArea.name;
  el("bookSummary").textContent = `${bookingArea.type} · ${bookingArea.location} · ${rp(bookingArea.price)}/hour · up to ${bookingArea.capacity} people`;
  el("bookDate").min = new Date().toISOString().slice(0, 10);
  el("bookDate").value = el("bookDate").min;
  updateTotal();
  el("bookSuccess").hidden = true;
  el("bookForm").hidden = false;
  el("modal").classList.add("open");
}
function closeModal() { el("modal").classList.remove("open"); }

function updateTotal() {
  if (!bookingArea) return;
  const hours = Number(el("bookHours").value || 1);
  el("bookTotal").textContent = rp(bookingArea.price * hours) + " for " + hours + (hours === 1 ? " hour" : " hours");
}

function hashCode(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function drawAccessPass(canvas, code) {
  const ctx = canvas.getContext("2d"), N = 21, s = canvas.width / N;
  let seed = hashCode(code);
  const rnd = () => (seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 4294967296;
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.width);
  ctx.fillStyle = "#111827";
  const finder = (x, y) => {
    ctx.fillRect(x * s, y * s, 7 * s, 7 * s);
    ctx.fillStyle = "#fff"; ctx.fillRect((x + 1) * s, (y + 1) * s, 5 * s, 5 * s);
    ctx.fillStyle = "#111827"; ctx.fillRect((x + 2) * s, (y + 2) * s, 3 * s, 3 * s);
  };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const inFinder = (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);
    if (!inFinder && rnd() < 0.45) ctx.fillRect(x * s, y * s, s, s);
  }
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
}

function confirmBooking(e) {
  e.preventDefault();
  const name = el("bookName").value.trim();
  const date = el("bookDate").value, time = el("bookTime").value, hours = Number(el("bookHours").value);
  if (!name || !date || !time) return;
  const code = "AA-" + hashCode(bookingArea.id + date + time + name + Date.now()).toString(36).toUpperCase().slice(0, 6);
  const booking = { code, areaId: bookingArea.id, area: bookingArea.name, location: bookingArea.location, date, time, hours, name, total: bookingArea.price * hours, createdAt: new Date().toISOString() };
  state.bookings.unshift(booking);
  saveBookings();
  renderBookings();
  el("bookForm").hidden = true;
  const ok = el("bookSuccess");
  ok.hidden = false;
  el("successText").textContent = `${bookingArea.name} · ${date} ${time} · ${hours}h · ${rp(booking.total)}`;
  el("accessCode").textContent = code;
  drawAccessPass(el("accessPass"), code);
}

/* ---------- my bookings ---------- */
function renderBookings() {
  const box = el("bookingList");
  if (!state.bookings.length) {
    box.innerHTML = `<p class="empty">No bookings yet. Book an area and your access code will show up here.</p>`;
    return;
  }
  box.innerHTML = state.bookings.map(b => `
    <div class="booking-row">
      <div><strong>${b.area}</strong><span class="muted"> · ${b.location}</span><br>
      <span>${b.date} ${b.time} · ${b.hours}h · ${b.name} · ${rp(b.total)}</span></div>
      <div class="booking-code">${b.code}</div>
      <button class="btn btn-ghost" onclick="cancelBooking('${b.code}')">Cancel</button>
    </div>`).join("");
}
function cancelBooking(code) {
  state.bookings = state.bookings.filter(b => b.code !== code);
  saveBookings();
  renderBookings();
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  renderAreas();
  renderBookings();
  el("aiBtn").addEventListener("click", runAiFinder);
  el("aiInput").addEventListener("keydown", e => { if (e.key === "Enter") runAiFinder(); });
  el("bookForm").addEventListener("submit", confirmBooking);
  el("bookHours").addEventListener("change", updateTotal);
  el("bookTime").addEventListener("change", updateTotal);
  el("modalClose").addEventListener("click", closeModal);
  el("modal").addEventListener("click", e => { if (e.target === el("modal")) closeModal(); });
  document.querySelectorAll("[data-example]").forEach(b =>
    b.addEventListener("click", () => { el("aiInput").value = b.dataset.example; runAiFinder(); }));
});
