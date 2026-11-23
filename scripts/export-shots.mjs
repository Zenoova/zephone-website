// Exports the pictures of the site from the store-assets of the ZePhone repository (real screens of the application, with invented data).
//   node scripts/export-shots.mjs ../ZePhone/store-assets
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const from = path.resolve(process.argv[2] ?? "../ZePhone/store-assets");
const out = path.resolve(import.meta.dirname, "../public");
await mkdir(path.join(out, "shots"), { recursive: true });
await mkdir(path.join(out, "orbs"), { recursive: true });

// [source, name, width]
const shots = [
  ...["directory", "dialer", "history", "recordings", "orbs", "accounts", "contact", "shortcuts", "audio"].map((n) => [`public/mac-${n}-dark.png`, `mac-${n}`, 2400]),
  ...["active", "incoming", "stats"].map((n) => [`public/callwin-${n}-dark.png`, `call-${n}`, 1000]),
  ...["contact", "accounts", "orbpicker"].map((n) => [`public/card-${n}-dark.png`, `card-${n}`, 1200]),
  ...["directory", "call", "history", "incoming", "dialer"].map((n) => [`public/ios-${n}-dark.png`, `ios-${n}`, 800]),
  ...["directory", "stats"].map((n) => [`public/pad-${n}-dark.png`, `ipad-${n}`, 1600]),
];
for (const [src, name, width] of shots) {
  await sharp(path.join(from, src)).resize({ width, withoutEnlargement: true }).webp({ quality: 84 }).toFile(path.join(out, "shots", `${name}.webp`));
  console.log("shots/" + name);
}
for (const file of (await import("node:fs")).readdirSync(path.join(from, "captures/orbs")).filter((f) => f.endsWith(".png"))) {
  await sharp(path.join(from, "captures/orbs", file)).resize({ width: 420 }).webp({ quality: 88, alphaQuality: 95 }).toFile(path.join(out, "orbs", file.replace(".png", ".webp")));
}
await sharp(path.join(from, "public/icon-ios-default.png")).resize(512, 512).png().toFile(path.join(out, "../src/app/icon.png"));
await sharp(path.join(from, "public/icon-ios-default.png")).resize(180, 180).png().toFile(path.join(out, "../src/app/apple-icon.png"));
console.log("orbs and icons done");
