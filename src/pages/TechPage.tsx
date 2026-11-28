import { getTech, techProjects } from '../config/tech/index.ts';
import { projects } from '../config/projects.ts';
import { Link, href, routePath } from '../lib/router.tsx';
import { useL, useLang } from '../lib/i18n.tsx';
import { Icon } from '../components/ui/Icon.tsx';
import { Module } from '../components/tech/modules.tsx';
import { Corners, Fit, Pic, Rich, Rows, Stamp, tone, vars } from '../components/tech/primitives.tsx';
import { NotFoundPage } from './NotFoundPage.tsx';
import type { TechImage } from '../types/tech.ts';

const UI = {
  es: { back: 'Todos los proyectos', cat: 'Categoría', year: 'Año', ref: 'Archivo', intro: 'Introducción', gallery: 'Galería', type: 'Tipografías', palette: 'Paleta', credits: 'Créditos', prev: 'Anterior', next: 'Siguiente proyecto', nav: 'Navegación entre proyectos' },
  en: { back: 'All projects', cat: 'Category', year: 'Year', ref: 'Archive', intro: 'Introduction', gallery: 'Gallery', type: 'Typefaces', palette: 'Palette', credits: 'Credits', prev: 'Previous', next: 'Next project', nav: 'Project navigation' },
} as const;

