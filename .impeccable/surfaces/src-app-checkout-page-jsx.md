---
version: 1
slug: "src-app-checkout-page-jsx"
primary_target: "src/app/checkout/page.jsx"
related_targets: ["src/components/Pago.jsx"]
---

# Checkout `/checkout` + `Pago.jsx` — Operate (cierre de pago)

## Scope
Extensión del mundo establecido (`DESIGN.md`, en continuidad directa con `/cart` y `/form`) hacia la página de pago `/checkout` y su componente exclusivo `src/components/Pago.jsx`. **Lógica intocable**: `CartContext` (`cartItems`), lectura de `costoEnvio` desde `localStorage`, cálculo de subtotal/mayor (`> $100.000` aplica mayor + envío gratis), eventos Facebook Pixel (`InitiateCheckout` y `AddPaymentInfo` con `mercadopago` y `bank_transfer` y exactos campos `value`, `currency: 'CLP'`, `contents`, `num_items`/`payment_method`), inicialización de Mercado Pago (`initMercadoPago` con `NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY` y `locale: 'es-CL'`), `POST apiCreatePreference` con `{ title: "Productos del carrito", quantity: 1, price: total, orderId }`, redirección directa al sitio de pago de Mercado Pago desde el botón `Pagar` (`init_point` o respaldo `https://www.mercadopago.cl/checkout/v1/redirect?pref_id=<id>` en lugar de montar un segundo botón `<Wallet />`), y datos reales de transferencia bancaria (`artesaniaspachyml@gmail.com`, asunto `"Pago vía transferencia"`, Héctor González Jofré, Banco Santander Cuenta corriente, `2197239-8`). Enmiendas declaradas: cabecera ultramar + `<FranjaInformativa />` + banner mayorista cuando aplica, estado vacío cuando no hay piezas en el carrito, enlace de vuelta a `/form`, sustitución del modal daisyUI (`#my_modal_1`) por un bloque desplegable inline dentro de la columna de pagos (permitiendo ver el total del resumen junto a los datos bancarios), botón de copiado del número de cuenta y estados de carga/error en `Pago.jsx`.

## Audience & job
Comprador listo para pagar su pedido: confirma el resumen final (piezas, envío y total) y elige entre pago online con Mercado Pago o transferencia bancaria directa.

## Proof on hand
Piezas del carrito, costo de envío guardado desde `/form`, integración real de Mercado Pago (`Wallet`) y datos bancarios reales del taller. Sin insignias ni testimonios inventados.

## Constraints
Mundo establecido: cabecera ultramar con curvas de nivel, cuerpo blanco, resumen sticky y ficha de transferencia en calcita (`bg-calcite-100`), esquinas rectas (0px), numerales tabulares en todo dinero y cuenta bancaria, filetes `ink/10`. La Ley de la Pirita reserva el dorado al CTA principal (`Pagar` en Mercado Pago) y acentos AA (`text-pyrite-600` sobre blanco, `text-pyrite-700` sobre calcita); el botón secundario de transferencia usa tinta (`bg-ink`). Sin eyebrows ni clases daisyUI (`btn`, `modal`, `modal-box`, `gray-*`, `green-*`, `blue-*`).

## Direction contract
THESIS: el cierre de pago como mostrador del taller — dos vías de pago claras a la izquierda (Mercado Pago como acción primaria dorada y transferencia bancaria desplegable sin modal invasivo) frente al resumen sticky en calcita a la derecha.

OWN-WORLD: cabecera ultramar con curvas de nivel doradas + h1 Instrument Serif con firma itálica; franja informativa + banner de mayorista si aplica; split 7/5 sobre blanco: dos bloques de canto recto en la columna izquierda (Pago online con Mercado Pago + Transferencia bancaria desplegable con ficha en calcita y copia rápida de cuenta) y resumen sticky en calcita a la derecha con miniaturas cuadradas, subtotal, envío y total en serif monumental.

STORY: el cliente verifica el monto exacto por última vez, paga con Mercado Pago o despliega los datos de transferencia sin perder de vista el total, y confirma su compra sin fricción.

FIRST VIEWPORT: cabecera ultramar + franja informativa + enlace de vuelta a datos de envío + bloques de pago y resumen sticky visibles juntos en escritorio.

FORM: extensión del mundo confirmado (seed: none (pinned) — "ahora la pagina de /checkout", en continuidad con `/cart` y `/form`, heredando el mundo establecido `seed:7e988da179c74a77`). Momento autorizado: curvas de nivel del sistema; microinteracción: preparación con feedback del botón de Mercado Pago, despliegue inline de datos bancarios y copia al portapapeles del número de cuenta.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
