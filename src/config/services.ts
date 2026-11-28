import type { Localized, ProjectImage } from '../types/content.ts';

/**
 * ─────────────────────────────────────────────────────────────────────
 *  PROJECTS & SERVICES PAGE — all content lives here.
 *
 *  • Services: photography and digital design are the main offering.
 *    Add real photos to `media` (files in src/media/…); empty slots render
 *    as framed "image pending" placeholders.
 *  • Additional work: add projects to a category's `projects` array.
 *    Categories without projects show "in preparation".
 *  • Never add clients, brands, results or datasets that are not real.
 * ─────────────────────────────────────────────────────────────────────
 */

export interface MediaSlot {
  /** Image when available; `null` renders a marked placeholder. */
  image: ProjectImage | null;
  /** Frame ratio. 'auto' = the image's own proportions (no crop). */
  ratio: '4/5' | '3/2' | '16/10' | '1/1' | 'auto';
  caption: Localized;
}

export interface Service {
  id: string;
  code: string;
  /** Section title. Optional: omit it to show the block without a heading. */
  name?: Localized;
  statement: Localized;
  offerings: Localized[];
  media: MediaSlot[];
  /** Sub-page slug: shows a «See more» link to /projects-services/<page>/. */
  page?: 'photography';
}

export interface ExtraProject {
  title: string;
  description: Localized;
  image: ProjectImage | null;
  year?: number;
  /** Internal path (e.g. '/work/slug/') or external URL. */
  href?: string;
}

export interface WorkCategory {
  id: string;
  name: Localized;
  projects: ExtraProject[];
  /** Points to work already published elsewhere on the site. */
  seeAlso?: { label: Localized; anchor: 'work' };
}

export const servicesPage = {
  intro: {
    lines: {
      en: ['Photography.', 'Digital design.', 'A technical mind behind both.'],
      es: ['Fotografía.', 'Diseño digital.', 'Una mente técnica detrás de ambos.'],
    } as Record<'en' | 'es', string[]>,
    /** One string per paragraph. */
    body: {
      en: [
        'I work where image, design and technology meet. My practice focuses mainly on photography and digital design: creating images, identities and visual content with intention, sensitivity and coherence.',
        'A background in graphic and interactive design lets me approach each project from both a visual and a conceptual angle, giving as much care to aesthetics as to function. Alongside this runs a growing curiosity for technology, which is taking me deeper into multiplatform application development and the infrastructure that makes it work, steadily broadening the way I understand and build digital experiences.',
      ],
      es: [
        'Trabajo en el punto donde se encuentran la imagen, el diseño y la tecnología. Mi práctica se centra principalmente en la fotografía y el diseño digital: crear imágenes, identidades y contenido visual con intención, sensibilidad y coherencia.',
        'Mi formación en diseño gráfico e interactivo me permite abordar cada proyecto desde una perspectiva visual y conceptual, cuidando tanto la estética como la funcionalidad. A esta mirada se suma un interés creciente por el entorno tecnológico, que me lleva a profundizar en el desarrollo de aplicaciones multiplataforma y en la infraestructura que hace posible su funcionamiento, ampliando así mi manera de entender y construir experiencias digitales.',
      ],
    } as Record<'en' | 'es', string[]>,
    complementary: {
      en: ['UX/UI', 'Development · DAM', 'Systems · ASIR', 'Data'],
      es: ['UX/UI', 'Desarrollo · DAM', 'Sistemas · ASIR', 'Datos'],
    } as Record<'en' | 'es', string[]>,
  },
  updated: '2026-11-13',
};

