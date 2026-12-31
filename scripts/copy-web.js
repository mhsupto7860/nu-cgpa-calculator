const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "www");
const files = ["index.html", "manifest.webmanifest", "sw.js", "icon.svg"];

if (!fs.existsSync(path.join(root, "index.html"))) {
  throw new Error("index.html is missing from the repository root.");
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of files) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) {
    throw new Error("Required web app file is missing: " + file);
  }
  fs.copyFileSync(source, path.join(output, file));
}

console.log("Copied web app files into www/ for the Android build.");