/** Plantilla editorial TECH. Solo compone: todo el contenido vive en src/config/tech/. */
export function TechPage({ slug }: { slug: string }) {
  const l = useL();
  const lang = useLang();
  const p = getTech(slug);
  if (!p) return <NotFoundPage />;
  const u = UI[lang];

  // Recorrido continuo: proyectos del portfolio + proyectos tech.
  const all = [
    ...projects.map((x) => ({ title: x.title, sub: l(x.category), to: routePath({ name: 'project', lang, slug: x.slug }) })),
    ...techProjects.map((x) => ({ title: x.title, sub: l(x.category), to: routePath({ name: 'tech', lang, slug: x.slug }) })),
  ];
  const i = projects.length + techProjects.indexOf(p);
  const prev = all[(i - 1 + all.length) % all.length]!;
  const next = all[(i + 1) % all.length]!;
  const layer = (img: TechImage, portrait: TechImage | undefined, cls: string, decorative: boolean) => (
    <>
      <Pic image={img} eager decorative={decorative} className={`${cls} ${portrait ? 'tx-only-wide' : ''}`} />
      {portrait && <Pic image={portrait} eager decorative={decorative} className={`${cls} tx-only-narrow`} />}
    </>
  );

  return (
    <article className="tx" aria-labelledby="tx-title">
      {/* 01 · Header editorial */}
      <header className="tx-head" {...tone('ivory')} data-shot="01-header">
        <div className="wrap">
          <Link href={href(routePath({ name: 'home', lang }), 'work')} className="case__back label tx-nocapture"><Icon name="arrow-left" size={14} /> {u.back}</Link>
          <div className="tx-head__grid">
            <p className="tx-head__code">{p.code}</p>
            <h1 id="tx-title" className="tx-head__title">{p.title}<br /><em className="tx-serif">{l(p.subtitle)}</em></h1>
            <Rows className="tx-head__meta" rows={[
              { label: { es: u.cat, en: u.cat }, value: p.category },
              { label: { es: u.year, en: u.year }, value: { es: p.year, en: p.year } },
              ...p.meta,
            ]} />
          </div>
        </div>
      </header>

      {/* 02 · Hero */}
      <section className="tx-hero" data-tone="black" data-ink="red" data-shot="02-hero"
        style={vars({ '--ratio': `${p.hero.image.width} / ${p.hero.image.height}`, '--ratio-n': p.hero.portrait ? `${p.hero.portrait.width} / ${p.hero.portrait.height}` : '4 / 5' })}>
        {layer(p.hero.image, p.hero.portrait, 'tx-hero__img', false)}
        <div className="tx-hero__word"><Fit hidden>{p.hero.word}</Fit></div>
        {p.hero.cutout && layer(p.hero.cutout, p.hero.portraitCutout, 'tx-hero__img tx-hero__cut', true)}
        {p.hero.corners && <Corners items={p.hero.corners} />}
        {p.hero.stamp && <Stamp stamp={p.hero.stamp} />}
      </section>

      {/* 03 · Introducción */}
      <section className="tx-intro" {...tone('ivory')} data-shot="03-intro" aria-labelledby="tx-intro">
        <div className="wrap tx-intro__grid">
          <h2 id="tx-intro" className="tx-micro"><span className="tx-red">(01)</span> {u.intro}</h2>
          <p className="tx-intro__lead reveal"><Rich text={p.intro.statement} /></p>
          <div className="tx-intro__notes">
            {p.intro.notes.map((n, k) => <div key={k}><h3>{l(n.title)}</h3><p><Rich text={n.body} /></p></div>)}
          </div>
        </div>
      </section>

      {/* 04 · Composición modular */}
      {p.modules.map((m, k) => <Module key={k} module={m} index={k} />)}

      {/* 05 · Galería multiformato */}
      {p.gallery && (
        <section className="tx-gal" {...tone('ivory')} data-shot="20-galeria" aria-label={u.gallery}>
          <div className="wrap">
            <h2 className="tx-h2 tx-gal__title reveal"><Rich text={p.gallery.title} /></h2>
            {p.gallery.rows.map((row, r) => (
              <div className="tx-gal__row" key={r}>
                {row.map((g, k) => {
                  const ar = g.image.width / g.image.height;
                  return (
                    <figure key={k} className="tx-gal__item" data-fmt={ar > 1.15 ? 'h' : ar < .87 ? 'v' : 'c'} style={vars({ '--start': g.at[0], '--span': g.at[1], '--drop': g.drop ?? 0 })}>
                      <Pic image={g.image} sizes={`(min-width: 768px) ${Math.round(g.at[1] * 8.4)}vw, 100vw`} />
                      {g.caption && <figcaption className="tx-cap"><span className="tx-red">{r + 1}.{k + 1}</span> {l(g.caption)}</figcaption>}
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 06 · Ficha y créditos */}
      <section className="tx-specs" {...tone('black')} data-shot="21-ficha">
        <div className="wrap">
          <Fit as="h2" className="tx-specs__word">{l(p.specs.word)}</Fit>
          <div className="tx-specs__grid">
            <div className="tx-specs__type">
              <h3 className="tx-micro">{u.type}</h3>
              <ul>{p.specs.typefaces.map((f) => <li key={f.name}><span className={`tx-face tx-face--${f.style}`} aria-hidden="true">{f.sample}</span><span><b>{f.name}</b><br />{l(f.role)}</span></li>)}</ul>
            </div>
            <div className="tx-specs__pal">
              <h3 className="tx-micro">{u.palette}</h3>
              <ul>{p.specs.palette.map((c) => <li key={c.hex} style={vars({ '--c': c.hex })}><i /><b>{l(c.name)}</b><span>{c.hex}</span></li>)}</ul>
            </div>
            {p.specs.groups.map((g, k) => <div className="tx-specs__group" key={k}><h3 className="tx-micro">{l(g.title)}</h3><Rows rows={g.rows} /></div>)}
            <div className="tx-specs__group tx-specs__group--wide"><h3 className="tx-micro">{u.credits}</h3><Rows rows={p.credits} /></div>
          </div>
          {p.note && <p className="tx-specs__note tx-micro">{l(p.note)}</p>}
        </div>
      </section>

      {/* 07 · Navegación */}
      <nav className="tx-nav" aria-label={u.nav} data-shot="22-navegacion">
        <Link href={href(prev.to)} rel="prev" className="tx-nav__prev" {...tone('ivory')}>
          <span className="tx-micro"><Icon name="arrow-left" size={14} /> {u.prev}</span>
          <span className="tx-nav__t">{prev.title}</span>
          <span className="tx-micro tx-mute">{prev.sub}</span>
        </Link>
        <Link href={href(next.to)} rel="next" className="tx-nav__next" {...tone('red')}>
          <span className="tx-micro">{u.next} <Icon name="arrow-right" size={14} /></span>
          <Fit>{next.title}</Fit>
          <span className="tx-micro">{next.sub}</span>
        </Link>
      </nav>
    </article>
  );
}
