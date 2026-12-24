const productos = import.meta.glob('../assets/productos/*.webp', { eager: true, import: 'default' });
const modelos = import.meta.glob('../assets/modelos/*.webp', { eager: true, import: 'default' });
const catalogos = import.meta.glob('../assets/catalogos/*.webp', { eager: true, import: 'default' });

export const fotoProducto = (slug) => productos[`../assets/productos/${slug}.webp`];
export const recorte = (slug) => modelos[`../assets/modelos/${slug}.webp`];
export const portada = (id) => catalogos[`../assets/catalogos/${id}.webp`];
