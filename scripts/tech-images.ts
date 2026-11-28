/**
 * Variantes WebP de las imágenes de la plantilla TECH → public/generated/tech/.
 * Las imágenes con `halftone: true` se convierten además a trama de puntos.
 * Los originales (src/media/tech/) solo se leen.
 */
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { techImages, techProjects } from '../src/config/tech/index.ts';
import { techStem, techWidths } from '../src/lib/techVariants.ts';

const ROOT = resolve(import.meta.dirname, '..');
const SRC = join(ROOT, 'src/media/tech');
const OUT = join(ROOT, 'public/generated/tech');
mkdirSync(OUT, { recursive: true });
const fresh = (out: string, src: string) => existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs;

/** Trama a 45°: puntos negros sobre transparente, con borde suavizado. */
async function halftone(src: string, width: number, cell: number): Promise<ReturnType<typeof sharp>> {
  const { data, info } = await sharp(src).resize({ width }).greyscale().normalise().blur(cell / 5).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels } = info;
  const out = Buffer.alloc(w * h * 4);
  const c = Math.SQRT1_2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = (x * c + y * c) / cell, v = (y * c - x * c) / cell;
    const iu = Math.floor(u) + 0.5, iv = Math.floor(v) + 0.5;
    const sx = Math.min(w - 1, Math.max(0, Math.round((iu - iv) * cell * c)));
    const sy = Math.min(h - 1, Math.max(0, Math.round((iu + iv) * cell * c)));
    const ink = (1 - data[(sy * w + sx) * channels]! / 255) ** 1.7; // aclara sombras: la trama necesita aire
    const r = Math.sqrt(ink) * 0.76 * cell;
    const d = Math.hypot(u - iu, v - iv) * cell;
    out[(y * w + x) * 4 + 3] = Math.round(255 * Math.min(1, Math.max(0, r - d + 0.5)));
  }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } });
}

let made = 0;
const seen = new Set<string>();
for (const img of techProjects.flatMap(techImages)) {
  const src = join(SRC, img.file);
  const key = img.file + (img.halftone ? '#t' : '');
  if (seen.has(key)) continue;
  seen.add(key);
  if (!existsSync(src)) { console.warn(`  ⚠ falta src/media/tech/${img.file}`); continue; }
  const meta = await sharp(src).metadata();
  if (meta.width !== img.width || meta.height !== img.height) console.warn(`  ⚠ ${img.file}: tamaño real ${meta.width}×${meta.height} ≠ datos ${img.width}×${img.height}`);
  for (const w of techWidths(img.width)) {
    const out = join(OUT, `${techStem(img.file)}${img.halftone ? '-trama' : ''}-${w}.webp`);
    if (fresh(out, src)) continue;
    // La trama se calcula a cada tamaño (no se reescala) para que el punto siga nítido.
    const pipe = img.halftone ? (await halftone(src, w, Math.max(5, w / 170))).webp({ lossless: true }) : sharp(src).resize({ width: w }).webp({ quality: 84, alphaQuality: 95, smartSubsample: true });
    await pipe.toFile(out);
    made++;
  }
}
console.log(made ? `✓ tech images: ${made} variants generated` : '✓ tech images: up to date');
