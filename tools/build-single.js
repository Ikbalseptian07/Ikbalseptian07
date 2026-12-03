// Rebuild rpp-ai.html: inline styles.css dan app.js ke versi single-file.
// Jalankan setiap kali styles.css atau app.js diubah:
//   node tools/build-single.js
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const file = path.join(root, "rpp-ai.html");
const read = f => fs.readFileSync(path.join(root, f), "utf8").replace(/\s+$/, "");

let html = fs.readFileSync(file, "utf8");
const css = read("styles.css");
const js = read("app.js");

if (!/<style>[\s\S]*?<\/style>/.test(html) || !/<script>[\s\S]*?<\/script>/.test(html)) {
  console.error("rpp-ai.html: blok <style> atau <script> tidak ditemukan");
  process.exit(1);
}

/* pakai fungsi pengganti supaya "$" di CSS/JS tidak dibaca sebagai pola replace */
html = html.replace(/<style>[\s\S]*?<\/style>/, () => `<style>${css}\n</style>`);
html = html.replace(/<script>[\s\S]*?<\/script>/, () => `<script>${js}\n</script>`);

fs.writeFileSync(file, html);
console.log("OK: rpp-ai.html di-rebuild dari styles.css dan app.js");
