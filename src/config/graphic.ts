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
  description: Localized;
  images: ProjectImage[]; // ≥ 1
  year?: number;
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
];

export const minSlots = 3;
