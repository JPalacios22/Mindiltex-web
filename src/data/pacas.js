export const DOCENAS = [5, 10, 20];

// `precios` solo tiene lo que Mindiltex ya publicó: 5 docenas de camisetas. Lo demás sale como "por confirmar".
// shortcut: `stock` (en docenas) es de ejemplo, cambiarlo por el inventario real cuando haya backend.
export const LINEAS = [
  {
    id: 'camisetas',
    marca: 'latini',
    nombre: 'Camisetas de algodón',
    detalle: 'Infantil y adulto, tallas continuas de la 2 a la EG.',
    precios: { 5: { inversion: 500, pvp: 900 } },
    stock: 40,
    colores: ['Crudo', 'Negro', 'Navi zen', 'Verde aura', 'Catawba grape', 'Pistacho'],
  },
  {
    id: 'sporty-chic',
    marca: 'latini-sporty',
    nombre: 'Conjuntos Sporty Chic',
    detalle: 'Niña y niño, tallas de la 4 a la 12.',
    precios: {},
    stock: 12,
    colores: ['Crudo', 'Palo rosa', 'Light stone', 'Verde aura', 'Lila polvo'],
  },
  {
    id: 'bebe',
    marca: 'abu-baby',
    nombre: 'Conjuntos y chompas',
    detalle: 'Bebés de 12 a 36 meses.',
    precios: {},
    stock: 25,
    colores: ['Verde laurel', 'Habano', 'Lila polvo', 'Gris', 'Fresa'],
  },
];

export function cotizar(linea, docenas) {
  if (!DOCENAS.includes(docenas)) throw new RangeError(`Paca no disponible: ${docenas} docenas`);
  const { inversion = null, pvp = null } = linea.precios[docenas] ?? {};
  return {
    prendas: docenas * 12,
    inversion,
    pvp,
    ganancia: inversion === null ? null : pvp - inversion,
    hayStock: docenas <= linea.stock,
    alternativas: DOCENAS.filter((d) => d <= linea.stock),
  };
}
