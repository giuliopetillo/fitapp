// Compila src/app.jsx in app.js (niente Babel nel browser) e aggiorna
// in index.html il ?v= dei file, così il telefono scarica la versione nuova.
// Uso: node tools/build.js
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const Babel = require("./babel.min.js"); // @babel/standalone 7.26.10, versione fissa

const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "src/app.jsx"), "utf8");

let out;
try {
  out = Babel.transform(src, {
    filename: "app.jsx",
    presets: [["env", { targets: { safari: "12", ios: "12" }, modules: false }], "react"],
    comments: false,
  }).code;
} catch (e) {
  console.error(e.message.slice(0, 2000)); // senza il sorgente minificato di Babel
  process.exit(1);
}

fs.writeFileSync(path.join(root, "app.js"), "/* Generato da src/app.jsx con tools/build.js: non modificare a mano */\n" + out);

const hash = crypto.createHash("sha1").update(out).digest("hex").slice(0, 8);
const indexPath = path.join(root, "index.html");
const html = fs.readFileSync(indexPath, "utf8").replace(/app\.js\?v=[0-9a-f]*/, `app.js?v=${hash}`);
fs.writeFileSync(indexPath, html);
console.log(`app.js scritto (${out.length} caratteri), versione ${hash}`);
