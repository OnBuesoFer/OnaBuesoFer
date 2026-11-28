/** Reglas de nombres y anchos compartidas por el cliente y scripts/tech-images.ts. */
export const TECH_WIDTHS = [720, 1440, 2400] as const;
export const techStem = (file: string): string => file.replace(/\.[a-z0-9]+$/i, '').replace(/[^a-z0-9_-]+/gi, '-');
export const techWidths = (w: number): number[] => {
  const ws: number[] = TECH_WIDTHS.filter((x) => x <= w);
  if (w < 2400 && !ws.includes(w)) ws.push(w);
  return ws;
};
