// Datos copiados de los catálogos PDF 2026. `pagina` es la página del PDF de donde sale cada prenda.

export const MARCAS = {
  latini: {
    nombre: 'Latini',
    resumen: 'Niña, niño, junior, dama y caballero',
    texto: 'Cubre varias secciones de tu tienda: camisetas, busos y polos para toda la familia, de la talla 2 a la EEG.',
  },
  'abu-baby': {
    nombre: 'Abú Baby',
    resumen: 'De 12 a 36 meses',
    texto: 'Para tu sección de bebés: conjuntos y chompas de 12 a 36 meses.',
  },
  'latini-sporty': {
    nombre: 'Latini Sporty',
    resumen: 'Niña y niño, tallas de la 4 a la 12',
    texto: 'Para tu sección infantil: conjuntos coordinados de niña y niño, de la talla 4 a la 12.',
  },
};

export const CATALOGOS = [
  { id: 'latini-navidad', marca: 'latini', nombre: 'Latini Navidad 2026', archivo: '/catalogos/latini-navidad-2026.pdf', paginas: 78, peso: '24 MB', guia: 73 },
  { id: 'latini-sporty-chic', marca: 'latini-sporty', nombre: 'Latini Sporty Chic 2026', archivo: '/catalogos/latini-sporty-chic-2026.pdf', paginas: 18, peso: '5 MB', guia: 14 },
  { id: 'abu-baby', marca: 'abu-baby', nombre: 'Abú Baby N.º 3 2026', archivo: '/catalogos/abu-baby-n3-2026.pdf', paginas: 15, peso: '7 MB', guia: 12 },
];

// Tono de cada color, medido sobre la muestra impresa en el catálogo.
export const TONOS = {
  'Crow blue': '#3d445e', 'Spring pink': '#fce2e3', 'Lavander niebla': '#e3d6e0', Pistacho: '#dddeb6',
  'Pale peach': '#fdecda', 'Sage green': '#c8d29d', 'Palm pink': '#f1c7dd', 'Navi zen': '#141e27',
  Crudo: '#fbfbf3', Ambrosia: '#e3edcb', 'Wax yellow': '#f6f3ae', 'Crema real': '#fbf8e5',
  'Flam full': '#fff8b9', 'Pastel lilac': '#cbbcdb', 'Mini pink': '#f9c7d0', 'Icy pink': '#fce4e0',
  'Palo rosa': '#f3ccc7', Lavander: '#d0c7cc', Blanco: '#ffffff', Negro: '#000000', Butter: '#fcf4c5',
  Russet: '#a06257', 'Verde aura': '#384a3a', 'Cocoa cream': '#a8875c', 'Noche oscura': '#000c18',
  'Firy rose': '#efcac1', 'Hede green': '#758d75', 'Rojo dark': '#cb171a', 'Light stone': '#465e80',
  'Verde lirio': '#5d7658', 'Catawba grape': '#543640', 'Verde laurel': '#8c9f8c', Habano: '#e4d9c7',
  'Café ámbar': '#301913', 'Rust terra': '#e26e3f', Taupe: '#ad8d76', 'Vino tinto': '#5a3c3e',
  Salmón: '#dc9883', Lodo: '#222421', 'Azul cadena': '#000c18', 'Gris jaspeado': '#ddd9d6',
  Camel: '#8c5d41', Durazno: '#feecd8', Amarillo: '#ffedbd', Celeste: '#c4d7e5', Rosa: '#fadadb',
  Lavanda: '#d9c3c6', 'Pink champagne': '#e3c7af', Mocha: '#c9a887', Café: '#806f51', Natural: '#cfbe92',
  'Verde manzana': '#b0cb94', Eucalipto: '#93aea7', 'Lila polvo': '#d8cad7', Manteca: '#dee4e0',
  'Taupe cálido': '#a18176', 'Winter moss': '#3e492b', 'Tono oscuro': '#18345b', 'Tono medio': '#39557c',
  'Tono claro': '#7b86a4', 'Tono hielo': '#7a8dad', Gris: '#cccccc', 'Verde pistacho': '#dadbcb',
  Beige: '#f6ebd5', 'Azul jean': '#465e80', Fresa: '#e96690', 'Rosa a rayas': '#e196b7',
  'Lila a rayas': '#c0b1d0', 'Amarillo a rayas': '#ffcf8d', 'New melange': '#d3d6db', 'Hueso baby': '#f8f5e4',
  Baileys: '#cbaa7f', 'Pears blue': '#6c80a5', Latte: '#7f6043', Orégano: '#3f4b27', 'Azul noche': '#384b59',
  Rosado: '#f7d6d5', Plomo: '#5a5c60',
};

