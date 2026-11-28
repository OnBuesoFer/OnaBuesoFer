import type { TechImage, TechProject } from '../../types/tech.ts';
import { pulso16 } from './pulso-16.ts';

/**
 * PROYECTOS TECH — añadir uno:
 *   1. Imágenes en src/media/tech/<slug>/
 *   2. Duplicar src/config/tech/pulso-16.ts y cambiar los datos
 *   3. Registrarlo en esta lista → /tech/<slug>/ (y /en/tech/<slug>/)
 */
export const techProjects: TechProject[] = [pulso16];

export const getTech = (slug: string): TechProject | undefined => techProjects.find((p) => p.slug === slug);

/** Todas las imágenes de un proyecto, estén donde estén (cualquier objeto con file + alt). */
export function techImages(p: TechProject): TechImage[] {
  const out: TechImage[] = [];
  const walk = (v: unknown): void => {
    if (!v || typeof v !== 'object') return;
    if ('file' in v && 'alt' in v) { out.push(v as TechImage); return; }
    for (const x of Object.values(v)) walk(x);
  };
  walk(p);
  return out;
}
