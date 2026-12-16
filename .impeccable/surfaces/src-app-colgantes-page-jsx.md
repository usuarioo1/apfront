---
version: 1
slug: "src-app-colgantes-page-jsx"
primary_target: "src/app/colgantes/page.jsx"
related_targets: ["src/app/colgantes/ListaDeColgantes.jsx","src/app/colgantes/[colganteId]/page.jsx"]
---

# Colgantes `/colgantes` + detalle `[colganteId]` — Operate (catálogo de tarea)

## Scope
Piloto del patrón de categorías: página de listado + página de detalle. EXTENSIÓN del mundo establecido (DESIGN.md). **Lógica intocable**: fetch vía colgantesApi.js (sin cambios), spinner de carga, bloqueo de clic derecho en imágenes, addItem al carrito, Zoom (react-medium-image-zoom) en el detalle. Copy verbatim: «Añadir al Carrito» (lista), «Agregar al carrito» (detalle), «No incluye cadena», etiquetas «Detalle/Mayor/Stock», «Código». Metadata sin cambios. Enmiendas declaradas: estado vacío del listado (hoy grilla silenciosa) y estado «no encontrado» del detalle re-estilizado + enlace de vuelta — mejoras de estado, no de negocio.

## Audience & job
Comprador comparando piezas por precio/stock; decide entre detalle y mayor, añade al carrito o abre la ficha. Tarea: escanear la grilla, comparar precios, abrir detalle, añadir.

## Proof on hand
Datos reales del backend (precio, precio por mayor, stock, código, descripción), foto de producto por pieza, nota real «No incluye cadena». Sin reseñas ni ratings: no inventarlos.

## Constraints
Mundo establecido: cabecera ultramar con curvas, cuerpo blanco/calcita, esquinas rectas, numerales tabulares en todo dinero/cantidad, filetes. La Ley de la Pirita obliga a racionar el dorado en una grilla de N tarjetas: los botones de tarjeta van en tinta (bg-ink), el dorado se reserva al CTA de la ficha de detalle y a acentos. Sin eyebrows.

## Direction contract
THESIS: la grilla como fichero del taller — cada tarjeta una pieza con su ficha corta comparable (detalle/mayor/stock alineados entre tarjetas), la ficha de detalle como la pizarra del taller con la pieza en grande.

OWN-WORLD: cabecera ultramar con curvas + h1 serif con firma itálica + contador real de piezas; tarjetas cuadradas con borde tinta/10, imagen object-contain sobre calcita con zoom sutil al hover, nombre serif, ficha de 3 filas con filetes y numerales tabulares, nota en versalitas, botón tinta; detalle en split 5/7: imagen con Zoom sobre calcita + h1 serif + ficha + CTA dorado + descripción tras filete.

STORY: el visitante compara alineado, entiende el tramo detalle vs mayor, añade con un clic y abre la ficha sin perder el hilo.

FIRST VIEWPORT: cabecera + contador + primera fila de tarjetas; en detalle: imagen + nombre + ficha + CTA en el fold.

FORM: extensión del mundo confirmado (seed:7e988da179c74a77, mundo establecido sin re-tirada). Momento autorizado: curvas de nivel del sistema; microinteracción: zoom de imagen al hover en tarjetas.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
