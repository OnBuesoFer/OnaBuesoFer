/**
 * Carteles para redes a partir de los datos de un proyecto TECH.
 *   node scripts/social-poster.mjs [slug] [--lang=es|en] [--out=exports] [--art=carpeta]
 * Genera feed 4:5 (2160×2700) y story 9:16 (2160×3840) en PNG y JPG.
 * Arte: src/media/tech/<slug>/social-{feed,story}.jpg + -recorte.webp
 */
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { getTech } from '../src/config/tech/index.ts';
import { emLeft, emWidth } from '../src/lib/fit.ts';

const ROOT = resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const opt = (k, d) => args.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d;
const slug = args.find((a) => !a.startsWith('--')) ?? 'pulso-16', lang = opt('lang', 'es');
const p = getTech(slug);
if (!p?.social) throw new Error(`«${slug}» no existe o no tiene datos «social»`);
const ART = resolve(opt('art', join(ROOT, 'src/media/tech', slug)));
const OUT = resolve(ROOT, opt('out', 'exports'), slug, 'redes');
mkdirSync(OUT, { recursive: true });

const FONT = join(ROOT, 'src/media/tipografia');
const uri = (f, mime) => `data:${mime};base64,${readFileSync(f).toString('base64')}`;
const face = (fam, w, f) => `@font-face{font-family:${fam};font-weight:${w};src:url(${uri(join(FONT, f), 'font/otf')})}`;
const fonts = face('NM', 500, 'NEUE MONTREAL/Neue Montreal Medium 500.otf') + face('NM', 700, 'NEUE MONTREAL/Neue Montreal Bold 700.otf') + face('DM', '400 600', 'DM SANS/OFL-regular-medium/DMSans-latin-var.woff2');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const rich = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
const L = (v) => v[lang];
const s = p.social;

const html = (f, img, cut) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>${fonts}
*{box-sizing:border-box;margin:0}body{width:1080px;height:${f.h}px;overflow:hidden;background:#e3121a;color:#f0ede5;font-family:DM;position:relative;-webkit-font-smoothing:antialiased}
.l{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.m{position:absolute;left:44px;right:44px;display:flex;justify-content:space-between;font-size:${f.micro}px;font-weight:500;line-height:1.25}.m>:last-child{text-align:right}
.w{position:absolute;left:44px;right:44px;top:${f.word}px;container-type:inline-size;font-family:NM;font-weight:700}
.w span{display:block;font-size:calc(100cqi/${emWidth(p.hero.word).toFixed(3)});line-height:.72;letter-spacing:-.045em;white-space:nowrap;margin-left:${-emLeft(p.hero.word)}em}
.n{position:absolute;right:58px;bottom:${f.numB}px;font:700 ${f.num}px/.72 NM;letter-spacing:-.06em;color:#0a0a0a}
.c{position:absolute;left:44px;bottom:${f.copy}px;font:500 ${f.copyS}px/.96 NM;letter-spacing:-.045em}
em{font-family:Palatino,'Palatino Linotype',Georgia,serif;font-style:italic;font-weight:400;letter-spacing:-.025em}
</style><img class="l" src="${img}"><div class="w"><span>${esc(p.hero.word)}</span></div><div class="n">${esc(s.numeral)}</div><img class="l" src="${cut}">
<div class="m" style="top:${f.top}px"><span>${esc(p.code)}<br>${esc(p.year)}</span><span>${esc(L(p.category))}<br>${esc(L(p.meta.at(-2).value))}</span></div>
<p class="c">${rich(L(s.line))}</p>
<div class="m" style="bottom:${f.bot}px"><span>${esc(s.handle)}</span><span>${esc(L(s.label))}</span></div></html>`;

const FORMATS = {
  feed: { h: 1350, micro: 21, top: 36, word: 114, num: 350, numB: 100, copy: 90, copyS: 58, bot: 36 },
  story: { h: 1920, micro: 25, top: 250, word: 340, num: 420, numB: 336, copy: 326, copyS: 66, bot: 250 }, // zonas seguras de Instagram: 250 px arriba y abajo
};
const browser = await chromium.launch();
for (const [name, f] of Object.entries(FORMATS)) {
  const ext = existsSync(join(ART, `social-${name}.jpg`)) ? 'jpg' : 'png';
  const page = await browser.newPage({ viewport: { width: 1080, height: f.h }, deviceScaleFactor: 2 });
  await page.setContent(html(f, uri(join(ART, `social-${name}.${ext}`), `image/${ext === 'jpg' ? 'jpeg' : 'png'}`), uri(join(ART, `social-${name}-recorte.webp`), 'image/webp')));
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); });
  const buf = await page.screenshot();
  const base = join(OUT, `${slug}-${name}-${lang}`);
  await sharp(buf).png({ compressionLevel: 9 }).toFile(`${base}.png`);
  await sharp(buf).jpeg({ quality: 93, chromaSubsampling: '4:4:4' }).toFile(`${base}.jpg`);
  console.log(`✓ ${base}.{png,jpg}  2160×${f.h * 2}`);
  await page.close();
}
await browser.close();