export const services: Service[] = [
  {
    id: 'photography',
    code: 'PH',
    page: 'photography',
    statement: {
      en: 'Images crafted in every detail, where light, composition and visual sensitivity shape the essence of each brand and project.',
      es: 'Imágenes cuidadas en cada detalle, donde la luz, la composición y la sensibilidad visual dan forma a la esencia de cada marca y proyecto.',
    },
    offerings: [
      { en: 'Professional photography', es: 'Fotografía profesional' },
      { en: 'Product and detail photography', es: 'Fotografía de producto y detalle' },
      { en: 'Visual storytelling', es: 'Narrativa visual' },
      { en: 'Digital image editing and post-production', es: 'Edición digital y postproducción' },
      { en: 'Photography for brands, projects and digital platforms', es: 'Fotografía para marcas, proyectos y plataformas digitales' },
    ],
    media: [
      {
        image: {
          file: 'pg/PH/BODA/Boda01.jpg',
          width: 3456,
          height: 4320,
          alt: {
            en: 'Black-and-white wedding portrait: the bride laughing, holding her bouquet.',
            es: 'Retrato de boda en blanco y negro: la novia riendo con el ramo en las manos.',
          },
        },
        ratio: '4/5',
        caption: { en: 'Portrait format', es: 'Formato vertical' },
      },
      {
        image: {
          file: 'pg/PH/BODA/Boda09.jpg',
          width: 3689,
          height: 3689,
          alt: {
            en: 'Wedding detail: red roses tied with a white ribbon beside a wooden ring box.',
            es: 'Detalle de boda: rosas rojas atadas con un lazo blanco junto a una caja de anillos de madera.',
          },
        },
        ratio: '3/2',
        caption: { en: 'Landscape format', es: 'Formato horizontal' },
      },
    ],
  },
  {
    id: 'design',
    code: 'DD',
    name: { en: 'Digital Design', es: 'Diseño digital' },
    statement: {
      en: 'I design digital experiences and visual identities where aesthetics and technical feasibility go hand in hand. I create robust brands and intuitive products — from strategic concept to final implementation — paying close attention to every user touchpoint.',
      es: 'Diseño experiencias digitales e identidades visuales donde la estética y la viabilidad técnica van de la mano. Creo marcas sólidas y productos intuitivos pensados desde el concepto estratégico hasta su implementación real, cuidando cada punto de contacto con el usuario.',
    },
    offerings: [
      { en: 'Graphic design', es: 'Diseño gráfico' },
      { en: 'Visual identity and branding', es: 'Identidad visual y branding' },
      { en: 'Digital compositions', es: 'Composiciones digitales' },
      { en: 'Editorial and visual communication', es: 'Diseño editorial y comunicación visual' },
      { en: 'Digital assets and visual content', es: 'Recursos digitales y contenido visual' },
    ],
    media: [
      {
        image: {
          file: 'pg/DissenoNavidad.png',
          width: 4789,
          height: 7000,
          alt: {
            en: 'Poster design “Cheers to the New Year” with a martini glass illustration, shown in an illuminated frame.',
            es: 'Diseño de cartel «Cheers to the New Year» con la ilustración de una copa de martini, en un marco iluminado.',
          },
        },
        ratio: 'auto',
        caption: { en: 'Social / digital asset', es: 'Redes / recurso digital' },
      },
      {
        image: {
          file: 'pg/RecursDigital.png',
          width: 3840,
          height: 4800,
          alt: {
            en: 'Social media poster “Merry Christmas” in red, green and yellow: large red lettering, a smiling green bauble character with a Santa hat and a candy cane, a snowman and a gingerbread man.',
            es: 'Póster para redes «Merry Christmas» en rojo, verde y amarillo: grandes letras rojas, un personaje de bola de Navidad verde con gorro de Papá Noel y bastón de caramelo, un muñeco de nieve y un hombre de jengibre.',
          },
        },
        ratio: 'auto',
        caption: { en: 'Poster / Social', es: 'Póster / Redes' },
      },
    ],
  },
];

/** Additional work, grouped by discipline. Empty categories read "in preparation". */
export const workCategories: WorkCategory[] = [
  { id: 'photography', name: { en: 'Photography', es: 'Fotografía' }, projects: [] },
  { id: 'graphic', name: { en: 'Graphic design', es: 'Diseño gráfico' }, projects: [] },
  { id: 'experimental', name: { en: 'Experimental visual work', es: 'Trabajo visual experimental' }, projects: [] },
  { id: 'personal', name: { en: 'Personal creative projects', es: 'Proyectos creativos personales' }, projects: [] },
  {
    id: 'uxui',
    name: { en: 'UX/UI & digital experiences', es: 'UX/UI y experiencias digitales' },
    projects: [],
    seeAlso: { label: { en: 'Selected Work', es: 'Proyectos seleccionados' }, anchor: 'work' },
  },
  { id: 'software', name: { en: 'Software development', es: 'Desarrollo de software' }, projects: [] },
  { id: 'data', name: { en: 'Data analysis & technical experiments', es: 'Análisis de datos y experimentos técnicos' }, projects: [] },
];

/**
 * 01 PH sub-page (/projects-services/photography/). Three sections, each with
 * its own composition. Add real photos to the arrays (files in
 * src/media/projectes/…); free cells render as empty frames, never as
 * invented content.
 *   sport      → horizontal carousel, each photo at its own proportions
 *                (`slots` empty frames only while there are no photos)
 *   weddings   → static 4 × 2 grid, always 8 cells
 *   landscape  → masonry columns, every photo at its own proportions
 *                (order matters: it keeps the columns' heights balanced)
 */
const photographyMedia = services.find((s) => s.id === 'photography')!.media.flatMap((m) => (m.image ? [m.image] : []));
/** Same files as the 01 PH block on the services page (reused, not duplicated). */
const [bride, roses] = photographyMedia as [ProjectImage, ProjectImage];

