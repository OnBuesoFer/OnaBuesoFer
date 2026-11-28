import type { Localized } from '../../types/content.ts';
import type { DrawShape, TechImage, TechProject } from '../../types/tech.ts';

/* PULSO 16 — proyecto personal (producto ficticio). */

const t = (es: string, en: string): Localized => ({ es, en });
const same = (s: string): Localized => ({ es: s, en: s });
const img = (name: string, width: number, height: number, es: string, en: string, extra: Partial<TechImage> = {}): TechImage =>
  ({ file: `pulso-16/${name}`, width, height, alt: t(es, en), ...extra });

const hero = img('hero.jpg', 2400, 1500, 'Secuenciador negro con teclas rojas y marfil sobre fondo rojo continuo.', 'Black sequencer with red and ivory keys on a seamless red backdrop.');
const heroCut = img('hero-recorte.webp', 2400, 1500, '', '');
const heroV = img('hero-vertical.jpg', 1500, 2000, 'El secuenciador negro visto desde arriba, en diagonal, sobre rojo.', 'The black sequencer seen diagonally from above, on red.');
const heroVCut = img('hero-vertical-recorte.webp', 1500, 2000, '', '');
const top = img('cenital.jpg', 2400, 1600, 'Vista cenital de la edición marfil: altavoz, pantalla, mandos, faders y dieciséis teclas.', 'Top view of the ivory edition: speaker, screen, knobs, faders and sixteen keys.');
const knobs = img('macro-mandos.jpg', 1600, 2000, 'Macro de los mandos moleteados y el dial rojo de tempo.', 'Macro of the knurled knobs and the red tempo dial.');
const keys = img('macro-teclas.jpg', 1600, 1600, 'Macro de las teclas numeradas con luz dura.', 'Macro of the numbered keys in hard light.');
const rear = img('trasera.jpg', 2400, 1000, 'Panel trasero de la edición negra con diez conexiones.', 'Rear panel of the black edition with ten jacks.');
const rearPoster = img('trasera-cartel.jpg', 1600, 1600, 'Esquina trasera de la edición negra con sus tomas.', 'Rear corner of the black edition with its jacks.');
const upright = img('vertical.jpg', 1600, 2133, 'Edición marfil apoyada en vertical contra un fondo gris.', 'Ivory edition standing upright against a grey backdrop.');
const windowLight = img('ventana.jpg', 2400, 1600, 'Edición marfil sobre una mesa con la sombra de una ventana.', 'Ivory edition on a table under a window shadow.');
const exploded = img('despiece.jpg', 1600, 2133, 'Despiece en cuatro capas: controles, carcasa, placa y base.', 'Four-layer exploded view: controls, shell, board and base.');
const pair = img('pareja.jpg', 2000, 2000, 'Ediciones marfil y negra en paralelo, vistas desde arriba.', 'Ivory and black editions in parallel, seen from above.');
const tempo = img('tempo.jpg', 1600, 1600, 'Dial rojo de tempo visto desde arriba, con su escala impresa.', 'Red tempo dial from above with its printed scale.');

