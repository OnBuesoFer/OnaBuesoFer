import type { AwardItem, EducationItem, EventItem, ExperienceItem, ProjectImage } from '../types/content.ts';

/**
 * Portrait for 02 About. `file` is relative to src/media/projectes/ (the image
 * pipeline's root), so '../MY/OBF.jpeg' points to src/media/MY/OBF.jpeg.
 * Shown at its original 9:16 proportions — never cropped.
 */
export const aboutPhoto: ProjectImage = {
  file: '../MY/OBF.jpeg',
  width: 900,
  height: 1600,
  alt: {
    en: 'Ona smiling, holding her 4YFN attendee badge.',
    es: 'Ona sonriendo con su acreditación de asistente al 4YFN.',
  },
};

/** Professional experience — only confirmed information. */
export const experience: ExperienceItem[] = [
  {
    company: 'Punta Alta Comunicació',
    role: { en: 'Graphic Designer Intern', es: 'Diseñadora gráfica en prácticas' },
    period: '2023–2024',
  },
  {
    company: 'Identify Travel',
    role: { en: 'Graphic Designer / UX/UI Designer', es: 'Diseñadora gráfica / Diseñadora UX/UI' },
    period: '2023–2024',
  },
];

/** Education — institutions and dates intentionally omitted until confirmed. */
export const education: EducationItem[] = [
  {
    title: {
      en: 'Higher Vocational Training Program in Visual Arts and Interactive Graphic Design',
      es: 'Ciclo Formativo de Grado Superior en Artes Plásticas y Diseño Gráfico Interactivo',
    },
  },
  {
    title: {
      en: 'Higher Vocational Training Program in Multiplatform Application Development',
      es: 'Ciclo Formativo de Grado Superior en Desarrollo de Aplicaciones Multiplataforma',
    },
    status: { en: 'In progress', es: 'En curso' },
  },
  {
    title: {
      en: 'Higher Vocational Training Program in Network Computer Systems Administration',
      es: 'Ciclo Formativo de Grado Superior en Administración de Sistemas Informáticos en Red',
    },
    status: { en: 'In progress', es: 'En curso' },
  },
  {
    title: {
      en: 'Certificate in Big Data Analysis and Artificial Intelligence',
      es: 'Certificado en Análisis de Big Data e Inteligencia Artificial',
    },
  },
];

export const awards: AwardItem[] = [
  {
    name: 'Jocs Florals',
    detail: {
      en: 'Award in Photography secondary education',
      es: 'Premio de Fotografía — educación secundaria',
    },
  },
  {
    name: 'Escola Llotja',
    detail: { en: 'Nomination in Illustration', es: 'Nominación en Ilustración' },
  },
];

export const events: EventItem[] = [
  { name: '4YFN 2026', full: { en: 'Four Years From Now', es: 'Four Years From Now' }, place: 'Barcelona' },
  { name: 'MWC 2026', full: { en: 'Mobile World Congress', es: 'Mobile World Congress' }, place: 'Barcelona' },
];
