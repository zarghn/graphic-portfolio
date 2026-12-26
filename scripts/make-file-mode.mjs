// Generates assets/file-mode.js: the images the 3D scene uses as textures, embedded as data URIs.
// Browsers refuse to use images from file:// pages as WebGL textures, so when index.html is opened by
// double-click (file://) this file maps those image paths to data URIs. It is only loaded on file://.
import fs from "node:fs";
import path from "node:path";
const root = path.resolve(process.argv[2] || ".");
const dir = path.join(root, "assets/embedded");
const mime = { ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };
const map = {};
if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) {
  const m = mime[path.extname(f).toLowerCase()]; if (!m) continue;
  map["assets/embedded/" + f] = `data:${m};base64,` + fs.readFileSync(path.join(dir, f)).toString("base64");
}
const js = `(function(){var M=${JSON.stringify(map)};var d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,"src");Object.defineProperty(HTMLImageElement.prototype,"src",{configurable:true,enumerable:d.enumerable,get:d.get,set:function(v){var k=String(v).split("?")[0].replace(/^(\\.\\/)+/,"");d.set.call(this,M[k]||v)}});})();\n`;
fs.writeFileSync(path.join(root, "assets/file-mode.js"), js);
console.log("file-mode.js:", Object.keys(map).length, "images,", Math.round(js.length / 1024), "KB");
