import { useL } from '../../lib/i18n.tsx';
import type { TechDrawing, TechModule, TechPoster } from '../../types/tech.ts';
import { Corners, Fit, Pic, Rich, Rows, Stamp, Steps, tone, vars } from './primitives.tsx';

type M<K extends TechModule['kind']> = Extract<TechModule, { kind: K }>;
const n2 = (i: number) => String(i).padStart(2, '0');

function IndexModule({ m }: { m: M<'index'> }) {
  const l = useL();
  return (
    <section className="tx-index" {...tone(m.tone ?? 'black')}>
      <Fit as="h2" className="tx-index__word">{l(m.word)}</Fit>
      <ol className="tx-index__list wrap">
        {m.items.map((it, i) => (
          <li key={i} className="reveal" style={vars({ '--d': `${i * 60}ms` })}>
            <span className="tx-index__n" aria-hidden="true">{i + 1}</span>
            <span className="tx-index__t"><b>{l(it.label)}</b>{it.note && <span>{l(it.note)}</span>}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function SplitModule({ m }: { m: M<'split'> }) {
  return (
    <section className={`tx-split tx-split--${m.side}`} {...tone(m.tone)} style={vars({ '--cols-img': m.cols ?? 7 })}>
      <figure className="tx-split__img"><Pic image={m.image} sizes="(min-width: 768px) 60vw, 100vw" /></figure>
      <div className="tx-split__txt">
        {m.number && <p className="tx-num" aria-hidden="true">{m.number}</p>}
        <h2 className="tx-h2 reveal"><Rich text={m.title} /></h2>
        <div className="tx-prose">{m.body.map((b, i) => <p key={i}><Rich text={b} /></p>)}</div>
        {m.rows && <Rows rows={m.rows} />}
      </div>
    </section>
  );
}

function SpreadModule({ m }: { m: M<'spread'> }) {
  const l = useL();
  return (
    <section className="tx-spread" data-tone="light" data-ink="ash">
      <div className="tx-spread__book wrap">
        <div className="tx-page tx-page--l" {...tone(m.left.tone)}>
          <h2 className="tx-page__lines">{m.left.lines.map((x, i) => <Fit key={i}>{l(x)}</Fit>)}</h2>
          <div className="tx-page__foot">
            {m.left.aside && <p className="tx-page__aside"><Rich text={m.left.aside} /></p>}
            {m.left.note && <p className="tx-micro"><Rich text={m.left.note} /></p>}
          </div>
        </div>
        <div className="tx-page tx-page--r" {...tone('ivory')}>
          <p className="tx-page__mast tx-serif">{l(m.right.masthead)}</p>
          {m.right.lead && <p className="tx-page__lead"><Rich text={m.right.lead} /></p>}
          <ul className="tx-entries">
            {m.right.entries.map((e, i) => (
              <li key={i}>
                <div className="tx-entry__img">{e.ghost && <span aria-hidden="true">{e.ghost}</span>}{e.image && <Pic image={e.image} sizes="240px" />}</div>
                <div><h3>{l(e.title)}</h3><p className="tx-entry__tag">{l(e.tag)}</p><p className="tx-entry__body"><Rich text={e.body} /></p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SandwichModule({ m }: { m: M<'sandwich'> }) {
  const l = useL();
  return (
    <section className="tx-sand" {...tone(m.tone ?? 'white')}>
      <div className="wrap">
        <Fit as="h2">{l(m.top)}</Fit>
        <div className="tx-sand__band">
          <div className="tx-sand__side">{m.left?.map((x, i) => <span key={i}>{l(x)}</span>)}</div>
          <figure><Pic image={m.image} sizes="(min-width: 768px) 45vw, 100vw" />{m.badge && <figcaption>{l(m.badge)}</figcaption>}</figure>
          <div className="tx-sand__side tx-sand__side--r">{m.right?.map((x, i) => <span key={i}>{l(x)}</span>)}</div>
        </div>
        <Fit as="p">{l(m.bottom)}</Fit>
      </div>
    </section>
  );
}

function FigureModule({ m }: { m: M<'figure'> }) {
  return (
    <section className={`tx-figure ${m.bleed ? 'tx-figure--bleed' : 'wrap'}`} data-tone="light" data-ink="ivory">
      <figure>
        <div className="tx-figure__frame" style={vars({ '--ratio': m.ratio ?? `${m.image.width} / ${m.image.height}` })}>
          <Pic image={m.image} />
          {m.corners && <Corners items={m.corners} />}
          {m.headline && <h2 className="tx-figure__head" data-c={m.headlineTone ?? 'paper'}><Rich text={m.headline} /></h2>}
          {m.stamp && <Stamp stamp={m.stamp} />}
        </div>
        {m.caption && <figcaption className="tx-cap"><Rich text={m.caption} /></figcaption>}
      </figure>
    </section>
  );
}

function Poster({ p }: { p: TechPoster }) {
  const l = useL();
  return (
    <article className={`tx-poster tx-poster--${p.align ?? 'left'} ${p.image ? 'has-img' : ''}`} {...tone(p.tone)}
      style={vars({ '--start': p.at[0], '--span': p.at[1], '--ratio': p.ratio, '--drop': p.drop ?? 0 })}>
      {p.image && <Pic image={p.image} className="tx-poster__img" sizes="(min-width: 768px) 45vw, 100vw" />}
      {p.numeral && <span className="tx-poster__num" aria-hidden="true">{p.numeral}</span>}
      <div className="tx-poster__in">
        {p.pill && <span className="tx-pill">{l(p.pill)}</span>}
        {p.steps && <Steps pattern={p.steps} />}
        {p.title && <h3 className="tx-poster__title"><Rich text={p.title} /></h3>}
        {p.body && <p className="tx-poster__body"><Rich text={p.body} /></p>}
        {p.foot && <p className="tx-poster__foot">{p.foot.map((f, i) => <span key={i}>{l(f)}</span>)}</p>}
      </div>
    </article>
  );
}

function PostersModule({ m }: { m: M<'posters'> }) {
  return (
    <section className="tx-posters" {...tone(m.tone)}>
      <div className="wrap">
        {m.title && <h2 className="tx-h2 tx-posters__title reveal"><Rich text={m.title} /></h2>}
        <div className="tx-posters__grid">{m.items.map((p, i) => <Poster key={i} p={p} />)}</div>
      </div>
    </section>
  );
}

function Drawing({ d, label }: { d: TechDrawing; label: string }) {
  return (
    <svg className="tx-draw" viewBox={d.viewBox.join(' ')} role="img" aria-label={label}>
      {d.shapes.map((s, i) => {
        const k = { key: i, 'data-f': s.t === 'l' ? undefined : s.fill };
        const { key, ...rest } = k;
        return s.t === 'r' ? <rect key={key} {...rest} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.r ?? 0} /> :
          s.t === 'c' ? <circle key={key} {...rest} cx={s.x} cy={s.y} r={s.r} /> :
          <line key={key} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} />;
      })}
      {d.dims?.map((m, i) => {
        const vert = m.x1 === m.x2;
        const cx = (m.x1 + m.x2) / 2, cy = (m.y1 + m.y2) / 2;
        return (
          <g key={`d${i}`} className="tx-draw__dim">
            <line x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} />
            {[[m.x1, m.y1], [m.x2, m.y2]].map(([x, y], j) => <line key={j} x1={x! - (vert ? .4 : 0)} y1={y! - (vert ? 0 : .4)} x2={x! + (vert ? .4 : 0)} y2={y! + (vert ? 0 : .4)} />)}
            <text x={cx} y={cy} dy={vert ? 0 : -.4} transform={vert ? `rotate(-90 ${cx} ${cy}) translate(0 -.4)` : undefined}>{m.label}</text>
          </g>
        );
      })}
      {d.marks?.map((m, i) => <g key={`m${i}`} className="tx-draw__mark"><circle cx={m.x} cy={m.y} r={.72} /><text x={m.x} y={m.y} dy=".27">{m.n}</text></g>)}
    </svg>
  );
}

function DrawingModule({ m }: { m: M<'drawing'> }) {
  const l = useL();
  return (
    <section className="tx-drawing" {...tone(m.tone)}>
      <div className="wrap">
        <h2 className="tx-h2 tx-drawing__title reveal"><Rich text={m.title} /></h2>
        <div className="tx-drawing__sheet" tabIndex={0}><Drawing d={m.drawing} label={l(m.title).replace(/[*~\n]/g, ' ')} /></div>
        {m.notes && <ul className="tx-drawing__notes">{m.notes.map((x) => <li key={x.n}><span className="tx-dot">{x.n}</span><b>{l(x.label)}</b><span>{l(x.value)}</span></li>)}</ul>}
      </div>
    </section>
  );
}

/** Despacha cada módulo a su componente. Para añadir un tipo: types/tech.ts + aquí + tech.css. */
export function Module({ module: m, index }: { module: TechModule; index: number }) {
  const inner =
    m.kind === 'index' ? <IndexModule m={m} /> :
    m.kind === 'split' ? <SplitModule m={m} /> :
    m.kind === 'spread' ? <SpreadModule m={m} /> :
    m.kind === 'sandwich' ? <SandwichModule m={m} /> :
    m.kind === 'figure' ? <FigureModule m={m} /> :
    m.kind === 'posters' ? <PostersModule m={m} /> :
    <DrawingModule m={m} />;
  return <div data-shot={`${n2(index + 4)}-${m.kind}`}>{inner}</div>;
}
