---
name: "Artesanías Pachy"
description: "Cartografía del Lapislázuli — joyería artesanal chilena como carta de expedición andina: ultramar profundo, calcita cálida y oro de pirita racionado."
colors:
  ultramar-noche: "#091229"
  ultramar-profundidad: "#0E1D3D"
  pirita-oro: "#E4C26A"
  pirita-clara: "#EFD795"
  pirita-bronce: "#C9A23B"
  pirita-honda: "#8A6A1F"
  calcita-luz: "#FAF8F2"
  calcita-calida: "#F4F1E9"
  tinta-mineral: "#16233F"
  blanco-mineral: "#FFFFFF"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontWeight: 400
    fontSize: "clamp(3rem, 7.5vw, 6rem)"
    lineHeight: "1.04"
    letterSpacing: "0em"
  headline:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontWeight: 400
    fontSize: "clamp(2.25rem, 4vw, 3rem)"
    lineHeight: "1.08"
  title:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontWeight: 400
    fontSize: "1.875rem"
    lineHeight: "1.1"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontWeight: 400
    fontSize: "1rem"
    lineHeight: "1.625"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontWeight: 600
    fontSize: "0.8125rem"
    lineHeight: "1.2"
    letterSpacing: "0.18em"
rounded:
  none: "0px"
  sm: "2px"
spacing:
  sm: "16px"
  md: "24px"
  lg: "32px"
  section: "64px"
  section-lg: "96px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.pirita-oro}"
    textColor: "{colors.ultramar-noche}"
    typography: "Archivo 700, 0.875rem, uppercase, tracking 0.12em"
    rounded: "{rounded.none}"
    padding: "16px 32px"
  button-primary-hover:
    backgroundColor: "{colors.pirita-clara}"
  button-ghost-dark:
    backgroundColor: "transparent"
    textColor: "{colors.calcita-luz}"
    typography: "Archivo 600, 0.875rem, uppercase, tracking 0.12em"
    rounded: "{rounded.none}"
    padding: "16px 32px"
  card-category:
    backgroundColor: "{colors.ultramar-profundidad}"
    textColor: "{colors.calcita-luz}"
    typography: "Instrument Serif 400, 1.875rem"
    rounded: "{rounded.none}"
    size: "aspect-ratio 4/5"
    padding: "20px"
  card-index:
    backgroundColor: "{colors.ultramar-noche}"
    textColor: "{colors.calcita-luz}"
    typography: "Instrument Serif 400, 1.875rem"
    rounded: "{rounded.none}"
    padding: "24px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.calcita-calida}"
    typography: "Archivo 500, 0.8125rem, uppercase, tracking 0.18em"
  nav-dropdown:
    backgroundColor: "{colors.ultramar-profundidad}"
    textColor: "{colors.calcita-calida}"
    rounded: "{rounded.none}"
    width: "240px"
    padding: "8px 0"
  field-notes-band:
    backgroundColor: "{colors.ultramar-noche}"
    textColor: "{colors.calcita-calida}"
    typography: "Archivo 700, 0.6875rem, uppercase, tracking 0.22em"
    rounded: "{rounded.none}"
    padding: "20px 24px"
---

# Design System: Artesanías Pachy

## Overview

**Creative North Star: "Cartografía del Lapislázuli"**

La página es una carta de expedición andina: quien visita no cae en una plantilla de e-commerce con una piedra de fondo, sino que lee el mapa del mineral — el lapislázuli chileno es el terreno y el oro de la pirita traza sus curvas de nivel. El ultramar profundo carga el héroe y las bandas oscuras; la calcita cálida y el blanco portan la lectura; el dorado aparece racionado, solo donde hay acción o veta. La identidad nace del material, no de plantillas: la piedra es la protagonista (compromiso durable de producto).

El carácter es monumental y sobrio: serif de grabado a escala máxima, versalitas espaciadas como voz de archivo de campo, esquinas rectas, sombras suaves con peso y una retícula aireada donde conviven un sello de 10px con tracking 0.3em y un titular de 6rem. La profundidad se lee dos veces: por sombras que levantan la piedra del suelo y por scrims que velan la fotografía. Cada dato visible debe ser verdad del negocio; no hay reclamos inventados.

