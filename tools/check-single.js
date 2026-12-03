// Pastikan rpp-ai.html (versi single-file) tetap sama isinya dengan
// index.html + styles.css + app.js. Perbandingan mengabaikan spasi/indentasi.
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = f => fs.readFileSync(path.join(root, f), "utf8");
const flat = s => s.replace(/\s+/g, "");

const single = read("rpp-ai.html");
const style = single.match(/<style>([\s\S]*?)<\/style>/);
const script = single.match(/<script>([\s\S]*?)<\/script>/);

let ok = true;
if (!style) { console.error("rpp-ai.html: blok <style> tidak ditemukan"); ok = false; }
if (!script) { console.error("rpp-ai.html: blok <script> tidak ditemukan"); ok = false; }

if (style && flat(style[1]) !== flat(read("styles.css"))) {
  console.error("rpp-ai.html: CSS tidak sama dengan styles.css (rebuild file single-nya)");
  ok = false;
}
if (script && flat(script[1]) !== flat(read("app.js"))) {
  console.error("rpp-ai.html: JS tidak sama dengan app.js (rebuild file single-nya)");
  ok = false;
}

if (!ok) process.exit(1);
console.log("OK: rpp-ai.html sinkron dengan styles.css dan app.js");
