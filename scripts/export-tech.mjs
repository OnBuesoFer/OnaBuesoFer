/**
 * Exporta un proyecto TECH a PNG/JPG nítidos. Arranca Vite por su cuenta.
 *
 *   npm run export:tech                                   pulso-16 · es · todo
 *   npm run export:tech -- pulso-16 --lang=en --only=movil
 *
 *   --only=escritorio,tablet,movil,secciones   qué exportar (por defecto, todo)
 *   --format=png|jpg|both                      por defecto both en páginas, png en secciones
 *   --scale=3                                  fuerza deviceScaleFactor
 *   --out=exports                              carpeta de salida
 *
 * La página completa se captura por franjas y se une con sharp, así no choca con el
 * límite de textura de Chromium (16 384 px) que corta las capturas muy altas.
 */
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { createServer } from 'vite';

const ROOT = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const opt = (k, d) => args.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d;
const slug = args.find((a) => !a.startsWith('--')) ?? 'pulso-16';
const lang = opt('lang', 'es');
const only = opt('only', 'escritorio,tablet,movil,secciones').split(',');
const format = opt('format', '');
const OUT = resolve(ROOT, opt('out', 'exports'), lang === 'es' ? slug : `${slug}-${lang}`);
const VIEWS = { escritorio: [1440, 900, 2], tablet: [834, 1112, 2], movil: [390, 844, 3] };
mkdirSync(OUT, { recursive: true });

const server = await createServer({ root: ROOT, configFile: join(ROOT, 'vite.config.ts'), logLevel: 'error', server: { port: 0, host: '127.0.0.1' } });
await server.listen();
const url = `http://127.0.0.1:${server.httpServer.address().port}${server.config.base}${lang === 'en' ? 'en/' : ''}tech/${slug}/`;
const browser = await chromium.launch();

async function open([width, height, dpr]) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: Number(opt('scale', dpr)), reducedMotion: 'reduce', colorScheme: 'light' });
  // El sitio redirige /en/ a español en la primera visita de la sesión; marcamos la sesión como iniciada.
  await ctx.addInitScript(() => { sessionStorage.setItem('ona-session', '1'); sessionStorage.setItem('ona-intro', '1'); });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForSelector('.tx');
  await page.evaluate(async () => {
    document.documentElement.setAttribute('data-export', '');
    const imgs = [...document.querySelectorAll('.tx img')];
    imgs.forEach((i) => { i.loading = 'eager'; });
    await document.fonts.ready;
    await Promise.all(imgs.filter((i) => i.offsetParent).map((i) => i.decode()));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 0) console.warn(`  ⚠ desbordamiento horizontal de ${overflow}px a ${width}px`);
  return { ctx, page };
}

async function save(buf, name, formats) {
  for (const f of formats) {
    const out = join(OUT, `${name}.${f}`);
    const img = sharp(buf, { limitInputPixels: false });
    await (f === 'jpg' ? img.flatten({ background: '#f0ede5' }).jpeg({ quality: 92, chromaSubsampling: '4:4:4' }) : img.png({ compressionLevel: 9 })).toFile(out);
  }
  const m = await sharp(buf, { limitInputPixels: false }).metadata();
  console.log(`✓ ${name}  ${m.width}×${m.height}  ${formats.join('+')}`);
}

try {
  for (const [name, view] of Object.entries(VIEWS)) {
    if (!only.includes(name)) continue;
    const { ctx, page } = await open(view);
    const { w, h } = await page.evaluate(() => { const r = document.querySelector('.tx').getBoundingClientRect(); return { w: innerWidth, h: Math.ceil(r.bottom + scrollY) }; });
    const STEP = 2000, parts = [];
    for (let y = 0; y < h; y += STEP) parts.push(await page.screenshot({ fullPage: true, animations: 'disabled', clip: { x: 0, y, width: w, height: Math.min(STEP, h - y) } }));
    let top = 0; const layers = [];
    for (const input of parts) { layers.push({ input, left: 0, top }); top += (await sharp(input).metadata()).height; }
    const dpr = Number(opt('scale', view[2]));
    const full = await sharp({ create: { width: w * dpr, height: top, channels: 3, background: '#f0ede5' }, limitInputPixels: false }).composite(layers).png().toBuffer();
    await save(full, `${slug}--${name}`, format && format !== 'both' ? [format] : ['png', 'jpg']);
    await ctx.close();
  }
  if (only.includes('secciones')) {
    const { ctx, page } = await open([1440, 900, 3]);
    for (const el of await page.locator('[data-shot]').all()) {
      const id = await el.getAttribute('data-shot');
      // clip sobre la página completa: element.screenshot() descuadra los bloques más altos que el viewport
      const clip = await el.evaluate((e) => { const r = e.getBoundingClientRect(); const y = Math.round(r.top + scrollY); return { x: 0, y, width: innerWidth, height: Math.floor(r.bottom + scrollY) - y }; });
      await save(await page.screenshot({ fullPage: true, animations: 'disabled', clip }), `secciones--${id}`, format === 'both' ? ['png', 'jpg'] : [format || 'png']);
    }
    await ctx.close();
  }
} finally {
  await browser.close();
  await server.close();
}
console.log(`→ ${OUT}`);
