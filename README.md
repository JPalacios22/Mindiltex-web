# Mindiltex web

Maqueta del sitio mayorista de Mindiltex, hecha en [Astro](https://astro.build). Muestra los productos de Latini, Abú Baby y Latini Sporty y permite armar pacas de 5, 10 y 20 docenas.

## Usar

Requiere Node 22.23.4 o superior.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # abre dist/
npm test         # reglas de pacas y datos del catálogo
```

## Dónde cambiar cada cosa

| Qué | Dónde |
| --- | --- |
| Prendas, precios, tallas y colores | `src/data/productos.js` |
| Pacas, precios de paca y stock | `src/data/pacas.js` |
| Fotos de prendas | `src/assets/productos/<slug>.webp` |
| Catálogos PDF | `public/catalogos/` y `CATALOGOS` en `src/data/productos.js` |
| Colores y tipografía | `src/styles/global.css`, explicado en `DESIGN.md` |

## Origen de las imágenes

Todas salen de los catálogos PDF y la publicidad de Mindiltex; ninguna se generó con IA para este sitio. `src/data/productos.js` guarda el catálogo y la página de cada prenda. De las fotos se retiró el texto impreso del catálogo, y en `src/assets/familia.webp` el logotipo de la portada.

## Pendiente

- El stock es de ejemplo y el pedido no se envía a nadie: falta el backend.
- Precio de las pacas de 10 y 20 docenas, y de 5 docenas en Latini Sporty y Abú Baby.
- Logotipo original de Latini Sporty: el actual se rearmó según la portada del catálogo.
- Historia, dirección, WhatsApp, correo y horario en "Sobre nosotros".