// Lámina técnica: la misma geometría (cm) que el modelo.
const shapes: DrawShape[] = [{ t: 'r', x: -16, y: -10, w: 32, h: 20, r: 1.5 }, { t: 'r', x: -15.55, y: -9.55, w: 31.1, h: 19.1, r: 1.1 }, { t: 'r', x: -6.9, y: -8.5, w: 8.6, h: 5.8, r: .35, fill: 'ink' }];
for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) if (Math.hypot(x, y) * .6 < 2.95) shapes.push({ t: 'c', x: -11.4 + x * .6, y: -5.6 + y * .6, r: .17 });
for (const y of [-7.05, -4.15]) for (const x of [3.85, 6.6, 9.35]) shapes.push({ t: 'c', x, y, r: 1.08 }, { t: 'c', x, y, r: .92 });
shapes.push({ t: 'c', x: 12.85, y: -5.6, r: 2.1, fill: 'red' }, { t: 'l', x1: 12.85, y1: -5.6, x2: 13.7, y2: -7.2 });
[.9, -.4, .3, -1.1, .6, 1.2, -.7, .1].forEach((d, i) => { const x = -12.95 + 3.7 * i; shapes.push({ t: 'l', x1: x, y1: -1.65, x2: x, y2: 1.85 }, { t: 'r', x: x - .8, y: .1 + d - .46, w: 1.6, h: .92, r: .12, fill: 'paper' }); });
for (let i = 0; i < 16; i++) shapes.push({ t: 'r', x: -12.95 + 3.7 * (i % 8) - 1.44, y: (i < 8 ? 4.3 : 7.6) - 1.44, w: 2.88, h: 2.88, r: .3, ...(i === 0 || i === 11 ? { fill: 'red' as const } : {}) });
// alzado
shapes.push({ t: 'r', x: -16, y: 13.2, w: 32, h: 1.55, r: .3 }, { t: 'r', x: -16, y: 14.8, w: 32, h: 1, r: .3 }, { t: 'r', x: -14.3, y: 15.8, w: 1.8, h: .45 }, { t: 'r', x: 12.5, y: 15.8, w: 1.8, h: .45 });
for (let i = 0; i < 8; i++) shapes.push({ t: 'r', x: -12.95 + 3.7 * i - 1.44, y: 12.75, w: 2.88, h: .45, r: .1 });
shapes.push({ t: 'r', x: 10.75, y: 11.75, w: 4.2, h: 1, r: .15, fill: 'red' });

