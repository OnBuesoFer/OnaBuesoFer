import type { Localized } from './content.ts';

/**
 * Modelo de contenido de la plantilla editorial TECH (/tech/<slug>/).
 * Un proyecto = un objeto TechProject en src/config/tech/. Todo lo marcado con
 * «?» es opcional: si falta, el bloque simplemente no se pinta.
 *
 * Texto enriquecido (campos `Rich`): *cursiva serif* · ~texto atenuado~ · \n salto de línea.
 */
export type Rich = Localized;
export type TechTone = 'ivory' | 'black' | 'red' | 'ash' | 'white';

export interface TechImage {
  /** Ruta dentro de src/media/tech/ (p. ej. 'pulso-16/hero.jpg'). Original intacto. */
  file: string;
  width: number;
  height: number;
  alt: Localized;
  /** object-position cuando el módulo recorta la imagen. */
  focus?: string;
  /** Genera y usa una versión en trama de puntos (tinta negra sobre transparente). */
  halftone?: boolean;
}

export interface TechRow { label: Localized; value: Localized }

/** Hero: `cutout` es la misma toma con fondo transparente → el titular queda ENTRE ambas capas. */
export interface TechHero {
  image: TechImage;
  cutout?: TechImage;
  /** Encuadre alternativo para móvil (< 768 px). */
  portrait?: TechImage;
  portraitCutout?: TechImage;
  /** Palabra gigante. Se ajusta sola al ancho. */
  word: string;
  /** Rótulos de esquina: [sup. izq., sup. dcha., inf. izq., inf. dcha.] */
  corners?: Rich[];
  stamp?: TechStamp;
}
export interface TechStamp { big: string; lines: Localized[] }

export type DrawShape =
  | { t: 'r'; x: number; y: number; w: number; h: number; r?: number; fill?: 'ink' | 'red' | 'paper' }
  | { t: 'c'; x: number; y: number; r: number; fill?: 'ink' | 'red' | 'paper' }
  | { t: 'l'; x1: number; y1: number; x2: number; y2: number };
export interface TechDrawing {
  viewBox: [number, number, number, number];
  shapes: DrawShape[];
  dims?: { x1: number; y1: number; x2: number; y2: number; label: string }[];
  marks?: { x: number; y: number; n: string }[];
}

export interface TechPoster {
  tone: TechTone;
  /** Columna inicial y ancho (retícula de 12, escritorio). */
  at: [start: number, span: number];
  /** Proporción CSS: '9 / 16', '4 / 5', '1 / 1', '16 / 9'… */
  ratio: string;
  /** Desplazamiento vertical, en columnas. */
  drop?: number;
  pill?: Localized;
  title?: Rich;
  body?: Rich;
  /** Cifra a sangre, cortada por el borde. */
  numeral?: string;
  /** Patrón de 16 pasos (1 = lleno, 2 = rojo). */
  steps?: (0 | 1 | 2)[];
  image?: TechImage;
  foot?: Localized[];
  align?: 'left' | 'center';
}

export type TechModule =
  /** Índice a sangre: palabra gigante + numerales escalonados. */
  | { kind: 'index'; tone?: TechTone; word: Localized; items: { label: Localized; note?: Localized }[] }
  /** Imagen + texto en columnas descompensadas. */
  | { kind: 'split'; tone?: TechTone; image: TechImage; side: 'left' | 'right'; cols?: number; number?: string; title: Rich; body: Rich[]; rows?: TechRow[] }
  /** Doble página de revista: página de color + página de fichas. */
  | { kind: 'spread'; left: { tone: TechTone; lines: Localized[]; aside?: Rich; note?: Rich }; right: { masthead: Localized; lead?: Rich; entries: { ghost?: string; title: Localized; tag: Localized; body: Rich; image?: TechImage }[] } }
  /** Palabra / banda de imagen / palabra. */
  | { kind: 'sandwich'; tone?: TechTone; top: Localized; bottom: Localized; image: TechImage; left?: Localized[]; right?: Localized[]; badge?: Localized }
  /** Imagen a sangre o con margen, con titular y sello superpuestos. */
  | { kind: 'figure'; image: TechImage; bleed?: boolean; ratio?: string; headline?: Rich; headlineTone?: 'ink' | 'paper' | 'red'; stamp?: TechStamp; corners?: Rich[]; caption?: Rich }
  /** Muro de carteles en proporciones libres. */
  | { kind: 'posters'; tone?: TechTone; title?: Rich; items: TechPoster[] }
  /** Lámina técnica acotada (SVG a partir de datos). */
  | { kind: 'drawing'; tone?: TechTone; title: Rich; drawing: TechDrawing; notes?: { n: string; label: Localized; value: Localized }[] };

export interface TechGalleryItem {
  image: TechImage;
  caption?: Localized;
  at: [start: number, span: number];
  drop?: number;
}

export interface TechProject {
  slug: string;
  /** true = demo: noindex y fuera del sitemap. */
  demo?: boolean;
  title: string;
  subtitle: Localized;
  category: Localized;
  year: string;
  /** Código de archivo. */
  code: string;
  meta: TechRow[];
  summary: Localized;
  hero: TechHero;
  intro: { statement: Rich; notes: { title: Localized; body: Rich }[] };
  modules: TechModule[];
  gallery?: { title: Rich; rows: TechGalleryItem[][] };
  specs: {
    word: Localized;
    typefaces: { name: string; role: Localized; sample: string; style: 'display' | 'ui' | 'serif' }[];
    palette: { name: Localized; hex: string }[];
    groups: { title: Localized; rows: TechRow[] }[];
  };
  credits: TechRow[];
  note?: Localized;
  /** Cartel para redes (scripts/social-poster.mjs). */
  social?: { numeral: string; line: Rich; handle: string; label: Localized };
}
