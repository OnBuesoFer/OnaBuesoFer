import type { Localized, ProjectImage } from '../types/content.ts';

/**
 * ─────────────────────────────────────────────────────────────────────
 *  04 — CREATIVE PROJECTS & EXPLORATION (Projects & Services page)
 *  A small exhibition of personal experiments. Each published project has
 *  its own composition (`layout`), so they don't need the same structure.
 *
 *  SLOTS is the size of the exhibition: slots without a project render
 *  as a discreet «NEXT EXPERIMENT — COMING SOON» marker. Never fill them
 *  with invented work — add a real entry to `creativeProjects` instead.
 *
 *  Images are real captures in src/media/projectes/:
 *    Creative_SystemBlueprint.png — the hero canvas (desktop, cropped)
 *  Copy marked `draft` was written from the brief and needs Ona's review.
 * ─────────────────────────────────────────────────────────────────────
 */
export const SLOTS = 4;

export interface CreativeSpec {
  label: Localized;
  value: string;
}

export interface CreativeProject {
  id: string;
  /** Which composition renders it (see components/sections/CreativeProjects.tsx).
   *  'app' shows a live, read-only preview of an interactive Lab experiment. */
  layout: 'blueprint' | 'app';
  title: string;
  type: Localized;
  description: Localized & { draft?: boolean };
  /** Plate image (blueprint layout). */
  image?: ProjectImage;
  /** Lab experiment slug for the 'app' layout (/lab/<slug>/). */
  demo?: 'taskflow';
  /** Short technical facts shown as a spec sheet. */
  specs?: CreativeSpec[];
}

export const creativeProjects: CreativeProject[] = [
  {
    id: 'taskflow',
    layout: 'app',
    title: 'Task Flow',
    type: { en: 'Web app / Interactive prototype', es: 'Web app / Prototipo interactivo' },
    description: {
      en: 'A small kanban board to organise work from idea to done: write a task, tag it as design, development or research, and move it across three columns by dragging or with the arrow buttons. Progress updates live and the board is saved in the browser.',
      es: 'Un pequeño tablero kanban para organizar el trabajo de la idea a terminado: escribe una tarea, etiquétala como diseño, desarrollo o investigación y muévela por tres columnas arrastrando o con los botones de flecha. El progreso se actualiza al momento y el tablero se guarda en el navegador.',
      draft: true,
    },
    demo: 'taskflow',
    specs: [
      { label: { en: 'Tool', es: 'Herramienta' }, value: 'Figma' },
      { label: { en: 'Columns', es: 'Columnas' }, value: '03' },
      { label: { en: 'Interaction', es: 'Interacción' }, value: 'Drag & drop' },
      { label: { en: 'Storage', es: 'Guardado' }, value: 'localStorage' },
    ],
  },
];
