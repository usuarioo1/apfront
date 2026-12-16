---
version: 1
slug: "src-app-contacto-page-jsx"
primary_target: "src/app/contacto/page.jsx"
related_targets: []
---

# Contacto `/contacto` (src/app/contacto/page.jsx) — Operate (formulario de tarea)

## Scope
Ruta `/contacto` (componente cliente único). EXTENSIÓN del mundo establecido (DESIGN.md, «Cartografía del Lapislázuli»), sin tokens nuevos. **Lógica intocable**: estado formData, handleChange, handleSubmit con axios.post(apiContactos), alertas SweetAlert de éxito/error, useEffect de title/meta dinámico, nombres de campos (name/mail/phone/message) y atributos required.

## Audience & job
Visitante con una consulta específica (pedido, mayor, stock, problema de pedido) que completa el formulario o prefiere un canal directo. Tarea: enviar mensaje / llamar / escribir por WhatsApp.

## Proof on hand
Formulario real conectado a API (apiContactos), WhatsApp +56 9 3867 7974 con mensaje predefinido (mismo que el botón flotante), teléfono tel:, dirección real Galería Plaza de Armas. Sin horarios ni tiempos de respuesta: no inventarlos.

## Constraints
Mundo establecido: cabecera ultramar con curvas, cuerpo blanco/calcita, pirita solo acción primaria y acentos, esquinas rectas, inputs cuadrados con foco pirita, sin eyebrows, sin datos nuevos (sin horarios). El modo de la superficie es Operate: escaneabilidad y formularios de una columna; el mundo vive en la cabecera y los detalles.

## Direction contract
THESIS: la hoja de contacto como folio del taller — canales directos a la izquierda, el formulario a la derecha, sin tarjeta flotante genérica.

OWN-WORLD: banda de cabecera ultramar con curvas de nivel + h1 serif con remate itálico pirita; cuerpo blanco en dos columnas (canales con iconos lucide y filetes | formulario de una columna con inputs cuadrados, etiquetas pequeñas y foco pirita); botón primario dorado (Ley de la Pirita); ghost de WhatsApp como canal secundario.

STORY: el visitante entiende los tres canales (WhatsApp, teléfono, formulario) en segundos y envía la consulta con confianza; la confirmación la sigue dando SweetAlert.

FIRST VIEWPORT: cabecera compacta con h1 «Contacto» + línea de contexto; debajo, en el fold, la izquierda de canales (WhatsApp destacado con CTA) y el arranque del formulario con el primer campo visible.

FORM: extensión del mundo confirmado (seed:7e988da179c74a77, mundo establecido sin re-tirada). Momento autorizado: curvas de nivel del sistema, sin animación nueva.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
