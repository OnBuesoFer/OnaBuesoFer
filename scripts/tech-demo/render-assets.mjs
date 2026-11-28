/**
 * Renderiza la sesión de producto de la demo PULSO 16 → src/media/tech/pulso-16/.
 *   node scripts/tech-demo/render-assets.mjs            todos los planos
 *   node scripts/tech-demo/render-assets.mjs hero …     solo esos planos
 *   --preview  1/4 de resolución y pocas muestras · --out=carpeta
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { shots } from './shots.mjs';

const HERE = import.meta.dirname, ROOT = resolve(HERE, '../..');
const args = process.argv.slice(2), preview = args.includes('--preview');
const OUT = resolve(args.find((a) => a.startsWith('--out='))?.slice(6) ?? join(ROOT, 'src/media/tech/pulso-16'));
const names = args.filter((a) => !a.startsWith('--'));
const SPP = preview ? 48 : Number(process.env.SPP ?? 360);
mkdirSync(OUT, { recursive: true });

const b64 = (f) => readFileSync(join(ROOT, 'src/media/tipografia/NEUE MONTREAL', f)).toString('base64');
const browser = await chromium.launch({ channel: 'chromium', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
await page.setContent(`<style>@font-face{font-family:NM;font-weight:500;src:url(data:font/otf;base64,${b64('Neue Montreal Medium 500.otf')})}@font-face{font-family:NM;font-weight:700;src:url(data:font/otf;base64,${b64('Neue Montreal Bold 700.otf')})}</style>`);
await page.evaluate(() => Promise.all([document.fonts.load('500 20px NM'), document.fonts.load('700 20px NM')]));
await page.addScriptTag({ path: join(HERE, 'renderer.js') });
const src = readFileSync(join(HERE, 'scene.glsl'), 'utf8');
const buf = (u) => Buffer.from(u.split(',')[1], 'base64');

for (const name of names.length ? names : Object.keys(shots)) {
  const shot = shots[name]; if (!shot) throw new Error(`plano desconocido: ${name}`);
  const [w, h] = shot.size.map((n) => (preview ? Math.round(n / 4) : n)), t0 = Date.now();
  const r = await page.evaluate(([s, sh, W, H, n, c]) => window.PULSO.render(s, sh, W, H, n, c), [src, shot, w, h, SPP, !!shot.cut]);
  if (preview) await sharp(buf(r.png)).png().toFile(join(OUT, `${name}.png`));
  else await sharp(buf(r.png)).jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true }).toFile(join(OUT, `${name}.jpg`));
  if (r.cut) await sharp(buf(r.cut)).webp({ quality: 92, alphaQuality: 100 }).toFile(join(OUT, `${name}-recorte.webp`));
  console.log(`✓ ${name} ${w}×${h} · ${SPP} spp · ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
await browser.close();
