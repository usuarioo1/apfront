---
version: 1
slug: "src-app-cart-page-jsx"
primary_target: "src/app/cart/page.jsx"
related_targets: ["src/components/WholeSale.jsx"]
---

# Carrito `/cart` (src/app/cart/page.jsx) — Operate (tarea de revisión de compra)

## Scope
Ruta `/cart` + franja compartida `WholeSale.jsx` (re-skin visual únicamente, contenido verbatim). EXTENSIÓN del mundo establecido (DESIGN.md). **Lógica intocable**: CartContext (addItem/removeItem, límites de stock), isNavigating + handleContinuarCompra → /form, getStock/getPrecioBase/getPrecioMayor, cálculo de descuento por mayor (subtotal > $100.000), flag esMayor y precios por línea. Única enmienda justificada: el estado vacío enlazaba a `/productos`, ruta que no existe (404) → se re-enlaza a `/catalogo` (bug de destino, no de lógica).

## Audience & job
Comprador que revisa su selección, ajusta cantidades dentro del stock y continúa al checkout (/form). Tarea: leer línea por línea, ajustar cantidad, entender el precio (por mayor si supera $100.000) y continuar.

## Proof on hand
Precios y stock reales por ítem del carrito; nota «precio por mayor» existente; mensajes de stock («Stock disponible», «Stock máximo alcanzado»); estado de carga del botón («Cargando…» con spinner). Sin promesas nuevas de despacho en esta página (la franja ya las carga, verbatim).

## Constraints
Mundo establecido: cabecera ultramar con curvas, cuerpo blanco, filas con filetes, numerales tabulares en todo dato de dinero/cantidad, botón primario dorado, ghost para secundarios, esquinas rectas, sin eyebrows, estados disabled/visible claros. La tabla `<table>` genérica se reemplaza por filas de carrito — mismo contenido, sin columnas fantasma.

## Direction contract
THESIS: el carrito como manifiesto de bultos — cada línea es una pieza con su ficha corta, y el total vive en una columna de resumen que siempre está a la vista.

OWN-WORLD: cabecera ultramar con curvas + h1 serif con firma itálica; filas de línea (imagen cuadrada con filete, nombre + precio unitario, stepper cuadrado −/+ con límites de stock, total de línea en tabular) separadas por hairlines; resumen en caja calcita con filete, total en serif grande y CTA dorado (deshabilitado/«Cargando…» como hoy).

STORY: el visitante entiende qué lleva, cuánto paga (y cuándo aplica por mayor) y cómo seguir; el stock frena la cantidad sin sorpresas.

FIRST VIEWPORT: cabecera compacta + franja de garantías + primera línea del carrito y el resumen a la derecha en desktop; en móvil el resumen cierra la lista.

FORM: extensión del mundo confirmado (seed:7e988da179c74a77, mundo establecido sin re-tirada). Momento autorizado: ninguno nuevo — página de tarea, precisión sobre expresión.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
