import { useCallback, useEffect, useRef, useState } from 'react';
import { WEDDING_CELLS, photographyPage, services } from '../config/services.ts';
import { Link, href, routePath } from '../lib/router.tsx';
import { useL, useLang, useT } from '../lib/i18n.tsx';
import { Icon } from '../components/ui/Icon.tsx';
import { ProjectPicture } from '../components/ui/ProjectPicture.tsx';
import { SocialLinks } from '../components/ui/SocialLinks.tsx';

const pad = (n: number) => String(n).padStart(2, '0');
const TOTAL = 3;

/**
 * 01 PH — Photography sub-page of Projects & Services
 * (/projects-services/photography/). Intro reuses the services page pattern;
 * then three series, each with its own composition:
 *   Sport → horizontal carousel · Weddings → static 4 × 2 grid ·
 *   Landscape → masonry columns.
 * Content: `services` (PH) and `photographyPage` in src/config/services.ts.
 */
export function PhotographyPage() {
  const t = useT();
  const l = useL();
  const lang = useLang();
  const s = t.services;
  const ph = services.find((x) => x.id === 'photography')!;
  const back = href(routePath({ name: 'services', lang }), 'services');

  return (
    <div className="svc ph">
      <section className="svc-intro" data-tone="light" aria-labelledby="ph-title">
        <div className="wrap">
          <Link href={back} className="case__back label">
            <Icon name="arrow-left" size={14} /> {s.title}
          </Link>
          <div className="svc-intro__grid">
            <p className="svc-intro__meta label" aria-hidden="true">
              <span className="num">01</span> <span className="label--muted">{ph.code} · {s.photo.eyebrow}</span>
            </p>
            <PhotoTitle text={s.photo.title} />
            <p className="svc-intro__body reveal">{l(ph.statement)}</p>
            <div className="svc-intro__aside reveal">
              <p className="label label--muted">{s.services.offer}</p>
              <ul className="svc-intro__chips">
                {ph.offerings.map((o) => <li key={o.en} className="label">{l(o)}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="ph-series" data-tone="light" aria-label={s.photo.sections} role="region">
        <div className="wrap">
          <SportCarousel />
          <WeddingsGrid />
          <LandscapeMasonry />

          <footer className="ph-end">
            <p className="ph-end__text">{s.photo.contact}</p>
            <SocialLinks className="ph-end__links" exclude={['email']} />
            <Link href={back} className="ph-end__back label link-u">
              <Icon name="arrow-left" size={12} /> {s.title}
            </Link>
          </footer>
        </div>
      </div>
    </div>
  );
}

/**
 * Page title with a letter reveal: each letter rises out of its own mask in a
 * staggered wave, then a hairline draws underneath and a brand pixel settles at
 * its end. Pure CSS (transforms + opacity), no layout shift; screen readers get
 * the plain text. Static under prefers-reduced-motion and without JS.
 */
function PhotoTitle({ text }: { text: string }) {
  const chars = Array.from(text);
  return (
    <h1 id="ph-title" className="svc-intro__title display ph-title" style={{ ['--n' as string]: chars.length }}>
      <span className="sr-only">{text}</span>
      <span className="ph-title__word" aria-hidden="true">
        {chars.map((c, i) => (
          <span key={i} className="ph-title__mask">
            <span className="ph-title__char" style={{ ['--i' as string]: i }}>{c}</span>
          </span>
        ))}
      </span>
      <span className="ph-title__rule" aria-hidden="true"><span className="px" /></span>
    </h1>
  );
}

/** Shared series heading: index / label on top, title, concise text aligned on the right. */
function SeriesHead({ n, id, title, text, animate = true }: { n: number; id: string; title: string; text: string; animate?: boolean }) {
  const t = useT();
  return (
    <header className="ph-head">
      <p className="ph-head__meta label">
        <span className="num">{pad(n)}</span>
        <span className="label--muted"> / {pad(TOTAL)} · {t.services.photo.eyebrow}</span>
      </p>
      <h2 id={id} className={`ph-head__title display ${animate ? 'reveal' : ''}`}>{title}</h2>
      <p className={`ph-head__text ${animate ? 'reveal' : ''}`}>{text}</p>
    </header>
  );
}

/** Sport — horizontal carousel (scroll-snap + prev/next): every photo keeps its own
 *  proportions at a shared height (no cropping); the image grows on hover. */
function SportCarousel() {
  const t = useT();
  const p = t.services.photo;
  const { images, slots } = photographyPage.sport;
  const count = Math.max(images.length, images.length ? 0 : slots);
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    // Slides have different widths: move most of a screen, scroll-snap settles on a photo.
    const step = el.clientWidth * 0.8;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step, behavior: smooth ? 'smooth' : 'auto' });
  };

  return (
    <section id="sport" className="ph-sec ph-sport" aria-labelledby="ph-sport-title">
      <SeriesHead n={1} id="ph-sport-title" title={p.sport.title} text={p.sport.text} />
      <div className="ph-sport__controls">
        <button type="button" className="icon-btn" onClick={() => go(-1)} disabled={edge.start} aria-label={p.prev} aria-controls="ph-sport-track">
          <Icon name="arrow-left" size={18} />
        </button>
        <button type="button" className="icon-btn" onClick={() => go(1)} disabled={edge.end} aria-label={p.next} aria-controls="ph-sport-track">
          <Icon name="arrow-right" size={18} />
        </button>
      </div>
      <ul id="ph-sport-track" ref={track} className="ph-sport__track" tabIndex={0} aria-label={p.sport.title}>
        {Array.from({ length: count }, (_, i) => {
          const img = images[i];
          return (
            <li key={img?.file ?? i} className="ph-sport__slide" style={{ ['--ar' as string]: img ? `${img.width} / ${img.height}` : '4 / 5' }}>
              <div className="ph-sport__frame">
                {img ? (
                  <ProjectPicture image={img} className="ph-sport__img" sizes="(min-width: 1024px) 60vw, 86vw" />
                ) : (
                  <div className="ph-blank" role="img" aria-label={`${p.photo} ${pad(i + 1)} — ${p.pending}`} />
                )}
              </div>
              <span className="ph-sport__num label label--muted num" aria-hidden="true">{pad(i + 1)}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Weddings — static 4 × 2 grid of exactly 8 cells. No words, no motion. */
function WeddingsGrid() {
  const t = useT();
  const p = t.services.photo;
  const { images } = photographyPage.weddings;
  return (
    <section id="weddings" className="ph-sec ph-wed" aria-labelledby="ph-wed-title">
      <SeriesHead n={2} id="ph-wed-title" title={p.weddings.title} text={p.weddings.text} animate={false} />
      <ul className="ph-wed__grid">
        {Array.from({ length: WEDDING_CELLS }, (_, i) => {
          const img = images[i];
          return (
            <li key={img?.file ?? `cell-${i}`} className="ph-wed__cell">
              {img ? <ProjectPicture image={img} className="ph-wed__img" sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw" /> : <div className="ph-blank" aria-hidden="true" />}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Landscape — masonry columns: every photo keeps its own proportions (no cropping). */
function LandscapeMasonry() {
  const t = useT();
  const p = t.services.photo;
  const { images } = photographyPage.landscape;
  return (
    <section id="landscape" className="ph-sec ph-land" aria-labelledby="ph-land-title">
      <SeriesHead n={3} id="ph-land-title" title={p.landscape.title} text={p.landscape.text} />
      <ul className="ph-land__masonry">
        {images.map((img, i) => (
          <li key={img.file} className="ph-land__item reveal" style={{ ['--d' as string]: `${(i % 3) * 80}ms` }}>
            <ProjectPicture image={img} className="ph-land__img" sizes="(min-width: 1024px) 31vw, 48vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}