export const pulso16: TechProject = {
  slug: 'pulso-16',
  demo: true,
  title: 'Pulso 16',
  subtitle: t('secuenciador modular de sobremesa', 'a modular desktop sequencer'),
  category: t('Hardware — Síntesis de audio', 'Hardware — Audio synthesis'),
  year: '2026',
  code: 'OBF—T/016',
  meta: [
    { label: t('Ámbito', 'Scope'), value: t('Producto, panel e identidad', 'Product, panel and identity') },
    { label: t('Tipo', 'Type'), value: t('Proyecto personal', 'Personal project') },
    { label: t('Edición', 'Edition'), value: t('Marfil / Negro', 'Ivory / Black') },
    { label: t('Formato', 'Format'), value: same('320 × 200 × 38 mm') },
  ],
  summary: t('Pulso 16: secuenciador modular de sobremesa con dieciséis pasos físicos y un solo dial de tempo.', 'Pulso 16: a modular desktop sequencer with sixteen physical steps and a single tempo dial.'),

  hero: {
    image: hero, cutout: heroCut, portrait: heroV, portraitCutout: heroVCut,
    word: 'PULSO',
    corners: [t('Pulso 16\nEdición negra', 'Pulso 16\nBlack edition'), t('Ref. OBF—T/016\n2026', 'Ref. OBF—T/016\n2026'), t('Dieciséis pasos,\nuna sola superficie', 'Sixteen steps,\none single surface'), t('Escala 1:1\n320 × 200 mm', 'Scale 1:1\n320 × 200 mm')],
  },

  intro: {
    statement: t('Un instrumento que se lee de un vistazo y se aprende con las manos. ~Sin menús, sin dobles fondos:~ *lo que ves es lo que suena.*', 'An instrument you read at a glance and learn with your hands. ~No menus, no false bottoms:~ *what you see is what you hear.*'),
    notes: [
      { title: t('Enfoque', 'Approach'), body: t('Cada función tiene un control físico y una posición fija. El panel es a la vez interfaz, partitura y manual.', 'Every function has one physical control in one fixed place. The panel is interface, score and manual at once.') },
      { title: t('Problema', 'Problem'), body: t('Los equipos compactos esconden parámetros tras pantallas pequeñas. En directo, buscar es llegar tarde.', 'Compact gear hides parameters behind small screens. On stage, searching means arriving late.') },
      { title: t('Dirección de diseño', 'Design direction'), body: t('Dos tintas, una retícula de 37 mm y un único acento rojo reservado a lo que marca el tiempo.', 'Two inks, a 37 mm grid and a single red accent reserved for whatever keeps time.') },
    ],
  },

  modules: [
    {
      kind: 'index', word: t('PIEZAS', 'PARTS'),
      items: [
        { label: t('Tacto', 'Touch'), note: t('16 teclas mecánicas', '16 mechanical keys') },
        { label: t('Nivel', 'Level'), note: t('8 faders de 35 mm', '8 faders, 35 mm') },
        { label: t('Timbre', 'Timbre'), note: t('6 mandos moleteados', '6 knurled knobs') },
        { label: t('Tempo', 'Tempo'), note: t('1 dial de 42 mm', '1 dial, 42 mm') },
        { label: t('Conexión', 'Patch'), note: t('10 tomas traseras', '10 rear jacks') },
      ],
    },
    {
      kind: 'split', tone: 'black', image: knobs, side: 'left', cols: 7, number: '01',
      title: t('El rojo\n*marca el tiempo*', 'Red\n*keeps time*'),
      body: [t('Seis mandos negros modelan el sonido. El séptimo, tres veces mayor, gobierna el tempo y es el único que se encuentra a ciegas.', 'Six black knobs shape the sound. The seventh, three times larger, rules the tempo and is the one you can find blind.'), t('El moleteado de 64 dientes da agarre con las manos húmedas y deja leer la posición con la yema.', 'The 64-tooth knurl grips with damp hands and lets a fingertip read its position.')],
      rows: [{ label: t('Diámetro', 'Diameter'), value: same('42 mm') }, { label: t('Recorrido', 'Travel'), value: same('270°') }, { label: t('Rango', 'Range'), value: same('20 — 300 BPM') }],
    },
    {
      kind: 'spread',
      left: { tone: 'red', lines: [t('DOS', 'TWO'), t('TINTAS', 'INKS')], aside: t('*(y una sola máquina)*', '*(and one single machine)*'), note: t('Marfil y negro comparten molde, retícula y rotulación.\nSolo se invierte la tinta.', 'Ivory and black share mould, grid and lettering.\nOnly the ink is reversed.') },
      right: {
        masthead: t('Anatomía', 'Anatomy'),
        lead: t('Tres gestos bastan para tocarlo: pulsar, deslizar y girar. Cada uno tiene su zona, su material y su distancia.', 'Three gestures are enough to play it: press, slide and turn. Each has its own zone, material and spacing.'),
        entries: [
          { ghost: 'A', title: t('Pulsar', 'Press'), tag: t('Fila inferior', 'Lower row'), body: t('Dieciséis teclas con recorrido de 1,8 mm. Las de apoyo, en tinta contraria.', 'Sixteen keys with 1.8 mm travel. Downbeats in the opposite ink.'), image: keys },
          { ghost: 'B', title: t('Deslizar', 'Slide'), tag: t('Franja central', 'Middle band'), body: t('Ocho faders alineados con las ocho columnas: se mezcla donde se toca.', 'Eight faders aligned with the eight columns: you mix where you play.'), image: { ...top, focus: '30% 62%' } },
          { ghost: 'C', title: t('Girar', 'Turn'), tag: t('Cabecera', 'Header'), body: t('Seis mandos para el timbre y un dial para el tempo, sin doble función.', 'Six knobs for timbre and one dial for tempo, with no second function.'), image: tempo },
        ],
      },
    },
    {
      kind: 'sandwich', top: t('MARCA EL', 'KEEP THE'), bottom: t('TIEMPO', 'TEMPO'), image: { ...keys, halftone: true, focus: '50% 58%' },
      left: [t('120.00 BPM', '120.00 BPM'), t('Compás 4/4', '4/4 time')], right: [same('OBF—T/016'), t('Marfil & Negro', 'Ivory & Black')], badge: t('Fig. 2 — Teclas 01 a 12', 'Fig. 2 — Keys 01 to 12'),
    },
    {
      kind: 'figure', bleed: true, ratio: '16 / 10', image: windowLight, headlineTone: 'ink',
      headline: t('Hecho para\n*quedarse*\n*en la mesa*', 'Made to\n*stay on*\n*the desk*'),
      stamp: { big: 'N.º16', lines: [t('Serie de archivo', 'Archive series'), t('Edición marfil', 'Ivory edition'), t('Luz de mañana', 'Morning light')] },
    },
    {
      kind: 'posters', tone: 'ash', title: t('Cinco carteles\n*para una máquina*', 'Five posters\n*for one machine*'),
      items: [
        { tone: 'red', at: [1, 4], ratio: '9 / 16', align: 'center', pill: t('Patrón A—04', 'Pattern A—04'), steps: [2,0,0,1, 0,0,1,0, 1,0,0,2, 0,0,1,0], title: t('Dieciséis pasos.\n*Ningún menú.*', 'Sixteen steps.\n*No menus.*'), foot: [same('OBF—T/016'), same('1/5')] },
        { tone: 'ivory', at: [5, 5], ratio: '4 / 5', drop: 1, pill: t('Síntesis', 'Synthesis'), title: t('El tiempo también se toca.', 'Time is something you play.'), body: t('Pulsos por minuto', 'Beats per minute'), numeral: '120' },
        { tone: 'black', at: [10, 3], ratio: '9 / 16', pill: t('Dial', 'Dial'), image: { ...knobs, focus: '88% 50%' }, title: t('Gira\n*hasta oírlo*', 'Turn\n*until you hear it*'), foot: [same('3/5')] },
        { tone: 'white', at: [2, 7], ratio: '16 / 10', pill: t('Manifiesto', 'Manifesto'), title: t('Un control, una función. ~Todo lo demás es ruido que nadie ha pedido.~', 'One control, one function. ~Everything else is noise nobody asked for.~'), foot: [t('Pulso 16', 'Pulso 16'), same('4/5')] },
        { tone: 'black', at: [9, 4], ratio: '1 / 1', drop: 1, image: rearPoster, title: t('Diez tomas,\n*cero adaptadores*', 'Ten jacks,\n*zero adapters*'), foot: [same('5/5')] },
      ],
    },
    {
      kind: 'drawing', title: t('La retícula\n*antes que la forma*', 'The grid\n*before the form*'),
      drawing: {
        viewBox: [-21, -14, 42, 32.5], shapes,
        dims: [{ x1: -16, y1: -11.8, x2: 16, y2: -11.8, label: '320 mm' }, { x1: -18, y1: -10, x2: -18, y2: 10, label: '200 mm' }, { x1: -12.95, y1: 11.5, x2: -9.25, y2: 11.5, label: '37' }, { x1: 18, y1: 11.75, x2: 18, y2: 16.25, label: '45' }],
        marks: [{ x: -11.4, y: -9.1, n: 'A' }, { x: 1.7, y: -8.5, n: 'B' }, { x: 9.35, y: -2.55, n: 'C' }, { x: 14.95, y: -3.2, n: 'D' }, { x: 14.6, y: .1, n: 'E' }, { x: 14.6, y: 5.95, n: 'F' }],
      },
      notes: [
        { n: 'A', label: t('Altavoz', 'Speaker'), value: t('2 W, 69 perforaciones', '2 W, 69 perforations') }, { n: 'B', label: t('Pantalla', 'Screen'), value: t('86 × 58 mm, 3 datos', '86 × 58 mm, 3 readouts') },
        { n: 'C', label: t('Mandos', 'Knobs'), value: t('6 × Ø 18 mm', '6 × Ø 18 mm') }, { n: 'D', label: t('Dial', 'Dial'), value: same('Ø 42 mm, 64 d.') },
        { n: 'E', label: t('Faders', 'Faders'), value: t('8 × 35 mm, paso 37', '8 × 35 mm, pitch 37') }, { n: 'F', label: t('Teclas', 'Keys'), value: t('16 × 29 mm, 1,8 mm', '16 × 29 mm, 1.8 mm') },
      ],
    },
  ],

  gallery: {
    title: t('Archivo\n*fotográfico*', 'Photographic\n*archive*'),
    rows: [
      [{ image: exploded, at: [1, 5], caption: t('Despiece en cuatro capas', 'Four-layer exploded view') }, { image: top, at: [7, 6], drop: 3, caption: t('Cenital, edición marfil', 'Top view, ivory edition') }],
      [{ image: rear, at: [1, 12], caption: t('Panel trasero, edición negra', 'Rear panel, black edition') }],
      [{ image: keys, at: [2, 4], drop: 1, caption: t('Teclas, luz dura', 'Keys, hard light') }, { image: upright, at: [6, 4], caption: t('En vertical', 'Upright') }, { image: tempo, at: [10, 3], drop: 2, caption: t('Dial de tempo', 'Tempo dial') }],
      [{ image: pair, at: [4, 8], caption: t('Las dos ediciones', 'Both editions') }],
    ],
  },

  specs: {
    word: t('FICHA', 'SPECS'),
    typefaces: [
      { name: 'Neue Montreal', role: t('Titulares y rotulación', 'Headlines and lettering'), sample: 'Aa', style: 'display' },
      { name: 'Palatino Italic', role: t('Contrapunto editorial', 'Editorial counterpoint'), sample: 'Aa', style: 'serif' },
      { name: 'DM Sans', role: t('Texto y metadatos', 'Text and metadata'), sample: 'Aa', style: 'ui' },
    ],
    palette: [{ name: t('Marfil', 'Ivory'), hex: '#F0EDE5' }, { name: t('Negro', 'Black'), hex: '#0A0A0A' }, { name: t('Rojo tempo', 'Tempo red'), hex: '#E3121A' }, { name: t('Gris', 'Grey'), hex: '#D8D6CF' }],
    groups: [
      { title: t('Arquitectura', 'Architecture'), rows: [{ label: t('Voces', 'Voices'), value: t('2 osciladores, ruido y sub', '2 oscillators, noise and sub') }, { label: t('Filtro', 'Filter'), value: t('Escalera de 24 dB/oct', '24 dB/oct ladder') }, { label: t('Reloj', 'Clock'), value: t('Cuarzo, 24 pulsos por negra', 'Quartz, 24 pulses per quarter') }, { label: t('Memoria', 'Memory'), value: t('64 patrones de 16 pasos', '64 patterns of 16 steps') }] },
      { title: t('Componentes', 'Components'), rows: [{ label: t('Carcasa', 'Shell'), value: t('Aluminio mecanizado, dos piezas', 'Machined aluminium, two parts') }, { label: t('Teclas', 'Keys'), value: t('PBT, impresión sublimada', 'PBT, dye-sublimated') }, { label: t('Conexiones', 'Jacks'), value: t('10 × 3,5 mm, USB-C', '10 × 3.5 mm, USB-C') }] },
      { title: t('Recursos gráficos', 'Graphic assets'), rows: [{ label: t('Trama', 'Halftone'), value: t('Punto redondo a 45°', 'Round dot at 45°') }, { label: t('Lámina', 'Drawing'), value: t('Vectorial, escala 1:1', 'Vector, 1:1 scale') }, { label: t('Imágenes', 'Images'), value: t('12 renders propios', '12 original renders') }] },
    ],
  },
  credits: [
    { label: t('Proyecto', 'Project'), value: t('Proyecto personal', 'Personal project') },
    { label: t('Dirección de arte', 'Art direction'), value: same('GEMINISOBF.DEV') },
    { label: t('Año', 'Year'), value: same('2026') },
  ],
  social: { numeral: '16', line: t('Dieciséis pasos.\n*Ningún menú.*', 'Sixteen steps.\n*No menus.*'), handle: '@geminisobf.dev', label: t('Proyecto personal', 'Personal project') },
  note: t('Proyecto personal. Pulso 16 es un producto ficticio.', 'Personal project. Pulso 16 is a fictional product.'),
};
