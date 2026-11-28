import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { useL } from '../../lib/i18n.tsx';
import { emLeft, emWidth } from '../../lib/fit.ts';
import { techSrcSet, techUrl } from '../../lib/techMedia.ts';
import { techWidths } from '../../lib/techVariants.ts';
import type { TechImage, TechRow, TechStamp, TechTone } from '../../types/tech.ts';
import type { Localized } from '../../types/content.ts';

/** data-tone del sitio (cabecera, foco, logo) que corresponde a cada tono editorial. */
export const siteTone = (t: TechTone): 'light' | 'black' => (t === 'black' || t === 'red' ? 'black' : 'light');
export const tone = (t: TechTone = 'ivory') => ({ 'data-tone': siteTone(t), 'data-ink': t });
export const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** *serif cursiva* · ~atenuado~ · saltos de línea. */
export function Rich({ text }: { text: Localized }) {
  const l = useL();
  return (
    <>
      {l(text).split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(/(\*[^*]+\*|~[^~]+~)/).filter(Boolean).map((s, j): ReactNode =>
            s.startsWith('*') ? <em key={j} className="tx-serif">{s.slice(1, -1)}</em> :
            s.startsWith('~') ? <span key={j} className="tx-mute">{s.slice(1, -1)}</span> : s)}
        </Fragment>
      ))}
    </>
  );
}

/** Palabra ajustada al 100 % del ancho de su contenedor, recortada a altura de mayúscula. */
export function Fit({ children, className = '', as: As = 'span', hidden }: { children: string; className?: string; as?: 'span' | 'p' | 'h2'; hidden?: boolean }) {
  return (
    <As className={`tx-fit ${className}`} aria-hidden={hidden || undefined}>
      <span className="tx-fit__in" style={vars({ '--em': emWidth(children).toFixed(3), '--lsb': `${-emLeft(children)}em` })}>{children}</span>
    </As>
  );
}

export function Pic({ image, sizes = '100vw', className = '', eager, decorative }: { image: TechImage; sizes?: string; className?: string; eager?: boolean; decorative?: boolean }) {
  const l = useL();
  return (
    <img
      className={`tx-pic ${className}`}
      src={techUrl(image, techWidths(image.width).at(-1)!)} srcSet={techSrcSet(image)} sizes={sizes}
      width={image.width} height={image.height}
      alt={decorative ? '' : l(image.alt)}
      loading={eager ? 'eager' : 'lazy'} decoding="async"
      style={image.focus ? { objectPosition: image.focus } : undefined}
    />
  );
}

export function Rows({ rows, className = '' }: { rows: TechRow[]; className?: string }) {
  const l = useL();
  return (
    <dl className={`tx-rows ${className}`}>
      {rows.map((r, i) => <div key={i}><dt>{l(r.label)}</dt><dd>{l(r.value)}</dd></div>)}
    </dl>
  );
}

export function Stamp({ stamp }: { stamp: TechStamp }) {
  const l = useL();
  return (
    <div className="tx-stamp">
      <span className="tx-stamp__big">{stamp.big}</span>
      <span className="tx-stamp__lines">{stamp.lines.map((x, i) => <span key={i}>{l(x)}</span>)}</span>
    </div>
  );
}

export function Corners({ items }: { items: Localized[] }) {
  return <div className="tx-corners">{items.map((c, i) => <p key={i} className="tx-micro"><Rich text={c} /></p>)}</div>;
}

/** Patrón de 16 pasos: el «píxel» de la marca, en su versión impresa. */
export function Steps({ pattern }: { pattern: (0 | 1 | 2)[] }) {
  return <div className="tx-steps" aria-hidden="true">{pattern.map((s, i) => <i key={i} data-on={s} />)}</div>;
}