Alcance honesto: este mundo reemplaza al anterior en la landing (`/`) y en Navbar y Footer compartidos. El resto de las páginas interiores aún porta el look previo (daisyUI) — es un estado transitorio de migración, no una regla del sistema: se migra antes de mezclar ambos lenguajes en una misma superficie.

**Key Characteristics:**
- El catálogo es el terreno: la página se lee como mapa del mineral, no como vitrina genérica.
- Ultramar profundo carga héroe y bandas oscuras; calcita cálida y blanco portan la lectura.
- El dorado pirita se reserva por ley: acción primaria, vetas/curvas de nivel y filetes de estado.
- Instrument Serif monumental para display; Archivo en versalitas espaciadas con numerales tabulares para la voz de campo.
- Curvas de nivel doradas animadas (SVG con trazo dibujado) repetidas en héroe, tarjeta índice, banda de catálogo y banda de contacto.
- Esquinas cuadradas, sombras suaves con offset, profundidad leída por scrims sobre fotografía.

## Colors

Paleta mineral de tres voces: un ultramar que domina el terreno, un dorado que se raciona y una calcita que deja leer.

### Primary
- **Ultramar Noche** (#091229): el fondo del mundo — héroe a sangre, Navbar, Footer, banda de contacto, tarjeta índice de catálogo — y la base de todos los scrims sobre fotografía. Es el campo oscuro donde la lectura ocurre en calcita.
- **Ultramar Profundo** (#0E1D3D): la segunda profundidad — dropdown de nav, ficha translúcida de tienda, base bajo las fotos de categoría; también el theme-color del documento.

### Secondary
- **Pirita Oro** (#E4C26A): el color de decisión — botones de acción primaria, trazo de curvas de nivel, filete de hover de tarjetas, iconos de notas de campo, badge del carrito, selección de texto.
- **Pirita Clara** (#EFD795): estado hover del dorado y remate itálico de los titulares clave.
- **Pirita Bronce** (#C9A23B): el anillo de foco visible de todo el sistema y la base tonal de la sombra dorada.
- **Pirita Honda** (#8A6A1F): el único dorado con contraste AA sobre fondos claros — enlaces de acción sobre calcita («Todo el catálogo»).

Escalera de velos (observada, no tokenizada): la calcita se lee sobre ultramar en gradiente de opacidad — 35% en bordes fantasma, 50–65% en metadatos y cuerpo secundario, 70–85% en cuerpo de lectura. La pirita traza vetas en strokes de 12–50% de opacidad según la capa (2–3 curvas concéntricas).

### Named Rules
**La Ley de la Pirita.** El dorado pirita se reserva por ley para tres usos: la acción primaria, las vetas/curvas de nivel y los filetes de estado (hover, foco). Nunca en superficies extensas, nunca como color de lectura sobre claro (ahí vale solo Pirita Honda), nunca como decoración gratuita.

### Neutral
- **Calcita Cálida** (#F4F1E9): la superficie de lectura clara — sección de categorías, cuerpo editorial — y la voz base de la UI sobre oscuro.
- **Calcita Luz** (#FAF8F2): display y texto principal sobre oscuro; botones fantasma.
- **Tinta Mineral** (#16233F): texto sobre claro; títulos de sección en las superficies claras.
- **Blanco Mineral** (#FFFFFF): base del documento y fondo de la sección editorial del mineral.

## Typography

**Display Font:** Instrument Serif (400, normal + itálica; fallback Georgia serif), vía next/font en la variable `--font-display`.
**Body Font:** Archivo (variable; fallback system-ui sans), vía next/font en la variable `--font-sans`.
**Label Font:** Archivo — la misma voz, vestida de versalitas espaciadas con numerales tabulares.

**Character:** Una serif de grabado para la escala monumental y una grotesk sudamericana para el trabajo de campo: el contraste no es clásico-moderno sino inscripción-sello — los titulares se leen como cartografía, las etiquetas como folio de expedición.

### Hierarchy
- **Display** (400, clamp(3rem, 7.5vw, 6rem), 1.04): el titular del héroe y titulares de banda; remate en itálica dorada (ver La Firma Itálica).
- **Headline** (400, clamp(2.25rem, 4vw, 3rem), 1.06–1.08): títulos de sección, en claro y en oscuro.
- **Title** (400, 1.875rem, 1.1): nombres de artefacto en tarjetas de categoría, tarjeta índice y resumen del carrito.
- **Body** (400, 1rem–1.25rem, 1.625 relaxed; medida 52–65ch): párrafos editoriales y subcopy; la jerarquía secundaria baja a 13–15px atenuada con opacidad sobre oscuro.
- **Label** (600–700, 0.625–0.8125rem, tracking 0.12–0.32em, uppercase): voz de campo — nav, notas de campo, sellos, coordenadas (11px / 0.28em en la esquina del héroe); siempre Archivo, con `font-variant-numeric: tabular-nums` en todo dato numérico (teléfonos, contadores, «33.44° S — 70.65° O»).

### Named Rules
**La Firma Itálica.** El remate itálico dorado es firma del sistema: una frase por titular clave se remata en cursiva (Pirita Clara) — «hecho joya», «en particular». Nunca un bloque entero en itálica, nunca el remate en otro color.
**La Voz de Campo.** Ninguna etiqueta de UI lleva serif: toda voz de campo es Archivo en versalitas espaciadas. La serif solo inscribe, la grotesk solo etiqueta.

## Layout

Contenedor único de 1280px (max-w-7xl) con gutters escalonados de 16/24/32px (px-4 → sm:px-6 → lg:px-8). El ritmo vertical de sección es 64px en móvil y 96px desde lg (py-16 / lg:py-24). El héroe ocupa un mínimo de 620px y busca calc(100svh − 5rem) en desktop, con el contenido anclado al borde inferior y la franja de notas de campo cerrando el primer viewport. Scroll suave global; las secciones ancladas reservan 96px de margen superior de scroll (scroll-mt-24).

Retículas observadas: editorial a 12 columnas para foto + texto (5/7 en la sección del mineral); grid de categorías 1 → 2 → 3 columnas con gaps de 24/32px; franja de garantías 2 → 4 columnas dividida por hairlines; banda de contacto a 2 columnas con la ficha justificada a la derecha. Breakpoints de Tailwind por defecto: sm 640 / md 768 / lg 1024 / xl 1280. El chrome global va tematizado con la paleta: theme-color del documento en ultramar profundo, caret y scrollbar en lapis/calcita, selección en pirita.

## Elevation & Depth

Sistema híbrido: sombras suaves con offset y blur para elevar, scrims superpuestos para profundizar. Las sombras nunca son halos de cero-offset ni bordes duros: siempre llevan difusión comprimida (offset negativo) y color de tinta ultramar — la elevación se siente como una piedra despegada del suelo, no como una pegatina flotante. La profundidad sobre fotografía es palabra de los scrims: capas de velo ultramar que aseguran la legibilidad, nunca bordes ni marcos alrededor de la foto.

### Shadow Vocabulary
- **card** (`box-shadow: 0 1px 2px rgba(9,18,41,.05), 0 16px 36px -18px rgba(9,18,41,.22)`): reposo de tarjetas y paneles sobre claro.
- **lift** (`box-shadow: 0 24px 48px -20px rgba(9,18,41,.4)`): estados elevados — hover del botón primario, dropdowns y overlays de nav.
- **gold** (`box-shadow: 0 12px 28px -12px rgba(201,162,59,.45)`): resplandor de reposo exclusivo del botón de acción primaria; al hover cede el paso a lift.

### Scrims (valores observados)
- Héroe móvil: velo vertical `linear-gradient(180deg, rgba(9,18,41,.58) 0%, rgba(9,18,41,.2) 40%, rgba(9,18,41,.45) 68%, rgba(9,18,41,.92) 100%)`.
- Héroe desktop: dirección 80° `linear-gradient(80deg, rgba(9,18,41,.94) 0%, rgba(11,23,52,.86) 32%, rgba(13,27,60,.5) 60%, rgba(13,27,60,.22) 100%)`, más un velo vertical de refuerzo hacia la franja inferior.
- Velo de tarjeta de categoría: `linear-gradient(180deg, rgba(9,18,41,0) 46%, rgba(9,18,41,.55) 74%, rgba(9,18,41,.88) 100%)`, intensificado al hover (opacity → .9).
- Banda de catálogo: `linear-gradient(78deg, rgba(9,18,41,.92) 8%, rgba(11,23,52,.78) 42%, rgba(13,27,60,.42) 78%, rgba(13,27,60,.3) 100%)`.
- Vidrio con función (legibilidad, nunca decorativo): Navbar translúcida con blur (fondo 85–95% + backdrop-blur), franja de notas de campo y ficha de tienda al 70% con blur ligero.

### Named Rules
**La Sombra con Peso.** Toda sombra lleva offset y difusión (nunca halo de cero-offset, nunca sombra dura de offset fijo); la profundidad sobre fotografía la declaran los scrims, no las sombras.

## Shapes

Lengua de canto recto: esquinas cuadradas en toda la arquitectura (0px) — botones, tarjetas, dropdowns, paneles. El radio máximo del sistema es 2px y está reservado a microelementos táctiles (iconos de nav, enlaces del menú móvil); el foco visible redondea 1px solo para no cortar el outline. La única forma curva sancionada es el sello del contador del carrito (círculo dorado de 16–20px), leído como moneda, no como esquina.

Bordes: hairlines con alpha — pirita al 15–50% en fronteras de mundos oscuros (nav, ficha, marco desplazado), calcita al 10–35% en fronteras internas y botones fantasma, tinta al 10% en divisores sobre claro. Firma geométrica: el marco desplazado — un contorno pirita con offset (−12px, −12px) detrás de la foto editorial — y el filete inferior de 3px que crece desde la izquierda al hover de las tarjetas.

### Named Rules
**El Canto Recto.** Esquinas cuadradas por defecto; 2px es el techo del sistema y el círculo solo existe como sello del carrito.

## Components

### Buttons
- **Shape:** rectángulo de canto recto (0px), sin redondeos.
- **Primary:** fondo Pirita Oro, texto Ultramar Noche, padding 16px 32px, Archivo 700 uppercase tracking 0.12em a 14px; icono de flecha (16px, stroke 2.4) que avanza 6px al hover. En reposo porta la sombra gold; al hover sube 2px, pasa a Pirita Clara y gana la sombra lift. Acciones: «Explorar el catálogo», «Escribir por WhatsApp», «Explorar el catálogo» en banda.
- **Hover / Focus:** transición de 300ms; el foco visible global (outline Pirita Bronce de 2px con offset 2px) gobierna todos los estados del sistema.
- **Ghost (sobre oscuro):** fondo transparente, texto Calcita Luz, borde hairline calcita al 35%, mismo padding y voz tipográfica que el primario; al hover el borde pasa a Pirita Oro y el texto a Pirita Clara («Ver categorías», «Formulario de contacto»). Versión compacta («Ver carrito», py 10px, semibold) dentro del panel de carrito.
- **Action link sobre claro:** texto Pirita Honda en versalitas (13px, tracking 0.16em) con flecha; al hover el texto pasa a tinta ultramar — el dorado no lee sobre claro.

### Cards / Containers
- **Corner Style:** 0px en todas.
- **Tarjeta de categoría:** proporción 4:5, foto a sangre sobre base Ultramar Profundo; velo inferior de scrim; etiqueta de artefacto al pie — nombre en Instrument Serif 30px + chip-flecha de 36px (borde calcita 30% que pasa a pirita al hover); filete pirita de 3px que crece desde la izquierda al hover (500ms ease-out); la foto escala a 1.06 en 700ms.
- **Tarjeta índice de catálogo:** panel Ultramar Noche (padding 20–24px) con curvas de nivel doradas en la esquina superior derecha, título serif, meta de 13px (máx 30ch) y CTA en versalitas Pirita Clara que sube a Pirita Oro al hover.
- **Ficha de tienda:** panel translúcido (Ultramar Profundo al 70% + blur) con borde pirita al 25%, padding 28–32px, label de versalitas Pirita Oro (10px, tracking 0.3em), datos con iconos de 18px pirita y división interna calcita al 10%.
- **Franja de notas de campo:** banda pegada al borde inferior del héroe con borde superior pirita al 20%, fondo translúcido con blur, grid 2 → 4 columnas dividida por hairlines pirita al 10%; cada nota: icono de 20px pirita + label versalitas Pirita Clara (11px, tracking 0.22em) + detalle de 13px calcita al 70%.
- **Shadow Strategy:** reposo card, interacción lift, acción gold (ver Elevation & Depth).
- **Border:** hairlines con alpha (ver Shapes).
- **Internal Padding:** 20px en tarjetas de categoría; 20–24px en índice; 28–32px en ficha; 16–24px en notas de campo.

### Navigation
Barra sticky de 64px (80px desde sm) en Ultramar Noche translúcido con blur, borde inferior pirita al 20%. Enlaces: voz de campo de 13px uppercase tracking 0.18em en calcita al 80%; al hover/foco el texto sube a Pirita Clara y un subrayado de 1px pirita crece desde la izquierda (300ms ease-out). Dropdown de productos: panel Ultramar Profundo de 240px con sombra lift y borde pirita al 20%, ítems de 14px con hover de fondo pirita al 10%; entra con desplazamiento de 8px + fade (300ms). Móvil: panel deslizante con max-height animada, enlaces uppercase y categorías en grid de 2 columnas bajo un label pirita. Carrito: icono con badge circular dorado de numerales tabulares; panel de resumen al hover con título serif («N pieza(s)») y botón dorado compacto.

### Curvas de Nivel (signature)
El sistema gráfico firma: conjuntos de 2–5 paths de Bézier concéntricos en trazo pirita (1–1.4px, opacidades 0.12–0.5) que se dibujan al entrar — `pathLength="1"`, dasharray 1, animación draw de 2.6s cubic-bezier(.4,0,.2,1) con 300ms de demora. Aparecen en el héroe (lienzo de 46rem desbordando el margen derecho), la tarjeta índice, la banda de catálogo y la banda de contacto. Bajo `prefers-reduced-motion` el trazo se muestra completo sin animar y toda animación/transición del sistema se apaga. Además, la fotografía del héroe deriva lentamente (drift 26s ease-in-out infinite alternate, escala 1.02 → 1.08).

## Do's and Don'ts

### Do:
- **Do** aplicar La Ley de la Pirita: dorado solo en acción primaria, vetas/curvas de nivel y filetes de estado; sobre claro, solo el paso Pirita Honda con AA.
- **Do** rotular artefactos con el par firma: nombre en Instrument Serif + versalitas espaciadas con numerales tabulares.
- **Do** poner scrims antes que texto sobre fotografía (los valores exactos de héroe, tarjeta y banda de catálogo están en Elevation & Depth).
- **Do** mantener esquinas rectas: radio máximo 2px y círculo solo como sello del carrito.
- **Do** tematizar el chrome global con la paleta: selección Pirita Oro con texto Ultramar Noche, foco visible con outline Pirita Bronce 2px offset 2px, caret y scrollbar en lapis/calcita.
- **Do** animar las curvas de nivel con `pathLength="1"` y respetar `prefers-reduced-motion`.
- **Do** mantener cada dato visible como verdad del negocio: garantías reales (hecho a mano, envío gratis sobre $100.000, precios por mayor, MercadoPago, tienda física en Monjitas 873).

### Don't:
- **Don't** cocer texto en imágenes: todo titular es texto real, seleccionable y accesible.
- **Don't** poner kickers/eyebrows sobre los títulos: la voz de campo va al pie, al costado o en la franja, nunca encima del display.
- **Don't** usar gradient text, vidrio decorativo sin función ni halos de sombra de cero-offset.
- **Don't** emplear el dorado como color de lectura sobre claro o en superficies extensas.
- **Don't** redondear esquinas más allá de 2px (excepción única: badge del carrito).
- **Don't** tratar las páginas interiores como si ya llevaran este mundo: aún portan el look previo (daisyUI) — es estado transitorio; migra antes de mezclar ambos lenguajes en una misma superficie.
