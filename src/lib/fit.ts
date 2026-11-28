/**
 * Titulares a ancho completo sin JavaScript: calcula el ancho de una palabra en em
 * a partir de los avances reales de Neue Montreal Bold, y el CSS hace
 * `font-size: calc(100cqi / var(--em))`. Igual en SSR, cliente y exportación.
 */
const W: Record<string, number> = {"0":.654,"1":.406,"2":.581,"3":.598,"4":.623,"5":.603,"6":.618,"7":.545,"8":.609,"9":.618,"A":.697,"B":.671,"C":.697,"D":.705,"E":.628,"F":.602,"G":.737,"H":.703,"I":.279,"J":.545,"K":.697,"L":.565,"M":.834,"N":.71,"O":.748,"P":.652,"Q":.748,"R":.671,"S":.647,"T":.629,"U":.686,"V":.651,"W":.94,"X":.691,"Y":.663,"Z":.61,"a":.553,"b":.588,"c":.54,"d":.588,"e":.56,"f":.349,"g":.572,"h":.57,"i":.238,"j":.241,"k":.56,"l":.24,"m":.868,"n":.57,"o":.579,"p":.592,"q":.592,"r":.383,"s":.504,"t":.351,"u":.57,"v":.524,"w":.783,"x":.56,"y":.529,"z":.505," ":.17,".":.234,",":.244,"-":.335,"–":.5,"—":1,"&":.697,"/":.419,"°":.375,":":.24};
/** Debe coincidir con `letter-spacing` de .tx-fit. */
export const FIT_TRACK = -0.045;

/** Aire lateral de cada glifo [izq., dcha.] en milésimas de em: se descuenta para alinear a filo. */
const SB: Record<string, [number, number]> = {"0":[24,23],"1":[26,64],"2":[22,27],"3":[14,22],"4":[21,17],"5":[13,23],"6":[25,20],"7":[17,21],"8":[19,18],"9":[21,24],"A":[-1,1],"B":[49,20],"C":[20,14],"D":[49,20],"E":[49,31],"F":[49,21],"G":[21,37],"H":[49,49],"I":[50,49],"J":[13,42],"K":[49,-1],"L":[49,18],"M":[49,49],"N":[49,49],"O":[20,20],"P":[49,14],"Q":[20,20],"R":[49,20],"S":[15,23],"T":[17,17],"U":[44,44],"V":[-2,-1],"W":[0,0],"X":[3,3],"Y":[1,1],"Z":[26,27],"a":[15,22],"b":[39,16],"c":[16,13],"d":[16,39],"e":[16,16],"f":[11,13],"g":[16,39],"h":[39,35],"i":[39,39],"j":[-47,39],"k":[39,-1],"l":[40,40],"m":[39,35],"n":[39,35],"o":[16,16],"p":[39,20],"q":[20,39],"r":[39,13],"s":[8,14],"t":[11,20],"u":[35,39],"v":[-3,-3],"w":[-2,-1],"x":[7,7],"y":[-3,-3],"z":[24,22]};

const plain = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const bearing = (ch: string | undefined, side: 0 | 1) => (ch ? (SB[ch]?.[side] ?? 0) / 1000 : 0);

/** Aire izquierdo de la primera letra, en em. */
export const emLeft = (text: string): number => bearing(plain(text)[0], 0);

/** Ancho de tinta de la palabra, en em. */
export function emWidth(text: string): number {
  const base = plain(text);
  let w = 0;
  for (const ch of base) w += (W[ch] ?? 0.62) + FIT_TRACK;
  return Math.max(0.4, w - FIT_TRACK - bearing(base[0], 0) - bearing(base.at(-1), 1));
}
