---
version: 1
slug: "src-app-conjuntos-page-jsx"
primary_target: "src/app/conjuntos/page.jsx"
related_targets: ["src/app/conjuntos/ListaDeConjuntos.jsx","src/app/conjuntos/[conjuntoId]/page.jsx"]
---

# Conjuntos `/conjuntos` + detalle `[conjuntoId]` — Operate (catálogo de tarea)

## Scope
Extensión del patrón de categorías (`DESIGN.md`, pilotado en `/colgantes` y replicado en `/pulseras`) hacia `/conjuntos` (listado + detalle). **Lógica intocable**: fetch vía `conjuntosApi.js` (sin cambios), spinner de carga, bloqueo de clic derecho en imágenes, `addItem` al carrito, `Zoom` (`react-medium-image-zoom`) en el detalle y cálculo de precios detalle/mayor. Copy verbatim: «Añadir al Carrito» (lista), «Agregar al carrito» (detalle), «No incluye cadena» (presente en el listado original de conjuntos), etiquetas «Detalle/Mayor/Stock», «Código». Metadata de `page.jsx` sin cambios. Enmiendas declaradas: estado vacío y estado de error recuperable con reintento en el listado, estado «no encontrado» re-estilizado con enlace de vuelta en el detalle.

## Audience & job
Comprador comparando conjuntos coordinados de lapislázuli por precio detalle/mayor y stock; decide y añade al carrito o abre la ficha ampliada para inspeccionar el set y leer la descripción.

## Proof on hand
Datos reales del backend (precio, precio por mayor, stock, código, descripción), foto de producto por conjunto y nota real «No incluye cadena». Sin reseñas ni ratings: no inventarlos.

## Constraints
Mundo establecido: cabecera ultramar con curvas de nivel, franja informativa mayorista/envío, cuerpo blanco/calcita, esquinas rectas (0px), numerales tabulares en dinero/cantidades, filetes `ink/10`. La Ley de la Pirita raciona el dorado: botones de tarjeta en tinta (`bg-ink`), dorado reservado al CTA primario del detalle y acentos/curvas. Sin eyebrows. Contraste AA en textos secundarios sobre blanco (`text-ink/65`) y anillos de foco (`ring-pyrite-600`).

## Direction contract
THESIS: la grilla como fichero del taller — cada tarjeta es un conjunto con su ficha corta comparable (detalle/mayor/stock + nota de cadena alineados), y la ficha de detalle actúa como pizarra del taller con el set ampliable.

OWN-WORLD: cabecera ultramar con curvas de nivel doradas + h1 Instrument Serif con firma itálica en pirita clara + contador real de piezas; tarjetas de canto recto con borde tinta/10, imagen `object-contain` sobre calcita con zoom sutil al hover, nombre serif, ficha de 3 filas con filetes y numerales tabulares, nota «No incluye cadena» en versalitas, botón tinta; detalle en split 5/7 con enlace de vuelta, imagen con Zoom sobre calcita + h1 serif + código + ficha + CTA dorado + descripción tras filete.

STORY: el visitante escanea y compara precios detalle vs mayor, confirma que el set no incluye cadena, añade directo al carrito o abre la ficha para ampliar la imagen y volver al listado sin perder contexto.

FIRST VIEWPORT: cabecera ultramar + franja informativa + contador de piezas + primera fila de tarjetas; en detalle: enlace de vuelta + imagen con zoom + nombre + ficha de precios + CTA dorado dentro del fold.

FORM: extensión del mundo confirmado (seed: none (pinned) — "ahora continua con la ruta de conjuntos", siguiendo `/colgantes` y `/pulseras`, heredando el mundo establecido `seed:7e988da179c74a77`). Momento autorizado: curvas de nivel del sistema; microinteracción: zoom sutil de imagen al hover en tarjetas.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
