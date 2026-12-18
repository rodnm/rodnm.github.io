import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const photosDir = join(root, "photos");
const assetsDir = join(root, "src", "assets");
const v2Profile = "C:\\Users\\DOKU\\Documents\\GitHub\\portafolio_v2\\src\\assets\\profile.png";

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

// 3. Formal headshot from v2 for CV & dock avatar.
const profileOut = join(assetsDir, "profile.png");
await mkdir(dirname(profileOut), { recursive: true });
await copyFile(v2Profile, profileOut);

console.log(
  "Prepared assets in src/assets/: hero-portrait.webp, about-punta-olimpica.webp, profile.png",
);
