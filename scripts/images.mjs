// Prépare les images : node scripts/images.mjs <fichier source> <nom> [portrait]
// Capture : public/images/<nom>-640.webp et -1200.webp (16:10). Portrait : -240 et -640 (carré).
import sharp from "sharp";

const [, , src, name, mode] = process.argv;
if (!src || !/^[a-z0-9-]+$/.test(name ?? "")) {
  console.error("Usage : node scripts/images.mjs <source> <nom-en-minuscules> [portrait]");
  process.exit(1);
}
for (const w of mode === "portrait" ? [240, 640] : [640, 1200]) {
  const h = mode === "portrait" ? w : Math.round(w / 1.6);
  await sharp(src).rotate().resize(w, h, { fit: "cover", position: "top" }).webp({ quality: 80 }).toFile(`public/images/${name}-${w}.webp`);
}
console.log(`Images créées pour ${name}`);