const BODA = 'pg/PH/BODA/';
const weddingImages: ProjectImage[] = [
  bride,
  {
    file: `${BODA}Boda03.jpg`, width: 3456, height: 5184,
    alt: { en: 'Two hands resting together over a bouquet of pink and white roses.', es: 'Dos manos unidas sobre un ramo de rosas rosas y blancas.' },
  },
  {
    file: `${BODA}Boda04.JPG`, width: 6000, height: 4000,
    alt: { en: 'Long banquet tables with white folding chairs set out on a green meadow.', es: 'Mesas largas de banquete con sillas plegables blancas sobre un prado verde.' },
  },
  roses,
  {
    file: `${BODA}Boda06.jpg`, width: 6022, height: 4016,
    alt: { en: 'The bride hugging a guest outdoors, holding a bouquet of wild flowers.', es: 'La novia abraza a una invitada al aire libre con un ramo de flores silvestres.' },
  },
  {
    file: `${BODA}Boda07.jpg`, width: 1280, height: 1920,
    alt: { en: 'Hands cutting a white wedding cake decorated with yellow and red flowers.', es: 'Manos cortando una tarta de boda blanca decorada con flores amarillas y rojas.' },
  },
  {
    file: `${BODA}Boda02.jpg`, width: 3456, height: 5184,
    alt: { en: 'Black-and-white portrait of the bride looking down, her hair in braids.', es: 'Retrato en blanco y negro de la novia mirando hacia abajo, con el pelo trenzado.' },
  },
  {
    file: `${BODA}Boda08.JPG`, width: 6000, height: 4000,
    alt: { en: 'A bouquet of pink roses resting on a white tablecloth at the reception.', es: 'Un ramo de rosas rosas sobre un mantel blanco en el banquete.' },
  },
];

const SPORT = 'pg/PH/SPORT/';
const sportImages: ProjectImage[] = [
  {
    file: `${SPORT}De03.jpg`, width: 799, height: 533,
    alt: { en: 'Field hockey players fighting for the ball in front of the goal.', es: 'Jugadoras de hockey hierba disputando la bola frente a la portería.' },
  },
  {
    file: `${SPORT}De01.jpg`, width: 1024, height: 683,
    alt: { en: 'Close-up of a player’s feet in red socks, her stick and the white ball on green turf.', es: 'Detalle de los pies de una jugadora con medias rojas, el stick y la bola blanca sobre el césped.' },
  },
  {
    file: `${SPORT}De06.jpg`, width: 750, height: 343,
    alt: { en: 'Player number 17 in red running with the ball across a blue pitch, stands behind her.', es: 'La jugadora número 17, de rojo, corre con la bola por una pista azul con la grada al fondo.' },
  },
  {
    file: `${SPORT}De02.jpg`, width: 799, height: 533,
    alt: { en: 'Players in red and white kits walking across the pitch during a match.', es: 'Jugadoras con equipaciones rojas y blancas caminando por el campo durante un partido.' },
  },
  {
    file: `${SPORT}De04.jpg`, width: 1024, height: 384,
    alt: { en: 'Low shot of players’ feet and sticks around the ball on green turf.', es: 'Plano bajo de pies y sticks alrededor de la bola sobre el césped.' },
  },
  {
    file: `${SPORT}De05.jpg`, width: 1024, height: 683,
    alt: { en: 'Players from both teams and the goalkeeper greeting each other on the pitch.', es: 'Jugadoras de ambos equipos y la portera saludándose en el campo.' },
  },
];

const PAISAJE = 'pg/PH/PAISAJE/';
const landscapeImages: ProjectImage[] = [
  {
    file: `${PAISAJE}PA02.jpeg`, width: 750, height: 1334,
    alt: { en: 'A winding road cutting through dense green forest, seen from above.', es: 'Una carretera sinuosa atravesando un bosque frondoso, vista desde arriba.' },
  },
  {
    file: `${PAISAJE}PA05.PNG`, width: 750, height: 1334,
    alt: { en: 'The Elizabeth Tower clock face against a pale blue sky.', es: 'La esfera del reloj de la torre Elizabeth sobre un cielo azul claro.' },
  },
  {
    file: `${PAISAJE}PA07.PNG`, width: 750, height: 1334,
    alt: { en: 'A London Underground sign for Westminster Station with Big Ben behind it.', es: 'Un cartel del metro de Londres de Westminster Station con el Big Ben detrás.' },
  },
  {
    file: `${PAISAJE}PA01.jpg`, width: 746, height: 1130,
    alt: { en: 'A Chinatown gate with green tiled roofs and rows of red lanterns.', es: 'Una puerta de Chinatown con tejados verdes y filas de farolillos rojos.' },
  },
  {
    file: `${PAISAJE}PA04.jpg`, width: 750, height: 1082,
    alt: { en: 'A rocky cliff topped with pine trees above a calm sea at dusk.', es: 'Un acantilado rocoso coronado de pinos sobre un mar en calma al atardecer.' },
  },
  {
    file: `${PAISAJE}PA06.jpg`, width: 750, height: 1084,
    alt: { en: 'A wet street reflecting the sky, leading to a Chinatown gate and a yellow taxi.', es: 'Una calle mojada que refleja el cielo y lleva a una puerta de Chinatown y un taxi amarillo.' },
  },
  {
    file: `${PAISAJE}PA03.jpg`, width: 1114, height: 750,
    alt: { en: 'Mounted soldiers and their horses gathered under the trees of a park.', es: 'Soldados a caballo reunidos bajo los árboles de un parque.' },
  },
];

export const WEDDING_CELLS = 8;

export const photographyPage: {
  sport: { images: ProjectImage[]; slots: number };
  weddings: { images: ProjectImage[] };
  landscape: { images: ProjectImage[] };
} = {
  sport: { images: sportImages, slots: 6 },
  weddings: { images: weddingImages },
  landscape: { images: landscapeImages },
};
