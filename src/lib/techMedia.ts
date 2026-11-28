import type { TechImage } from '../types/tech.ts';
import { techStem, techWidths } from './techVariants.ts';

const name = (img: TechImage) => techStem(img.file) + (img.halftone ? '-trama' : '');
export const techUrl = (img: TechImage, w: number) => `${import.meta.env.BASE_URL}generated/tech/${name(img)}-${w}.webp`;
export const techSrcSet = (img: TechImage) => techWidths(img.width).map((w) => `${techUrl(img, w)} ${w}w`).join(', ');
