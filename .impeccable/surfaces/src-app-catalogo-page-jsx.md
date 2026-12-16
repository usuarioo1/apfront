---
version: 1
slug: "src-app-catalogo-page-jsx"
primary_target: "src/app/catalogo/page.jsx"
related_targets: ["src/app/catalogo/[productoId]/page.jsx"]
---

# Catálogo Completo `/catalogo` + detalle `[productoId]` — Operate (catálogo maestro)

## Scope
Extensión del patrón de categorías (`DESIGN.md`, pilotado en `/colgantes` y replicado en todas las categorías) hacia el catálogo maestro `/catalogo` y su detalle `/catalogo/[productoId]`. **Lógica intocable**: consumo exclusivo de las 8 funciones `*Api.js` existentes (`getAccesorios`, `getAros`, `getCadenas`, `getColgantes`, `getCollares`, `getConjuntos`, `getFiguras`, `getPulseras`, sin modificar ningún `*Api.js`), `addItem(producto)` recibiendo el objeto original del producto sin mutación, rutas `/catalogo` y `/catalogo/[productoId]` intactas, `useParams()` y búsqueda por `p._id === productoId || p.id === productoId`, `Zoom` (`react-medium-image-zoom`). Copy verbatim: «Catálogo completo», «Agregar al carrito», «Detalle/Mayor/Stock», «Código», «Volver al catálogo». Enmiendas declaradas: cabecera ultramar + `<FranjaInformativa />`, filtros en cliente por las 8 categorías reales + buscador por nombre/código + paginación en cliente (24 piezas por página sin dependencias extra) sobre los datos ya cargados, `Promise.allSettled` con estado de error recuperable, bloqueo de clic derecho en imágenes, grilla uniforme `1→2→4`, estado vacío/sin coincidencias y detalle en split `5/7` con estado «no encontrado» con `<h1>`.

## Audience & job
Comprador que quiere explorar todo el catálogo en un solo lugar, filtrar rápidamente por categoría o buscar por nombre/código, comparar precio detalle vs mayor, añadir al carrito o abrir la ficha ampliada.

## Proof on hand
Datos reales de las 8 categorías del backend (nombre, foto, código, precio detalle, precio por mayor, stock, descripción) y política real de mayorista/envío gratis sobre $100.000 (`WholeSale`). Sin reseñas ni ratings: no inventarlos.

## Constraints
Mundo establecido: cabecera ultramar con curvas de nivel, franja informativa mayorista/envío, cuerpo blanco/calcita, esquinas rectas (0px en tarjetas, filtros, buscador y botones), numerales tabulares, filetes `ink/10`. La Ley de la Pirita raciona el dorado: filtros activos y botones de tarjeta en tinta (`bg-ink`), dorado reservado al CTA primario del detalle, recuperaciones y curvas/acentos. Sin eyebrows. Contraste AA (`text-ink/65`, `ring-pyrite-600`).

## Direction contract
THESIS: el catálogo maestro como índice completo del taller — barra sobria de filtro por categoría y búsqueda rápida sobre el fichero unificado de tarjetas comparables, más ficha de detalle en split 5/7 con zoom.

OWN-WORLD: cabecera ultramar con curvas de nivel doradas + h1 Instrument Serif con firma itálica en pirita clara; franja informativa en calcita; barra de filtrado de canto recto (pills rectangulares en tinta/blanco con contadores tabulares + buscador con borde tinta/20); tarjetas de canto recto con borde tinta/10, imagen `object-contain` sobre calcita con zoom sutil al hover, nombre serif, código tabular opcional, ficha de 3 filas y botón tinta; detalle en split 5/7 con enlace de vuelta, imagen con Zoom sobre calcita + h1 serif + código + ficha + CTA dorado + descripción tras filete.

STORY: el visitante domina todo el inventario desde una sola vista, acota por categoría o busca un código/nombre, compara detalle vs mayor, añade al carrito o inspecciona la pieza con zoom sin perder contexto.

FIRST VIEWPORT: cabecera ultramar + franja informativa + barra de filtros/búsqueda + contador + primera fila de tarjetas; en detalle: enlace de vuelta + imagen con zoom + nombre + ficha de precios + CTA dorado dentro del fold.

FORM: extensión del mundo confirmado (seed: none (pinned) — "ahora la ruta de catalogo", siguiendo `/colgantes` y el resto de categorías, heredando el mundo establecido `seed:7e988da179c74a77`). Momento autorizado: curvas de nivel del sistema; microinteracción: zoom sutil de imagen al hover en tarjetas y filtrado instantáneo en cliente.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
