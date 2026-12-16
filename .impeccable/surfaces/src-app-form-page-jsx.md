---
version: 1
slug: "src-app-form-page-jsx"
primary_target: "src/app/form/page.jsx"
related_targets: []
---

# Formulario de Envío `/form` — Operate (paso de compra entre `/cart` y `/checkout`)

## Scope
Extensión del mundo establecido (`DESIGN.md`, en continuidad directa con `/cart` y `/contacto`) hacia el formulario de envío y facturación `/form`. **Lógica intocable**: lectura de `cartItems` desde `CartContext`, estado `conFactura` y `facturaData` (`razonSocial`, `rutEmpresa`, `direccionEmpresa`, `comunaEmpresa`, `giroEmpresa`, `regionEmpresa`), listado de 16 regiones y tabla `costosEnvio`, `formData` (`nombre`, `email`, `telefono`, `rut`, `region`, `comuna`, `direccion`, `referencia`), cálculo de precios detalle/mayor (`> $100.000` aplica mayor + envío gratis), payload exacto a `POST apiSaveOrder`, guardado de `orderId` y `costoEnvio` en `localStorage`, y `router.push('/checkout')`. Copy clave preservado: «Formulario de Envío», «¿Necesitas factura?», «Datos para Factura», «Resumen de la Compra», «Finalizar Compra» / «Procesando...», etiquetas de todos los campos. Enmiendas declaradas: cabecera ultramar + `<FranjaInformativa />` + barra de compra por mayor cuando aplica, estado vacío cuando el carrito no tiene piezas (evitando envíos vacíos), asociación explícita `htmlFor`/`id` en campos de factura, alerta de error visible (`role="alert"`) si falla el envío al backend y enlace de vuelta a `/cart`.

## Audience & job
Comprador listo para despachar su pedido: ingresa datos personales y dirección de envío, opcionalmente solicita factura empresarial, verifica el costo de envío por región y el total final en el resumen lateral, y confirma para pasar al pago en `/checkout`.

## Proof on hand
Piezas reales en `CartContext`, tabla real de costos de envío por las 16 regiones de Chile y política real de mayorista/envío gratis sobre $100.000 (`WholeSale`). Sin sellos ni garantías inventadas.

## Constraints
Mundo establecido: cabecera ultramar con curvas de nivel, cuerpo blanco, panel de resumen y bloque de factura en calcita (`bg-calcite-100`), esquinas rectas (0px en inputs, select, textarea, botones y tarjetas), numerales tabulares en dinero y cantidades, filetes `ink/10`. La Ley de la Pirita reserva el dorado al CTA primario (`Finalizar Compra`), curvas y acentos AA (`text-pyrite-600` sobre blanco, `text-pyrite-700` sobre calcita). Sin eyebrows ni clases legacy (`indigo-*`, `green-*`, `gray-*`).

## Direction contract
THESIS: el formulario como hoja de despacho del taller — campos claros agrupados en 2 columnas a la izquierda y resumen fijo del pedido en calcita a la derecha, actualizando envío y total en vivo al elegir región.

OWN-WORLD: cabecera ultramar con curvas de nivel doradas + h1 Instrument Serif con firma itálica; franja informativa + banner de mayorista si aplica; split 7/5 sobre blanco: formulario con campos de canto recto y bloque desplegable de factura en calcita a la izquierda + resumen sticky en calcita a la derecha con miniaturas cuadradas, subtotal, envío reactivo a la región y total en serif monumental; CTA primario dorado al pie del formulario.

STORY: el cliente completa sus datos sin fricción, activa factura solo si la necesita, ve de inmediato cuánto cuesta el envío a su región (o envío gratis sobre $100.000) y avanza con seguridad a `/checkout`.

FIRST VIEWPORT: cabecera ultramar + franja informativa + enlace de vuelta al carrito + inicio del formulario y resumen sticky visibles juntos en escritorio.

FORM: extensión del mundo confirmado (seed: none (pinned) — "ahora la ruta /form sigue corrigiendola", en continuidad con `/cart` y `/contacto`, heredando el mundo establecido `seed:7e988da179c74a77`). Momento autorizado: curvas de nivel del sistema; microinteracción: actualización inmediata del costo de envío y total al cambiar región + despliegue limpio del bloque de factura.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