// Listas de precios que se repiten en el catálogo Navidad.
const NINOS = [['4', 6.52], ['6', 6.88], ['8', 7.25], ['10', 7.61], ['12', 7.97]];
const POLO_NINOS = [['2', 8.45], ['4', 9.3], ['6', 10.14], ['8', 10.99], ['10', 11.83], ['12', 12.68]];
const JUNIOR = [['14', 8.45], ['16', 8.94], ['18', 9.18]];
const ADULTO = [['P-M', 9.42], ['G-EG', 10.63]];
const POLO_ADULTO = [['P-M', 12.88], ['G-EG', 13.85]];
const tallas = (nombres, ...precios) => nombres.split(' ').map((t, i) => [t, precios[i]]);
const N4 = '4 6 8 10 12';
const BB = '12-18 24-36';

const fila = (marca, catalogo) => ([pagina, nombre, tipo, segmento, codigo, tela, silueta, precios, colores]) => ({
  slug: nombre.toLowerCase(), marca, catalogo, pagina, nombre, tipo, segmento, codigo, tela, silueta, precios,
  colores: colores.split(', '),
});

const navidad = [
  [3, 'Fiorella', 'Buso', 'Niña', '1110262602', 'Algodón', 'Slim', tallas(N4, 7.12, 7.49, 7.85, 8.21, 8.57), 'Crow blue, Spring pink, Lavander niebla, Pistacho'],
  [58, 'Selene', 'Camiseta', 'Dama', '1110412609', 'Algodón', 'Slim', ADULTO, 'Café ámbar, Navi zen, Catawba grape, Crema real'],
  [66, 'Nicolai', 'Camiseta', 'Caballero', '1110172601', 'Algodón', 'Classic', ADULTO, 'Cocoa cream + Negro, Azul cadena + Crudo, Café ámbar + Crema real, Catawba grape + Crema real'],
  [34, 'Emerson', 'Camiseta', 'Niño', '1110012615', 'Algodón', 'Classic', NINOS, 'Flam full, Crudo, Pistacho, Cocoa cream'],
  [42, 'Jimmie', 'Buso', 'Junior', '1108102601', 'Flece texturizado', 'Classic', JUNIOR.map(([t], i) => [t, [9.3, 9.66, 10.02][i]]), 'Crudo, Negro, Verde laurel, Habano'],
  [20, 'Ruby', 'Buso', 'Niña', '1110262603', 'Flece sin perchar', 'Boxy', tallas(N4, 9.06, 9.66, 10.26, 10.87, 11.47), 'Palo rosa, Crema real, Flam full, Lavander'],
  [51, 'Leilani', 'Camiseta', 'Dama', '1108412607', 'Algodón', 'Slim fit', ADULTO, 'Negro, Navi zen, Verde aura, Crema real'],
  [67, 'Felipe', 'Camiseta polo', 'Caballero', '1110182601', 'Piqué', 'Classic', POLO_ADULTO, 'Noche oscura, Negro, Lodo, Gris jaspeado'],
  [33, 'Eduardo', 'Camiseta polo', 'Niño', '1110022602', 'Piqué', 'Classic', POLO_NINOS, 'Noche oscura, Crudo, Firy rose, Hede green'],
  [26, 'Larisa', 'Camiseta', 'Junior', '1110322603', 'Algodón', 'Classic', JUNIOR, 'Crema real, Navi zen, Negro, Verde aura'],
  [12, 'Bianca', 'Camiseta', 'Niña', '1110242604', 'Algodón', 'Slim', tallas('2 4 6 8', 6.16, 6.52, 6.88, 7.25), 'Crudo, Pale peach, Ambrosia, Wax yellow'],
  [57, 'Nora', 'Camiseta', 'Dama', '1110412607', 'Algodón', 'Slim', ADULTO, 'Crema real, Verde aura, Navi zen, Negro'],
  [60, 'Connor', 'Camiseta', 'Caballero', '1108172605', 'Algodón', 'Classic', ADULTO, 'Navi zen, Café ámbar, Catawba grape, Crudo'],
  [39, 'Rony', 'Camiseta', 'Niño', '1110012612', 'Algodón', 'Boxy fit', NINOS, 'Crudo + Plomo, Crudo + Catawba grape, Crema real + Cocoa cream, Pistacho + Verde aura'],
  [44, 'Stephen', 'Camiseta', 'Junior', '1108082601', 'Algodón', 'Regular', JUNIOR, 'Rust terra, Crema real, Negro, Navi zen'],
  [4, 'Kayle', 'Buso', 'Niña', '1108262601', 'Algodón', 'Regular', tallas('2 4 6 8', 6.64, 7, 7.37, 7.73), 'Pale peach, Sage green, Palm pink, Navi zen'],
  [50, 'Josephine', 'Buso', 'Dama', '1108432601', 'Viscosa', 'Slim fit', [['P-M-G', 11.59], ['EG', 12.88]], 'Negro, Habano, Salmón'],
  [68, 'Sam', 'Camiseta polo', 'Caballero', '1110182602', 'Polialgodón', 'Classic', POLO_ADULTO, 'Verde aura, Camel, Navi zen'],
  [37, 'Jaziel', 'Camiseta', 'Niño', '1110012611', 'Algodón', 'Regular', NINOS, 'Pistacho, Crudo, Crow blue, Rojo dark'],
  [21, 'Hana', 'Buso', 'Junior', '1110342601', 'Flece sin perchar', 'Crop', JUNIOR.map(([t], i) => [t, [12.08, 12.68, 13.28][i]]), 'Blanco, Negro, Butter, Lavander'],
  [17, 'Mayerly', 'Camiseta polo', 'Niña', '1110252601', 'Piqué', 'Slim', POLO_NINOS, 'Crudo, Flam full, Pastel lilac, Mini pink'],
  [56, 'Nicole', 'Camiseta', 'Dama', '1110412606', 'Algodón', 'Slim', ADULTO, 'Crudo, Negro, Russet, Crow blue'],
  [69, 'Wilder', 'Camiseta', 'Caballero', '1110172604', 'Algodón', 'Classic', ADULTO, 'Catawba grape, Verde aura, Café ámbar, Navi zen'],
  [29, 'Graham', 'Camiseta', 'Niño', '1108012611', 'Algodón', 'Regular', NINOS, 'Crudo, Cocoa cream, Navi zen, Wax yellow'],
  [43, 'Freddie', 'Camiseta', 'Junior', '1108082605', 'Algodón', 'Classic', JUNIOR, 'Negro, Crudo, Café ámbar, Navi zen'],
  [16, 'Gala', 'Camiseta', 'Niña', '1110242609', 'Algodón', 'Boxy fit', NINOS, 'Crema real, Pale peach, Wax yellow, Spring pink'],
  [48, 'Ariella', 'Camiseta', 'Dama', '1108492603', 'Tela texturizada', 'Classic', ADULTO, 'Crudo, Negro, Vino tinto'],
  [62, 'Nolan', 'Camiseta', 'Caballero', '1108172610', 'Algodón', 'Classic', ADULTO, 'Verde lirio + Crudo, Navi zen + Catawba grape, Navi zen + Verde aura, Negro + Cocoa cream'],
  [40, 'Jhim', 'Camiseta', 'Niño', '1110012613', 'Algodón', 'Boxy fit', NINOS, 'Crema real, Navi zen, Flam full, Catawba grape'],
  [24, 'Ingrid', 'Camiseta', 'Junior', '1110322601', 'Algodón', 'Classic', JUNIOR, 'Flam full, Crudo, Negro, Navi zen'],
  [19, 'Yarisa', 'Camiseta', 'Niña', '1110242611', 'Algodón', 'Classic', NINOS, 'Ambrosia, Icy pink, Crudo, Flam full'],
  [54, 'Berenice', 'Camiseta', 'Dama', '1110412601', 'Algodón', 'Classic', ADULTO, 'Negro, Russet, Pistacho, Crudo'],
  [65, 'Dominick', 'Camiseta', 'Caballero', '1110172602', 'Algodón', 'Classic', ADULTO, 'Negro + Crudo, Café ámbar + Crudo, Crudo + Negro, Lodo + Crudo'],
  [55, 'Lisa', 'Camiseta', 'Dama', '1110412604', 'Algodón', 'Slim', [...ADULTO, ['EEG', 10.87]], 'Cocoa cream, Catawba grape, Crudo, Pistacho'],
  [70, 'Yahir', 'Camiseta', 'Caballero', '1110172606', 'Algodón', 'Classic', ADULTO, 'Crow blue, Crudo, Verde aura, Catawba grape'],
  [49, 'Grace', 'Camiseta', 'Dama', '1108412601', 'Algodón', 'Classic', ADULTO, 'Café ámbar, Negro, Catawba grape, Crudo'],
  [59, 'Irving', 'Buso', 'Caballero', '1108192601', 'Algodón', 'Classic', [['P-M', 10.63], ['G-EG', 11.83]], 'Negro, Café ámbar, Navi zen, Crema real'],
  [71, 'Dalco', 'Camiseta', 'Dama', '12216', 'Algodón', 'Slim', [['P-M', 8.81], ['G-EG', 10.02], ['EEG', 10.26]], 'Negro, Crudo, Navi zen, Verde aura, Flam full, Russet'],
];

