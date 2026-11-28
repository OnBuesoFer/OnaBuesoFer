import type { Localized, ProjectImage } from '../types/content.ts';

/**
 * ─────────────────────────────────────────────────────────────────────
 *  GRAPHIC DESIGN GALLERY (Projects & Services page)
 *  Add a project by appending an entry. The first image is the cover;
 *  add more images for the different applications / pieces of a project.
 *  Images keep their original proportions everywhere (never stretched).
 *  While there are fewer than `minSlots` projects, marked placeholders
 *  keep the gallery composition complete.
 * ─────────────────────────────────────────────────────────────────────
 */
export interface GraphicProject {
  id: string;
  title: Localized;
  /** `\n` starts a new paragraph. */
  description: Localized;
  images: ProjectImage[]; // ≥ 1
  year?: number;
  /** Slug of its full page in src/config/tech/ (shows a link in the card and the viewer). */
  tech?: string;
}

export const graphicProjects: GraphicProject[] = [
  {
    id: 'geminisobf-identity',
    title: { en: 'GEMINISOBF.DEV — Identity', es: 'GEMINISOBF.DEV — Identidad' },
    description: {
      en: 'Visual identity of the GEMINISOBF.DEV brand applied in a composition: notebook, shirt, pen and business card.',
      es: 'Identidad visual de la marca GEMINISOBF.DEV aplicada en una composición: libreta, camisa, bolígrafo y tarjeta.',
    },
    images: [
      {
        file: 'pg/DissenoGeminis.png',
        width: 1024,
        height: 1024,
        alt: {
          en: 'GEMINISOBF.DEV brand identity mockup: green notebook with the logo, white shirt, pen and business card.',
          es: 'Mockup de identidad de marca GEMINISOBF.DEV: libreta verde con el logotipo, camisa blanca, bolígrafo y tarjeta.',
        },
      },
    ],
  },
  {
    id: 'pulso-16',
    title: { en: 'Pulso 16 — Poster', es: 'Pulso 16 — Cartel' },
    description: {
      en: 'Personal project.\nPersonal visual identity poster with a minimalist, technological aesthetic, where colour contrast and typography convey strength and dynamism.',
      es: 'Proyecto personal.\nPóster de identidad visual personal con estética tecnológica y minimalista, donde el contraste cromático y la tipografía transmiten fuerza y dinamismo.',
    },
    year: 2026,
    tech: 'pulso-16',
    images: [
      {
        file: 'pg/Pulso16-cartel.jpg',
        width: 2160,
        height: 2700,
        alt: {
          en: 'Red poster: black sequencer seen diagonally under the word PULSO in ivory, with a large black 16 and the line “Dieciséis pasos. Ningún menú.”',
          es: 'Cartel rojo: secuenciador negro en diagonal bajo la palabra PULSO en marfil, con un 16 negro de gran tamaño y la frase «Dieciséis pasos. Ningún menú.»',
        },
      },
      {
        file: 'pg/Pulso16-story.jpg',
        width: 2160,
        height: 3840,
        alt: {
          en: 'Vertical story version of the Pulso 16 poster.',
          es: 'Versión vertical para stories del cartel de Pulso 16.',
        },
      },
    ],
  },
];

/** 0 = no placeholders. */
export const minSlots = 0;
