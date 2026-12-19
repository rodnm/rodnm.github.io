import { existsSync } from "node:fs";
import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const photosDir = join(root, "photos");
const assetsDir = join(root, "src", "assets");
const v2Profile = process.env.V2_PROFILE_PATH;

await mkdir(assetsDir, { recursive: true });

// 1. Hero portrait: crop WA0041 (1200x1600) cleanly inside the dark tunnel arch,
//    removing the top sign, graffiti & yellow arch edge while framing Rodrigo.
const heroOut = join(assetsDir, "hero-portrait.webp");
await sharp(join(photosDir, "IMG-20240926-WA0041.jpg"))
  .extract({ left: 190, top: 740, width: 820, height: 860 })
  .resize({ width: 960, withoutEnlargement: true })
  .webp({ quality: 84 })
  .toFile(heroOut);

// 2. About photo: full Punta Olímpica portrait (WA0045, 1200x1600) optimized to WebP.
const aboutOut = join(assetsDir, "about-punta-olimpica.webp");
await sharp(join(photosDir, "IMG-20240926-WA0045.jpg"))
  .resize({ width: 1080, withoutEnlargement: true })
  .webp({ quality: 82 })
  .toFile(aboutOut);

// 3. Optional formal headshot copy for CV when V2_PROFILE_PATH is provided.
if (v2Profile && existsSync(v2Profile)) {
  const profileOut = join(assetsDir, "profile.png");
  await mkdir(dirname(profileOut), { recursive: true });
  await copyFile(v2Profile, profileOut);
}

console.log("Prepared assets in src/assets/: hero-portrait.webp, about-punta-olimpica.webp");
