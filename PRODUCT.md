# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Principal:** comprador particular en Chile que busca joyería artesanal de lapislázuli chileno y compra online (Confirmado en entrevista, 2026-12-09: foco retail).
- **Secundario:** comprador mayorista (tiendas y revendedores) — el sitio muestra precios por mayor en compras superiores a $100.000 (evidencia: componente WholeSale usado en páginas de categorías).
- Público que visita la tienda física en Galería Plaza de Armas, Santiago (dirección en el Footer).

## Product Purpose

Tienda online de joyería artesanal chilena de lapislázuli y plata alpaca (Artesanías Pachy). Vende por catálogo de categorías con carrito y pago vía MercadoPago. El éxito es una compra completada online o un contacto por WhatsApp/formulario.

## Positioning

Joyas artesanales hechas a mano con lapislázuli chileno, vendidas por un taller con tienda física en el centro de Santiago (Galería Plaza de Armas, Monjitas 873, Local 577). Un marketplace genérico no puede copiar el origen (piedra chilena) ni la tienda física.

## Operating Context

- Comercio con despacho a todo Chile; envío gratis sobre $100.000 (evidencia del sitio).
- Atención directa por WhatsApp (+56 9 3867 7974) y formulario de contacto.
- Pagos procesados por MercadoPago (logo visible en el footer; checkout propio en /checkout).
- Presencia en Facebook e Instagram (artesaniaspachy).

## Capabilities and Constraints

- Stack existente: Next.js 14 (App Router), React 18, Tailwind CSS 3 + daisyUI 4, lucide-react. No agregar dependencias innecesarias.
- APIs internas de solo lectura por categoría (aros, collares, pulseras, etc.); la landing actual no consume datos de productos.
- Imágenes de producto alojadas en Cloudinary (res.cloudinary.com ya autorizado en next.config).
- Lógica de negocio, endpoints, modelos, autenticación y rutas existentes: no modificar.
- Sitio íntegramente en español (Chile, es_CL).

## Brand Commitments

- Nombre: **Artesanías Pachy** (fijo).
- Sin manual de marca: libertad confirmada por el usuario (2026-12-09) para derivar la identidad desde el producto (lapislázuli chileno: azul profundo, destellos de pirita dorada, calcita blanca).
- Wordmark existente en Cloudinary (uso en metadatos); no obligatorio en interfaz.

## Evidence on Hand

- Fotografías reales de productos y categorías en Cloudinary (usadas en categorías, héroe y metadatos).
- Texto real sobre el lapislázuli en la landing actual (3 párrafos en Lapislazuli.jsx).
- Precios por mayor y envío gratis sobre $100.000 (componente WholeSale, copy real del sitio).
- Dirección física, teléfono, redes sociales (Footer + JSON-LD del layout).
- No hay testimonios, reseñas ni prensa: no inventarlos.

## Product Principles

1. La piedra es la protagonista: la identidad visual nace del material, no de plantillas.
2. Hecho a mano, con tienda real: mostrar cercanía y confianza antes que genericidad.
3. Comprar debe ser fácil: el camino a catálogo/carrito nunca queda muerto (el banner "Catálogo" actual no es clicable).
4. Cada dato visible debe ser verdad del negocio, nunca un reclamo inventado.

## Accessibility & Inclusion

- Texto real (no cocido en imágenes) para titulares; contraste AA; navegación por teclado y foco visible.
