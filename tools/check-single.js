// Pastikan rpp-ai.html (versi single-file) tetap sama isinya dengan
// index.html + styles.css + app.js. Perbandingan mengabaikan spasi/indentasi.
// Perbaikan: node tools/build-single.js
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const flat = s => s.replace(/\s+/g, "");

/* tunjukkan bagian pertama yang berbeda supaya mudah diperbaiki */
function hint(a, b) {
  const A = flat(a), B = flat(b);
  let i = 0;
  while (i < A.length && i < B.length && A[i] === B[i]) i++;
  const from = Math.max(0, i - 60);
  return `  di sekitar karakter ${i}:\n  single-file: ...${A.slice(from, i + 60)}\n  sumber     : ...${B.slice(from, i + 60)}`;
}

const single = read("rpp-ai.html");
const style = single.match(/<style>([\s\S]*?)<\/style>/);
const script = single.match(/<script>([\s\S]*?)<\/script>/);

let ok = true;
if (!style) { console.error("rpp-ai.html: blok <style> tidak ditemukan"); ok = false; }
if (!script) { console.error("rpp-ai.html: blok <script> tidak ditemukan"); ok = false; }

if (style && flat(style[1]) !== flat(read("styles.css"))) {
  console.error("rpp-ai.html: CSS tidak sama dengan styles.css");
  console.error(hint(style[1], read("styles.css")));
  ok = false;
}
if (script && flat(script[1]) !== flat(read("app.js"))) {
  console.error("rpp-ai.html: JS tidak sama dengan app.js");
  console.error(hint(script[1], read("app.js")));
  ok = false;
}

if (!ok) {
  console.error("Perbaiki dengan: node tools/build-single.js");
  process.exit(1);
}
console.log("OK: rpp-ai.html sinkron dengan styles.css dan app.js");
