import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const PUBLIC_ASSETS = "public/assets";
const MAX_DIMENSION = 1920;
const MIN_BYTES_TO_COMPRESS = 350 * 1024;

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.log("[INFO] Run 'npm install' first so sharp is available.");
  process.exit(1);
}

function walk(dir, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, list);
    else list.push(full);
  }
  return list;
}

const files = walk(PUBLIC_ASSETS);
let savedBytes = 0;
let processed = 0;

for (const file of files) {
  const ext = path.extname(file).toLowerCase();
  const stat = fs.statSync(file);

  // Compress heavy PNG / WebP / JPG images in-place if output is smaller
  if ((ext === ".png" || ext === ".webp" || ext === ".jpg" || ext === ".jpeg") && stat.size >= MIN_BYTES_TO_COMPRESS) {
    try {
      const img = sharp(file);
      const meta = await img.metadata();
      let pipe = img.rotate();
      if ((meta.width || 0) > MAX_DIMENSION || (meta.height || 0) > MAX_DIMENSION) {
        pipe = pipe.resize({ width: MAX_DIMENSION, height: MAX_DIMENSION, fit: "inside", withoutEnlargement: true });
      }
      let buf;
      if (ext === ".png") {
        buf = await pipe.png({ compressionLevel: 9, palette: true, quality: 84, effort: 9 }).toBuffer();
      } else if (ext === ".webp") {
        buf = await pipe.webp({ quality: 80, effort: 5 }).toBuffer();
      } else {
        buf = await pipe.jpeg({ quality: 82, mozjpeg: true }).toBuffer();
      }
      if (buf.length < stat.size * 0.94) {
        fs.writeFileSync(file, buf);
        const diff = stat.size - buf.length;
        savedBytes += diff;
        processed++;
        console.log(`[COMPRESSED] ${file}: ${(stat.size / 1024).toFixed(0)}KB -> ${(buf.length / 1024).toFixed(0)}KB (-${(diff / 1024).toFixed(0)}KB)`);
      }
    } catch (err) {
      console.warn("[SKIP]", file, err.message);
    }
  }

  // Optional 3D model Draco/Meshopt + KTX2 pipeline if .glb/.gltf exist
  if (ext === ".glb" || ext === ".gltf") {
    try {
      const outGlb = file.replace(/\.(glb|gltf)$/i, ".opt.glb");
      execFileSync("npx", ["-y", "@gltf-transform/cli", "optimize", file, outGlb, "--compress", "draco", "--texture-compress", "ktx2"], { stdio: "inherit" });
      if (fs.existsSync(outGlb) && fs.statSync(outGlb).size < stat.size) {
        fs.renameSync(outGlb, file);
        console.log("[3D OPTIMIZED]", file);
      }
    } catch {
      console.log("[INFO] Install @gltf-transform/cli & KTX-Software (toktx) to auto-compress .glb/.ktx2 files.");
    }
  }
}

console.log(`\nOptimization complete! Files compressed: ${processed} | Total saved: ${(savedBytes / 1048576).toFixed(2)} MB`);
