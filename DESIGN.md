---
name: Mindiltex
description: Ropa al por mayor en pacas, tres marcas en una sola casa.
colors:
  azul-rey: "#012af9"
  azul-hondo: "#001db3"
  tinta: "#0b1026"
  texto: "#454d6b"
  linea: "#ccd4e8"
  niebla: "#edf1fb"
  carton: "#d6ae84"
  carton-tinta: "#33210e"
  abu: "#08759c"
  abu-claro: "#c9e9f5"
  abu-tinta: "#0b3c50"
  sporty: "#33497b"
  aviso: "#a3260f"
  aviso-fondo: "#fde6df"
  hay-stock: "#0d5426"
  hay-stock-fondo: "#dff3e4"
  borde-campo: "#7e89ad"
  borde-hover: "#8f9cc4"
  borde-pendiente: "#9aa5c4"
  bloqueado: "#59617f"
  bloqueado-fondo: "#d5dae9"
  blanco: "#ffffff"
typography:
  display:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 4.7vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 450
    lineHeight: 1.6
  cifra:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
  panel:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 800
  paso:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
  entrada:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 450
  destacado:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 450
  base:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 450
  etiqueta:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
  nota:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 450
  mini:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
  nano:
    fontFamily: "Montserrat Variable, Montserrat, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
rounded:
  base: "4px"
  etiqueta: "3px"
spacing:
  seccion: "clamp(64px, 9vw, 120px)"
  margen: "clamp(20px, 4.5vw, 64px)"
components:
  boton:
    backgroundColor: "{colors.azul-rey}"
    textColor: "{colors.blanco}"
    rounded: "{rounded.base}"
    padding: "12px 28px"
    height: "54px"
  boton-hover:
    backgroundColor: "{colors.azul-hondo}"
  resumen-paca:
    backgroundColor: "{colors.carton}"
    textColor: "{colors.carton-tinta}"
    rounded: "{rounded.base}"
    padding: "30px"
  etiqueta-prenda:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.etiqueta}"
    padding: "7px 12px"
---

# Design System: Mindiltex

## Overview

**Creative North Star: "La fila de tallas"**

Mindiltex vende tallas completas, y el sitio lo muestra: personas reales, con prendas reales, ordenadas por estatura sobre el azul de la marca. La prenda siempre se ve antes que el texto.

La estructura sigue la de cotopaxi.com.ec por pedido del cliente: cabecera blanca con enlaces simples, apertura a todo el ancho, enlaces subrayados con flecha, columnas separadas por líneas finas, una banda oscura con carrusel y una foto junto a un bloque de color. Los colores salen de la publicidad de Mindiltex.

**Key Characteristics:**
- Bandas de color a todo el ancho, sin degradados.
- Una sola tipografía, Montserrat, con contraste por peso.
- Color cartón solo para hablar de pacas.
- Esquinas casi rectas (4px).

## Colors

Azul rey y tinta sobre blanco, con el cartón de la caja de envío como tercer color.

### Primary
- **Azul rey** (#012af9): apertura, botones, enlaces, selección y foco.
- **Azul hondo** (#001db3): estado hover de botones y enlaces.

### Secondary
- **Cartón** (#d6ae84), con **Tinta de cartón** (#33210e) para el texto: resumen, precio y ganancia de la paca.

### Tertiary
- **Abú** (#08759c): solo la marca Abú Baby. Su fondo claro es #c9e9f5 con texto #0b3c50.
- **Sporty** (#33497b): solo la marca Latini Sporty, sobre niebla. Es el azul de su catálogo.

### Neutral
- **Tinta** (#0b1026): títulos, banda oscura y pie.
- **Texto** (#454d6b): párrafos.
- **Línea** (#ccd4e8) y **Niebla** (#edf1fb): separadores, bordes y fondos suaves.
- **Aviso** (#a3260f): errores y falta de stock (fondo #fde6df). **Hay stock** (#0d5426 sobre #dff3e4) es el único verde.

### Named Rules
**The Cartón Rule.** El color cartón aparece solo cuando se habla de una paca: contenido, inversión, ganancia o cómo se vende.

## Typography

**Display / Body Fonts:** Montserrat Variable, con Arial de respaldo. Es la letra de la publicidad actual de Mindiltex.

### Hierarchy
- **Display** (800, clamp(2.25rem, 4.7vw, 4rem), 1.1, -0.025em): un título por página.
- **Headline** (800, clamp(1.75rem, 3.2vw, 2.75rem), 1.1): título de sección.
- **Title** (800, 1.25rem, 1.1): pasos y nombres de catálogo.
- **Body** (450, 1.0625rem, 1.6): párrafos, hasta unos 62 caracteres por línea.

Los pasos menores van de 0.75rem a 1.625rem: nota y etiqueta para datos secundarios, destacado y entrada para introducciones, cifra y panel para montos. Inicio y Sobre nosotros reducen el título a 3.75rem y 3.5rem para que quepa junto a la foto.

Los precios usan cifras tabulares.

## Layout

Contenedor de 1320px con margen lateral fluido (20 a 64px). Las secciones se separan con 64 a 120px. La rejilla de prendas pasa de 4 a 3 columnas en 1000px y a 2 en 720px. En móvil la cabecera usa dos filas y muestra los cuatro enlaces, sin menú oculto.

## Elevation & Depth

Plano, con capas de color. Solo tienen sombra los objetos físicos: la caja y las portadas de los catálogos.

- **Portada** (`0 14px 28px -12px #0b102666`): portadas de PDF.
- **Caja** (`drop-shadow(0 34px 26px #3321224d)`): caja grande de Inicio.

## Shapes

Esquinas de 4px en botones, fotos, campos y paneles. Bordes de 1px para separar y de 2px para opciones que se eligen. El borde discontinuo significa pendiente o no disponible.

## Components

### Botones
Rectos y directos. 54px de alto, azul rey con texto blanco; azul hondo al pasar el cursor; gris (#d5dae9) cuando está bloqueado. Sobre azul rey el botón es tinta.

### Enlaces
Negrita con subrayado de 2px y flecha dibujada en SVG, que avanza 6px al pasar el cursor.

### Opciones de paca
Radios nativos con borde de 2px. La opción elegida usa borde azul rey y fondo niebla. El foco es un contorno de 3px.

### Prenda
Foto 4:5, nombre, tipo y precio inicial, sin caja alrededor. Al pasar el cursor se subraya el nombre.

### Campos
52px de alto, borde de 1px (#7e89ad). El error usa borde aviso de 2px y un mensaje debajo que dice qué escribir.

### Resumen de la paca
Panel cartón fijo a la derecha en escritorio. Muestra contenido, colores, inversión y ganancia. Un precio sin confirmar dice "Por confirmar con un asesor".

### Fila de tallas
Cinco modelos recortados, del más bajo al más alto, con una etiqueta blanca de nombre y precio. Entran desde abajo, uno tras otro, una sola vez.

## Do's and Don'ts

### Do:
- **Do** mostrar la prenda en foto grande antes de explicarla.
- **Do** escribir "Por confirmar" o "Por completar" cuando falta un dato.
- **Do** usar el logotipo de cada marca en un solo color.
- **Do** respetar `prefers-reduced-motion`.

### Don't:
- **Don't** usar el cartón (#d6ae84) fuera de las pacas.
- **Don't** agregar una segunda tipografía.
- **Don't** usar degradados, vidrio esmerilado ni sombras en tarjetas.
- **Don't** inventar precios, cifras, testimonios ni datos de contacto.
