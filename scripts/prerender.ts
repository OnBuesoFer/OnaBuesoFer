/**
 * Static pre-rendering: renders every route to its own index.html so each
 * page ships real HTML (fast first paint, SEO, LinkedIn/OG previews), then
 * React hydrates it. Also writes sitemap.xml, robots.txt and 404.html.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (server bundle).
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const SSR_ENTRY = join(DIST, '.ssr/entry-server.js');


interface ServerModule {
  render: (path: string, base: string) => { html: string; head: string; lang: string };
  projects: { slug: string }[];
  LEGAL_SLUGS: readonly string[];
  SERVICES_SLUG: string;
  SERVICE_SLUGS: readonly string[];
  LAB_SLUGS: readonly string[];
  techProjects: { slug: string; demo?: boolean }[];
  site: { url: string };
}

const mod = (await import(pathToFileURL(SSR_ENTRY).href)) as ServerModule;
const template = readFileSync(join(DIST, 'index.html'), 'utf8');
// The deploy base is whatever Vite built with (vite.config.ts / BASE_PATH):
// read it back from the client entry URL so the two can never disagree.
const BASE = /<script[^>]+src="([^"]*?)assets\//.exec(template)?.[1] ?? '/';

// Spanish (default) at the plain paths, English under /en/.
const esRoutes = ['/'];
for (const p of mod.projects) esRoutes.push(`/work/${p.slug}/`);
for (const slug of mod.LEGAL_SLUGS) esRoutes.push(`/${slug}/`);
esRoutes.push(`/${mod.SERVICES_SLUG}/`);
for (const slug of mod.SERVICE_SLUGS) esRoutes.push(`/${mod.SERVICES_SLUG}/${slug}/`);
for (const slug of mod.LAB_SLUGS) esRoutes.push(`/lab/${slug}/`);
for (const p of mod.techProjects) esRoutes.push(`/tech/${p.slug}/`);
const hidden = mod.techProjects.filter((p) => p.demo).map((p) => `/tech/${p.slug}/`); // demos: prerendered, not in the sitemap
const routes = [...esRoutes, ...esRoutes.map((r) => `/en${r}`)];

function page(route: string): string {
  const url = BASE.replace(/\/$/, '') + route;
  const { html, head, lang } = mod.render(url, BASE);
  return template
    .replace('<html lang="es">', `<html lang="${lang}">`)
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', html);
}

for (const route of routes) {
  const file = join(DIST, route, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(route));
}
writeFileSync(join(DIST, '404.html'), page('/404/'));

// Legacy Spanish URLs (/es/…, used before Spanish became the default) keep
// working: each one redirects to its new address.
for (const r of esRoutes) {
  const target = `${BASE.replace(/\/$/, '')}${r}`;
  const file = join(DIST, 'es', r, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(
    file,
    `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Redirigiendo…</title>` +
      `<meta name="robots" content="noindex"><link rel="canonical" href="${target}">` +
      `<meta http-equiv="refresh" content="0; url=${target}">` +
      `<script>location.replace(${JSON.stringify(target)} + location.hash)</script></head>` +
      `<body><a href="${target}">${target}</a></body></html>`,
  );
}

// Sitemap + robots — only meaningful with an absolute SITE_URL.
const siteUrl = (process.env.SITE_URL || mod.site.url || '').replace(/\/$/, '');
if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = routes
    .filter((r) => !hidden.some((h) => r.endsWith(h)))
    .map((r) => `  <url><loc>${siteUrl}${BASE.replace(/\/$/, '')}${r}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}${BASE}sitemap.xml\n`);
} else {
  writeFileSync(join(DIST, 'robots.txt'), 'User-agent: *\nAllow: /\n');
  console.warn('  ⚠ SITE_URL not set — sitemap.xml skipped, canonical/og:url omitted. See .env.example.');
}

rmSync(join(DIST, '.ssr'), { recursive: true, force: true });
console.log(`✓ prerendered ${routes.length} routes + 404.html`);