const sportyChic = [
  [7, 'Giulia', 'Conjunto', 'Niña', '2211162601', 'Flece sin perchar', 'Classic', tallas(N4, 13.23, 13.77, 14.31, 14.85, 15.39), 'Palo rosa, Eucalipto, Lila polvo'],
  [9, 'Fabio', 'Conjunto', 'Niño', '2211042602', 'Flece sin perchar', 'Classic', tallas(N4, 13.23, 13.77, 14.31, 14.85, 15.39), 'Light stone, Taupe cálido, Winter moss'],
  [8, 'Odette', 'Conjunto', 'Niña', '2211162605', 'Drill y jersey de algodón', 'Camiseta slim, pantalón de basta ancha', tallas(N4, 14.58, 15.12, 15.66, 16.2, 16.74), 'Pale peach + Manteca, Crudo + Icy pink, Icy pink + Lavander niebla'],
  [11, 'Giuseppe', 'Conjunto', 'Niño', '2211042601', 'Jersey y gabardina', 'Camiseta regular, bermuda classic', tallas(N4, 10.8, 11.34, 11.88, 12.42, 12.96), 'Crudo + Light stone, Navi zen + Camel, Café ámbar + Verde aura'],
  [4, 'Damaris', 'Conjunto', 'Niña', '2211162606', 'Lino', 'Blusa en corte A, short classic', tallas(N4, 10.04, 10.58, 11.12, 11.66, 12.2), 'Blanco, Durazno, Habano, Amarillo, Celeste, Rosa'],
  [10, 'Giorgio', 'Conjunto', 'Niño', '2211042606', 'Algodón e índigo', 'Camiseta regular, pantalón classic', tallas(N4, 14.58, 15.12, 15.66, 16.2, 16.74), 'Verde aura + Tono oscuro, Rust terra + Tono medio, Crudo + Tono claro'],
  [5, 'Elise', 'Conjunto', 'Niña', '2211162604', 'Drill y jersey de algodón', 'Camiseta boxy, pantalón capri', tallas(N4, 13.5, 14.04, 14.58, 15.12, 15.66), 'Icy pink + Lavanda, Pale peach + Verde laurel, Crudo + Pink champagne'],
  [12, 'Lui', 'Conjunto', 'Niño', '2307042607', 'Lino e interlock', 'Classic', tallas(N4, 13.23, 13.77, 14.31, 14.85, 15.39), 'Crudo + Light stone, Taupe + Café, Light stone + Habano'],
  [6, 'Eve', 'Conjunto', 'Niña', '2307162612', 'Lino y licra', 'Oversize', tallas(N4, 10.91, 11.45, 11.99, 12.53, 13.07), 'Crudo + Café, Mocha + Natural, Firy rose + Verde manzana'],
];

