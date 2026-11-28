import { useRef, type PointerEvent } from 'react';
import { SLOTS, creativeProjects, type CreativeProject } from '../../config/creative.ts';
import { useL, useLang, useT } from '../../lib/i18n.tsx';
import { Link, href, routePath } from '../../lib/router.tsx';
import { Icon } from '../ui/Icon.tsx';
import { ProjectPicture } from '../ui/ProjectPicture.tsx';
import { TaskFlowBoard } from '../taskflow/TaskFlowBoard.tsx';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * 04 — Creative Projects & Exploration (Projects & Services page).
 * A small exhibition rather than a card grid: an editorial header with a
 * status strip, then one bespoke composition per project (`layout` in
 * src/config/creative.ts) and discreet markers for the free slots.
 */
export function CreativeProjects({ index }: { index: string }) {
  const t = useT();
  const c = t.creative;
  const total = creativeProjects.length;
  const free = Math.max(0, SLOTS - total);

  return (
    <section id="creative" className="section lab" data-tone="light" aria-labelledby="creative-title">
      <div className="wrap">
        <header className="lab__head">
          <p className="lab__meta label" aria-hidden="true">
            <span className="num">{index}</span> <span className="label--muted">{c.eyebrow}</span>
          </p>
          <h2 id="creative-title" className="lab__title display">
            <span className="lab__line reveal">{c.title[0]}</span>{' '}
            <span className="lab__line lab__line--2 reveal" style={{ ['--d' as string]: '90ms' }}><em>{c.title[1]}</em></span>
          </h2>
          <p className="lab__intro reveal" style={{ ['--d' as string]: '180ms' }}>{c.intro}</p>

          <dl className="lab__status reveal" aria-label={c.statusLabel} style={{ ['--d' as string]: '260ms' }}>
            <div className="lab__cell">
              <dt className="label label--muted">{c.count}</dt>
              <dd>
                <span className="lab__count num">{pad(total)}<span className="label--muted"> / {pad(SLOTS)}</span></span>
                <span className="lab__slots" aria-hidden="true">
                  {Array.from({ length: SLOTS }, (_, i) => <span key={i} className={i < total ? 'is-on' : ''} />)}
                </span>
              </dd>
            </div>
            <div className="lab__cell">
              <dt className="label label--muted">{c.category}</dt>
              <dd className="label">{c.categoryValue}</dd>
            </div>
            <div className="lab__cell">
              <dt className="label label--muted">{c.state}</dt>
              <dd className="label lab__state"><span className="px lab__blink" aria-hidden="true" /> {c.stateValue}</dd>
            </div>
          </dl>
        </header>

        <ol className="lab__list">
          {creativeProjects.map((p, i) => (
            <li key={p.id} className="lab__item">
              {p.layout === 'app' ? <AppExhibit project={p} n={i + 1} /> : <BlueprintExhibit project={p} n={i + 1} />}
            </li>
          ))}
        </ol>

        {free > 0 && (
          <ul className="lab__next">
            {Array.from({ length: free }, (_, i) => {
              const n = total + i + 1;
              return (
                <li key={n} className="lab__slot reveal" style={{ ['--d' as string]: `${i * 90}ms` }}>
                  <span className="lab__slot-num display num" aria-hidden="true">{pad(n)}</span>
                  <p className="lab__slot-text">
                    <span className="label">{c.next} — {c.soon}</span>
                    <span className="label label--muted">{c.slot} {pad(n)} · {c.reserved}<span className="lab__caret" aria-hidden="true" /></span>
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

/** Exhibit — System Blueprint: a technical sheet with the hero drawing as the plate. */
function BlueprintExhibit({ project: p, n }: { project: CreativeProject; n: number }) {
  if (!p.image) return null;
  const img = p.image;
  const t = useT();
  const l = useL();
  const lang = useLang();
  const c = t.creative;
  const [first, ...rest] = p.title.split(' ');
  const figRef = useRef<HTMLDivElement>(null);
  const readRef = useRef<HTMLSpanElement>(null);

  // Crosshair + grid coordinates (in 24 px cells) — fine pointers only, no re-renders.
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = figRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--x', `${x}px`);
    el.style.setProperty('--y', `${y}px`);
    if (readRef.current) {
      const cx = Math.floor((x / r.width) * (img.width / 2 / 24));
      const cy = Math.floor((y / r.height) * (img.height / 2 / 24));
      readRef.current.textContent = `C${pad(cx)} · R${pad(cy)}`;
    }
  };

  return (
    <article className="exh exh--plan" aria-labelledby={`${p.id}-title`}>
      <div className="exh__text">
        <p className="exh__kicker label">
          <span className="num">{pad(n)}</span> · {c.exhibit} <span className="label--muted">/ {l(p.type)}</span>
        </p>
        <h3 id={`${p.id}-title`} className="exh__title display reveal">
          {first}<br /><em>{rest.join(' ')}</em>
        </h3>
        <p className="exh__desc reveal">{l(p.description)}</p>
        {p.specs && (
          <dl className="exh__specs reveal" aria-label={c.specs}>
            {p.specs.map((s) => (
              <div key={s.value}>
                <dt className="label label--muted">{l(s.label)}</dt>
                <dd className="num">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <Link href={href(routePath({ name: 'home', lang }), 'top')} className="exh__link label link-u">
          {c.viewHero} <Icon name="arrow-ne" size={12} />
        </Link>
      </div>

      <figure className="exh__plate reveal" style={{ ['--d' as string]: '120ms' }}>
        <p className="exh__dim label" aria-hidden="true">
          <span>{c.figure} {pad(n)} — {p.title}</span>
          <span className="label--muted">{c.scale}</span>
        </p>
        <div
          ref={figRef}
          className="exh__sheet"
          onPointerMove={onMove}
          onPointerLeave={() => figRef.current?.style.removeProperty('--x')}
        >
          <ProjectPicture image={img} className="exh__img" sizes="(min-width: 1024px) 60vw, 95vw" />
          <span className="exh__sweep" aria-hidden="true" />
          <span className="exh__cross" aria-hidden="true"><span ref={readRef} className="exh__read label" /></span>
          <span className="exh__mark exh__mark--tl" aria-hidden="true" />
          <span className="exh__mark exh__mark--tr" aria-hidden="true" />
          <span className="exh__mark exh__mark--bl" aria-hidden="true" />
          <span className="exh__mark exh__mark--br" aria-hidden="true" />
        </div>
        <figcaption className="exh__ruler label label--muted" aria-hidden="true">
          {Array.from({ length: img.width / 2 / 120 + 1 }, (_, i) => <span key={i}>{i * 120}</span>)}
        </figcaption>
      </figure>
    </article>
  );
}

/** Exhibit — an interactive Lab experiment: spec sheet + the live app, read-only, in a browser frame. */
function AppExhibit({ project: p, n }: { project: CreativeProject; n: number }) {
  const t = useT();
  const l = useL();
  const lang = useLang();
  const c = t.creative;
  const [first, ...rest] = p.title.split(' ');
  const demoHref = href(routePath({ name: 'lab', lang, slug: p.demo ?? 'taskflow' }));

  return (
    <article className="exh exh--plan exh--app" aria-labelledby={`${p.id}-title`}>
      <div className="exh__text">
        <p className="exh__kicker label">
          <span className="num">{pad(n)}</span> · {c.exhibit} <span className="label--muted">/ {l(p.type)}</span>
        </p>
        <h3 id={`${p.id}-title`} className="exh__title display reveal">
          {first}<br /><em>{rest.join(' ')}</em>
        </h3>
        <p className="exh__desc reveal">{l(p.description)}</p>
        {p.specs && (
          <dl className="exh__specs reveal" aria-label={c.specs}>
            {p.specs.map((s) => (
              <div key={s.value}>
                <dt className="label label--muted">{l(s.label)}</dt>
                <dd className="num">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <Link href={demoHref} className="btn exh__demo">
          {c.tryDemo} <span className="btn__arrow"><Icon name="arrow-ne" size={14} /></span>
        </Link>
      </div>

      <figure className="exh__plate reveal" style={{ ['--d' as string]: '120ms' }}>
        <p className="exh__dim label" aria-hidden="true">
          <span>{c.figure} {pad(n)} — {p.title}</span>
          <span className="label--muted">{c.livePreview}</span>
        </p>
        <Link href={demoHref} className="exh__app" aria-label={`${c.tryDemo}: ${p.title}`}>
          <span className="exh__app-bar" aria-hidden="true">
            <span /><span /><span />
            <span className="exh__app-url label">ona/lab/{p.demo}</span>
          </span>
          <span className="exh__app-view">
            <TaskFlowBoard preview />
          </span>
        </Link>
      </figure>
    </article>
  );
}
