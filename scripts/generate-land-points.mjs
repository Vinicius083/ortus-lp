/**
 * Gera src/data/land-points.json: os pontos de terra do globo do amanhecer.
 *
 * Distribui pontos numa malha de Fibonacci sobre a esfera e guarda só os que
 * caem em terra (Natural Earth 1:110m, via world-atlas). A Antártida fica de fora.
 * Formato: [lat*10, lon*10, lat*10, lon*10, ...] em inteiros, o mesmo do protótipo.
 *
 * Rodar: pnpm gen:land
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { feature } from "topojson-client";
import { geoContains } from "d3-geo";

const SAMPLES = 28000; // pontos na esfera inteira; ~7 mil caem em terra
const MIN_LAT = -60; // sem Antártida

const require = createRequire(import.meta.url);
const here = dirname(fileURLToPath(import.meta.url));
const topo = JSON.parse(await readFile(require.resolve("world-atlas/land-110m.json"), "utf8"));
const land = feature(topo, topo.objects.land);

const golden = Math.PI * (3 - Math.sqrt(5));
const out = [];
for (let i = 0; i < SAMPLES; i++) {
  const y = 1 - ((i + 0.5) / SAMPLES) * 2;
  const lat = (Math.asin(y) * 180) / Math.PI;
  if (lat < MIN_LAT) continue;
  let lon = (((golden * i * 180) / Math.PI) % 360) - 180;
  if (lon < -180) lon += 360;
  if (geoContains(land, [lon, lat])) out.push(Math.round(lat * 10), Math.round(lon * 10));
}

const file = resolve(here, "../src/data/land-points.json");
await mkdir(dirname(file), { recursive: true });
await writeFile(file, JSON.stringify(out));
console.log(`${out.length / 2} pontos de terra → ${file}`);