const abuBaby = [
  [6, 'Kailani', 'Conjunto', 'Niña', '2109162601', 'Flece sin perchar y algodón', '', tallas(BB, 14.95, 16.01), 'Fresa + Crudo, Lila polvo + Crema real, Palo rosa + Wax yellow'],
  [4, 'Aldair', 'Conjunto', 'Niño', '2109042603', 'Flece perchado y algodón', '', tallas(BB, 14.95, 16.01), 'Azul cadena + Wax yellow, Habano + Crema real, Verde laurel + Crudo'],
  [2, 'Malia', 'Chompa', 'Niña', '2109202601', 'Índigo con forro de polialgodón', '', tallas(BB, 12.72, 13.78), 'Tono claro, Tono hielo, Tono medio'],
  [9, 'Dylan', 'Conjunto', 'Niño', '2109042601', 'Flece sin perchar', '', tallas(BB, 10.02, 11.13), 'New melange + Pears blue, Hueso baby + Latte, Baileys + Orégano'],
  [8, 'Pualani', 'Conjunto', 'Niña', '2109162607', 'Buso de licra y overol de lino', '', tallas(BB, 11.13, 12.19), 'Crudo + Rosado, Crudo + Celeste, Crudo + Habano'],
  [3, 'Gibran', 'Chompa', 'Niño', '2109082601', 'Rompevientos con forro de polialgodón', '', tallas(BB, 10.6, 11.66), 'Verde laurel, Gris, Habano'],
  [7, 'Maddi', 'Conjunto', 'Niña', '2109162610', 'Flece listado', '', tallas(BB, 6.36, 7.16), 'Rosa a rayas, Lila a rayas, Amarillo a rayas'],
  [5, 'Derek', 'Conjunto', 'Niño', '2109042608', 'Camiseta gironda y pantalón de twill', '', tallas(BB, 10.23, 11.29), 'Verde pistacho + Camel, Habano + Verde laurel, Beige + Azul jean'],
  [10, 'Jordi', 'Conjunto', 'Niño', '2109042612', 'Lino aura', '', tallas(BB, 6.36, 7.16), 'Azul noche, Beige, Pistacho'],
];

export const PRODUCTOS = [
  ...navidad.map(fila('latini', 'latini-navidad')),
  ...sportyChic.map(fila('latini-sporty', 'latini-sporty-chic')),
  ...abuBaby.map(fila('abu-baby', 'abu-baby')),
];

export const dinero = (n) => '$' + (Number.isInteger(n) && n >= 100 ? n : n.toFixed(2));
export const desde = (p) => Math.min(...p.precios.map(([, v]) => v));
