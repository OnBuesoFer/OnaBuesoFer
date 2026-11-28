/** Planos de la sesión «fotográfica» de PULSO 16. Distancias en cm, colores en luz lineal. */
export const RED = [0.78, 0.008, 0.012], IVORY = [0.80, 0.775, 0.72], BLACK = [0.006, 0.006, 0.006], GREY = [0.36, 0.355, 0.34];
const soft = (k = 1) => ({ p: [-28, 46, -26], u: [16, 0, -8], v: [5, 8, 12], e: [5 * k, 4.9 * k, 4.7 * k] });
const hard = (k = 1) => ({ p: [-90, 95, -46], u: [3, 0, 0], v: [0, 0, 3], e: [2100 * k, 1980 * k, 1800 * k] });
export const shots = {
  'hero': { size: [2400, 1500], cut: true, var: 1, bg: RED, cam: [6, 34, 54], tgt: [0, 0.6, 0.6], fov: 26.5, shift: [0, 0.115], floorRough: 1, rot: [0, -0.34, 0], light: soft(.72), envLo: [.12,.1,.1], envHi: [.42,.38,.37], strip: 2 },
  'hero-vertical': { size: [1500, 2000], cut: true, var: 1, bg: RED, cam: [0, 78, 56], tgt: [0, 0.5, 0], fov: 27.5, shift: [0, 0.05], floorRough: 1, rot: [0, 0.95, 0], light: soft(.72), envLo: [.12,.1,.1], envHi: [.42,.38,.37], strip: 2 },
  'cenital': { size: [2400, 1600], var: 0, bg: IVORY, cam: [0, 90, 0.001], tgt: [0, 0, 0], ortho: 26, light: soft(.62), envLo: [.2,.2,.2], envHi: [.42,.42,.42] },
  'macro-mandos': { size: [1600, 2000], var: 1, bg: BLACK, cam: [-3, 19, 14], tgt: [8.6, 3.2, -5.2], fov: 30, aper: .35, focus: 25.5, light: soft(1.4), envLo: [.05,.05,.05], envHi: [.32,.32,.32], strip: 2.4 },
  'macro-teclas': { size: [1600, 1600], var: 0, bg: IVORY, cam: [-21, 17, 22], tgt: [-6.6, 3.4, 5.6], fov: 24, aper: .3, focus: 25, light: hard(1), gobo: 2, envLo: [.16,.16,.17], envHi: [.34,.35,.38], strip: .2 },
  'trasera': { size: [2400, 1000], var: 1, bg: [.012,.012,.012], cam: [26, 17, -44], tgt: [0, 1.6, -5], fov: 20, aper: .25, focus: 42, light: { p: [16, 40, -34], u: [18, 0, 5], v: [0, 6, -8], e: [8,7.8,7.4] }, envLo: [.03,.03,.03], envHi: [.3,.3,.3], strip: 2, floorRough: .3 },
  'trasera-cartel': { size: [1600, 1600], var: 1, bg: [.012,.012,.012], cam: [32, 17, -40], tgt: [6, 2, -6], fov: 23, shift: [0.02, 0.2], aper: .2, focus: 46, light: { p: [16, 40, -34], u: [18, 0, 5], v: [0, 6, -8], e: [8,7.8,7.4] }, envLo: [.03,.03,.03], envHi: [.3,.3,.3], strip: 2, floorRough: .3 },
  'vertical': { size: [1600, 2133], var: 0, bg: GREY, wall: 16, cam: [8, 22, 96], tgt: [0, 15.4, 0], fov: 25, rot: [1.4, 0.34, 0, -1.5708], pos: [0, 16.3, 0], light: { p: [-52, 62, 46], u: [14, 0, 12], v: [0, 12, -6], e: [8.5,8.3,7.9] }, envLo: [.2,.2,.2], envHi: [.5,.5,.5] },
  'ventana': { size: [2400, 1600], var: 0, bg: [0.52, 0.505, 0.47], cam: [-28, 58, 44], tgt: [1, 0, -1], fov: 28, rot: [0, 0.42, 0], light: hard(1.3), gobo: 1, goboOff: [24, -4], envLo: [.07,.075,.09], envHi: [.18,.19,.22], strip: .1 },
  'despiece': { size: [1600, 2133], var: 0, bg: RED, explode: 2, floorRough: 1, cam: [36, 64, 84], tgt: [0, 10.6, 0], fov: 27, rot: [0, 0.5, 0], light: { p: [-34, 66, 20], u: [16, 0, 8], v: [-6, 8, 12], e: [6.4, 6.2, 6] }, envLo: [.2,.18,.18], envHi: [.5,.47,.46] },
  'pareja': { size: [2000, 2000], var: 0, bg: IVORY, two: { rot: [0, 0.62, 0], pos: [8, 0, 12.5], var: 1 }, cam: [0, 98, 48], tgt: [1, 0, 1], fov: 30.5, rot: [0, 0.62, 0], pos: [-6, 0, -10], light: soft(.66), envLo: [.2,.2,.2], envHi: [.42,.42,.42] },
  'tempo': { size: [1600, 1600], var: 0, bg: IVORY, cam: [12.6, 60, -5.599], tgt: [12.6, 3, -5.6], ortho: 7.4, light: hard(.8), envLo: [.3,.3,.3], envHi: [.5,.5,.5], strip: .2 },
  'social-feed': { size: [2160, 2700], cut: true, var: 1, bg: RED, cam: [0, 78, 56], tgt: [0, 0.5, 0], fov: 28.5, shift: [-0.03, 0.026], floorRough: 1, rot: [0, 0.8, 0], light: soft(.72), envLo: [.12,.1,.1], envHi: [.42,.38,.37], strip: 2 },
  'social-story': { size: [2160, 3840], cut: true, var: 1, bg: RED, cam: [0, 78, 56], tgt: [0, 0.5, 0], fov: 38.5, shift: [-0.02, 0.009], floorRough: 1, rot: [0, 0.95, 0], light: soft(.72), envLo: [.12,.1,.1], envHi: [.42,.38,.37], strip: 2 },
};
