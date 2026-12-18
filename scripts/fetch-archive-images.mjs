import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const outDir = join(root, "src", "assets", "archive");
await mkdir(outDir, { recursive: true });

const targets = [
  {
    id: "clasificador-noticias",
    url: "https://raw.githubusercontent.com/rodnm/intermediate-python-hw/HEAD/tarea_1/img/dashboard.jpg",
  },
  {
    id: "aeroq",
    url: "https://raw.githubusercontent.com/rodnm/hackathon-qiskit-fall-fest-2026/HEAD/docs/figures/classical_vs_qaoa.png",
  },
  {
    id: "openalex",
    url: "https://github.com/user-attachments/assets/f67de31d-65dc-4888-8d38-161b48728d8f",
  },
  {
    id: "portfolio-agent",
    url: "https://raw.githubusercontent.com/rodnm/Portfolio-AI-Agent/HEAD/images/screenshot.png",
  },
  {
    id: "fullstack-agent",
    url: "https://raw.githubusercontent.com/rodnm/FullStackAgent/HEAD/docs/agent_ui.png",
  },
  {
    id: "tierras-raras",
    url: "https://github.com/user-attachments/assets/1b2714bb-055f-4be1-a097-43b7b441ca93",
  },
  {
    id: "bcrp-tipo-cambio",
    url: "https://raw.githubusercontent.com/rodnm/bcrp-tasa-de-cambio/HEAD/tc-plot.png",
  },
  {
    id: "revista-dashboards",
    url: "https://github.com/user-attachments/assets/ab66f60d-07e5-4478-9fe7-6dd7e5866911",
  },
];

for (const item of targets) {
  const res = await fetch(item.url, {
    headers: { "User-Agent": "portfolio-v3-asset-fetch" },
    redirect: "follow",
  });
  if (!res.ok) {
    throw new Error(`Failed ${item.id} (${res.status}): ${item.url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const outPath = join(outDir, `${item.id}.webp`);
  const meta = await sharp(buf).metadata();
  await sharp(buf)
    .resize({ width: 720, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(outPath);
  console.log(`${item.id}: ${meta.format} ${meta.width}x${meta.height} -> ${item.id}.webp`);
}
