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
  /** Which composition renders it (see components/sections/CreativeProjects.tsx). */
  layout: 'blueprint';
  title: string;
  type: Localized;
  description: Localized & { draft?: boolean };
  image: ProjectImage;
  /** Short technical facts shown as a spec sheet. */
  specs?: CreativeSpec[];
}

export const creativeProjects: CreativeProject[] = [
  {
    id: 'system-blueprint',
    layout: 'blueprint',
    title: 'System Blueprint',
    type: { en: 'Digital art / Visual exploration', es: 'Arte digital / Exploración visual' },
    description: {
      en: 'The drawing behind the home page: a small application infrastructure laid out like an architectural plan. Client, load balancer, APIs and an SQL table, joined by orthogonal routes and a code matrix that quantizes the grid into interface cells.',
      es: 'El dibujo que hay detrás de la portada: una pequeña infraestructura de aplicación trazada como un plano de arquitectura. Cliente, balanceador, APIs y una tabla SQL, unidos por rutas ortogonales y una matriz de código que cuantiza la retícula en celdas de interfaz.',
      draft: true,
    },
    image: {
      file: 'Creative_SystemBlueprint.png',
      width: 1680,
      height: 1260,
      alt: {
        en: 'System blueprint: app client, load balancer, two API servers, an SQL table, firewall, core switch and server rack joined by orthogonal lines, with a block of binary cells.',
        es: 'Plano de sistema: cliente, balanceador, dos servidores API, una tabla SQL, firewall, switch y rack de servidores unidos por líneas ortogonales, con un bloque de celdas binarias.',
      },
    },
    // Facts taken from src/js/blueprint/blueprint.ts (CELL, NODES, EDGES).
    specs: [
      { label: { en: 'Medium', es: 'Medio' }, value: 'Canvas 2D' },
      { label: { en: 'Grid', es: 'Retícula' }, value: '24 px' },
      { label: { en: 'Nodes', es: 'Nodos' }, value: '08' },
      { label: { en: 'Routes', es: 'Rutas' }, value: '09' },
    ],
  },
];
