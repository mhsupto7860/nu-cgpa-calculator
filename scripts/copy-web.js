const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const output = path.join(root, "www");
const files = ["index.html", "styles.css", "calc-core.js", "app.js", "manifest.webmanifest", "sw.js", "icon.svg"];
if (!fs.existsSync(path.join(root, "index.html"))) throw new Error("index.html is missing.");
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const file of files) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) throw new Error("Required web app file is missing: " + file);
  fs.copyFileSync(source, path.join(output, file));
}
console.log("Prepared web assets in www/.");
