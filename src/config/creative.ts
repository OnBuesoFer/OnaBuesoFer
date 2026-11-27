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
 *    Creative_DesignerSurvival.png — the in-site game, mid-run
 *    Creative_SystemBlueprint.png  — the hero canvas (desktop, cropped)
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
  layout: 'game' | 'blueprint';
  title: string;
  type: Localized;
  description: Localized & { draft?: boolean };
  tags: Localized[];
  image: ProjectImage;
  /** Short technical facts shown as a spec sheet. */
  specs?: CreativeSpec[];
}

export const creativeProjects: CreativeProject[] = [
  {
    id: 'designer-survival',
    layout: 'game',
    title: 'Designer Survival',
    type: { en: 'Mini game / Interactive experiment', es: 'Minijuego / Experimento interactivo' },
    description: {
      en: 'A tiny arcade about the everyday chaos of design work: bugs, deadlines, bad feedback and last-minute changes fall from the sky, and you have sixty seconds to survive them. Built from scratch in Canvas 2D and playable right here.',
      es: 'Un pequeño arcade sobre el caos diario del trabajo de diseño: bugs, deadlines, feedback dudoso y cambios de última hora caen del cielo, y tienes sesenta segundos para sobrevivir. Construido desde cero en Canvas 2D y jugable aquí mismo.',
      draft: true,
    },
    tags: [
      { en: 'Game design', es: 'Diseño de juego' },
      { en: 'Canvas 2D', es: 'Canvas 2D' },
      { en: 'Pixel art', es: 'Pixel art' },
      { en: 'Tech humour', es: 'Humor tecnológico' },
    ],
    image: {
      file: 'Creative_DesignerSurvival.png',
      width: 888,
      height: 1334,
      alt: {
        en: 'Designer Survival in play: pixel-art bugs falling over a dark green grid and the message “It’s not a feature. It’s a bug.”',
        es: 'Designer Survival en juego: bugs en pixel art cayendo sobre una cuadrícula verde oscura y el mensaje «It’s not a feature. It’s a bug.»',
      },
    },
  },
  {
    id: 'system-blueprint',
    layout: 'blueprint',
    title: 'System Blueprint',
    type: { en: 'Digital art / Visual exploration', es: 'Arte digital / Exploración visual' },
    description: {
      en: 'The drawing behind the home page: a small application infrastructure laid out like an architectural plan. Client, load balancer, APIs, an SQL table, firewall, switch and server rack, joined by orthogonal routes and a code matrix that quantizes the grid into interface cells.',
      es: 'El dibujo que hay detrás de la portada: una pequeña infraestructura de aplicación trazada como un plano de arquitectura. Cliente, balanceador, APIs, una tabla SQL, firewall, switch y rack de servidores, unidos por rutas ortogonales y una matriz de código que cuantiza la retícula en celdas de interfaz.',
      draft: true,
    },
    tags: [
      { en: 'Generative drawing', es: 'Dibujo generativo' },
      { en: 'Canvas 2D', es: 'Canvas 2D' },
      { en: 'Systems', es: 'Sistemas' },
      { en: 'Data', es: 'Datos' },
    ],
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
