# Diseño UI/UX — Portafolio de Nicolás Esteban Rodríguez Calderón

> Estado: BORRADOR — pendiente de revisión del usuario
> Una sola página, español, HTML/CSS/JS sin dependencias ni recursos de terceros. Tokens en `docs/tokens.css`.

## 1. Principios y tono
- Sobrio, técnico, legible: superficies planas oscuras, mucho aire, un único acento **ámbar señal** (evita el cliché verde-sobre-negro). El toque "ciberseguridad" viene de detalles mono (`> `, `// sección`, etiquetas en caja) y no de efectos.
- Mobile-first, WCAG 2.1 AA: texto 4.5:1, UI 3:1, objetivos táctiles >= 44 px, foco visible, nada solo por color.
- Pocas variantes: 1 botón primario, 1 secundario, 1 chip, 2 tarjetas.

## 2. Sistema de diseño
**Paleta (contraste calculado sobre fondo del tema)**

| Token | Oscuro | Claro | Uso |
|---|---|---|---|
| bg | `#0E1116` | `#FBFAF7` | página |
| surface | `#171C25` | `#FFFFFF` | tarjetas |
| text | `#E8ECF2` (15.6) | `#14181F` (17) | cuerpo |
| text-muted | `#A3ADBD` (8.2) | `#4A5361` (7.6) | secundario |
| accent | `#FFB224` (10.7) | `#A24A00` (6.2) | enlaces, CTA, acentos |
| on-accent | `#0E1116` | `#FFFFFF` | texto en botón primario |
| focus | `#7CC4FF` (9) | `#0B5CAD` (6.6) | anillo de foco |
| border-strong | `#5B6678` (3.2) | `#7A7F89` (3.9) | bordes de controles |

El anillo de foco usa un color distinto al acento para distinguirse del hover. Verificar con un comprobador antes de publicar si se cambia algún valor.

**Tipografía (autoalojada, woff2, licencia OFL)**
- **Inter** variable (sans): pesos 400, 600, 700. Títulos y cuerpo.
- **JetBrains Mono** (mono): pesos 400, 500. Etiquetas de sección, chips, metadatos, nombre de certificación.
- Archivos en `fonts/`: `Inter-Variable.woff2`, `JetBrainsMono-Regular.woff2`, `JetBrainsMono-Medium.woff2`. `font-display: swap`; precargar solo Inter. Subconjunto latín + latín-ext (tildes, ñ).
- Escala fluida `--fs-xs … --fs-3xl` con `clamp()`; h1 = 3xl/700/tracking -0.02em; h2 = 2xl; cuerpo = base/1.65.

**Espaciado** base 4 px (`--space-1…9`), padding vertical de sección `--section-y` fluido. Contenedor 1152 px, gutter fluido. **Radios** 6/10/16/pill. **Sombras** sm/md/lg + glow del acento (solo hover de tarjeta). **Transiciones** 120/200/500 ms, `ease-out`.

**Breakpoints (mobile-first, `min-width`)**: base < 480 · sm 480 · md 768 (nav horizontal, 2 columnas) · lg 1024 (3 columnas en proyectos) · xl 1280 (solo ensancha márgenes).

**Tema**: oscuro por defecto; si no hay elección guardada se respeta `prefers-color-scheme`. Botón en cabecera alterna `data-theme` en `<html>`, guarda en `localStorage`, `aria-pressed` + `aria-label` ("Cambiar a tema claro"). Script inline mínimo en `<head>` para evitar parpadeo. Iconos sol/luna SVG inline con `currentColor`.

**Iconos**: SVG inline estilo trazo 1.75 px (propios o tipo Lucide, ISC), `aria-hidden="true"` si hay texto; si solo icono, `aria-label`.

## 3. Componentes y estados
Todos: foco `outline: 3px solid var(--color-focus); outline-offset: 3px` (solo `:focus-visible`).

- **Botón** (alto >= 44 px, radio md, fuente 600). Primario: fondo accent, texto on-accent; hover accent-hover + `translateY(-1px)`; active accent-active, sin desplazamiento; disabled opacidad .5 + `aria-disabled`. Secundario: transparente, borde border-strong, texto text; hover fondo surface-2 y borde accent. Icono opcional a la izquierda.
- **Chip de stack** (mono 12–13 px, pill, fondo surface-2, texto text, borde border). No interactivo: sin hover. Los chips son `<li>` dentro de `<ul aria-label="Tecnologías">`.
- **Enlace de nav** (alto 44 px): texto muted; hover text + subrayado 2 px accent que crece desde la izquierda; activo (scrollspy con IntersectionObserver) text + subrayado fijo + `aria-current="location"`.
- **Tarjeta de proyecto**: surface, borde border, radio lg, imagen 16:9 arriba (`object-fit: cover`, `loading="lazy"`, width/height explícitos), título h3, descripción limitada a 2 líneas (`-webkit-line-clamp: 2`; texto completo en `title`/no recortado para lectores), chips, dos botones. Hover: sombra-glow + imagen `scale(1.03)`; foco-dentro: mismo glow (`:focus-within`). Botón "Ver demo" primario, "Código" secundario; se abren con `rel="noopener noreferrer"`. Si no hay demo, ocultar el botón (no deshabilitado).
- **Placeholder de captura** (proyectos sin imagen): SVG/CSS con degradado de surface a surface-2, rejilla sutil de líneas border al 40 %, ventana "navegador" con tres puntos y barras, y el nombre del proyecto en mono centrado. `role="img"` con `aria-label="Vista previa pendiente de [proyecto]"`.
- **Tarjeta de certificación**: compacta (surface, radio md, padding 16), icono-insignia SVG a la izquierda, nombre (mono 500), emisor "Cisco Networking Academy" muted, año/estado si se conoce. Variante **destacada** (CCNA SRWE, Ethical Hacker): borde 1 px accent, etiqueta "Destacada" (texto, no solo color), ocupa 2 columnas en lg. Sin hover de enlace salvo que tenga URL de credencial.
- **Grupo de habilidades**: tarjeta con título mono (`// Frontend`) y lista de chips. Sin barras de porcentaje (no informan).
- **Botón de tema / hamburguesa**: 44x44, borde border-strong, radio md; hover surface-2.

## 4. Secciones (wireframes)
Orden: Cabecera, Hero, Proyectos, Habilidades, Certificaciones, Formación, Contacto, Pie. Fondos alternan bg / bg-alt. Cada sección `<section id aria-labelledby>`; encabezado: etiqueta mono acento (`01 // proyectos`) + h2. Enlace "Saltar al contenido" al inicio.

**Cabecera fija** (alto 64 px, fondo bg con `backdrop-filter: blur` opcional y borde inferior; opaca de fallback)
```
Móvil:  [NR]                         [tema] [☰]
Desktop:[NR]  Proyectos Habilidades Certificaciones Formación Contacto  [tema]
```
Menú móvil: botón con `aria-expanded`/`aria-controls`; panel a pantalla completa bajo la cabecera, enlaces de 48 px; cierra con Esc, al elegir enlace y al hacer clic fuera; foco al primer enlace al abrir y vuelve al botón al cerrar; sin trampa de foco si el contenido queda `inert`. Funciona sin JS: en md+ siempre visible; en móvil sin JS la lista se muestra en línea. `scroll-margin-top: var(--header-h)` en secciones.

**Hero**
```
Móvil (foto arriba):        Desktop (2 col, texto 7/12, foto 5/12):
   [ foto 361x399 ]          > Hola, soy
 > Hola, soy                 NICOLÁS RODRÍGUEZ        [ foto ]
 Nicolás Rodríguez           Estudiante de Ingeniería de Software
 Estudiante de Ing. ...      · Desarrollo web y ciberseguridad
 Frase de valor              Frase de valor (máx. 2 líneas)
 [Ver proyectos][Contacto]   [Ver proyectos] [Contacto]
 (GH) (LinkedIn)             (GitHub) (LinkedIn)   Zipaquirá, Colombia
```
Foto WebP transparente 361x399 (`width/height`, `alt` descriptivo, `fetchpriority="high"`), sobre un halo circular `accent-soft` y un marco de líneas mono; sin recorte. h1 = nombre; rol en `<p>` mono. Frase sugerida: "Construyo aplicaciones web seguras desde el diseño y busco una práctica donde aprender y aportar." (a validar). CTA primario "Ver proyectos" (`#proyectos`), secundario "Contacto" (`#contacto`). Iconos sociales con `aria-label`. Entrada: fade-up escalonado 60 ms.

**Proyectos destacados**
```
Móvil: 1 col · md: 2 col · lg: 3 col (o 2 si solo hay 2-3 proyectos, centrado)
┌────────────────┐
│ [captura 16:9] │
│ Pizarra        │
│ Descripción en │
│ dos líneas…    │
│ [JS][Node][WS] │
│ [Ver demo][Código]│
└────────────────┘
```
Pizarra usa `img/pizarra.jpg` (800x450). Los demás, placeholder CSS/SVG. Contenido de proyectos por confirmar con el usuario.

**Habilidades**: 5 tarjetas (Lenguajes, Frontend, Backend y datos, Herramientas/DevOps, Seguridad y redes) con chips. Grid: 1 col móvil, 2 col md, 3 col lg (la quinta ocupa fila propia o 2 col). Orden dentro del grupo por dominio, no por nivel.
```
┌ // Lenguajes ┐ ┌ // Frontend  ┐ ┌ // Backend y datos ┐
│ [chip][chip] │ │ [chip][chip] │ │ [chip][chip]       │
```

**Certificaciones Cisco**
```
lg:  ┌─────CCNA SRWE (dest.)─────┐ ┌──Ethical Hacker (dest.)──┐
     ├────────┬────────┬─────────┤  (otras en tarjetas simples, 3 col)
Móvil: lista vertical, destacadas primero
```
Debe indicar los nombres exactos y fechas (por confirmar). Si existe verificación pública, enlace "Ver credencial".

**Formación**: línea de tiempo vertical sencilla (una línea border con nodo accent). Entrada: "Ingeniería de Software — Universidad Manuela Beltrán, Zipaquirá, Cundinamarca" + "Octavo semestre · en curso" (texto, no solo color). Espacio para más entradas (curso, bachillerato).

**Contacto** (sin teléfono ni formulario)
```
        // contacto
   ¿Buscas un practicante? Escríbeme.
   [ ✉ correo@dominio ]   [GitHub] [LinkedIn]
   Respondo en 1-2 días. Zipaquirá, Colombia · remoto/híbrido (por confirmar)
```
Correo como `mailto:` visible en texto (no oculto tras icono) + botón "Copiar correo" (feedback "Copiado" en `aria-live="polite"`, 2 s). Es el único componente de éxito/estado.

**Pie**: una línea: "© 2026 Nicolás Esteban Rodríguez Calderón" · enlace "Volver arriba" · nota "Hecho a mano con HTML, CSS y JS, sin dependencias". Texto muted (>= 4.5:1).

## 5. Microinteracciones y movimiento
- Aparición al scroll: `IntersectionObserver` (threshold .15, `rootMargin: 0 0 -10%`), clase `.is-visible`: opacidad 0→1 y `translateY(var(--reveal-distance))`→0, 500 ms, escalonado 60 ms por hijo; se observa una sola vez. Los elementos solo se ocultan cuando JS añadió la clase `js` a `<html>` (sin JS todo visible).
- Hover: botones (-1 px), tarjetas (glow + zoom imagen), subrayado de nav. Cambio de tema: transición de color 200 ms.
- `prefers-reduced-motion: reduce`: tokens de duración a 0, sin desplazamiento, sin scroll suave, contenido siempre visible (JS comprueba `matchMedia` y no instancia el observer).

## 6. Estados de vista
- **Carga**: página estática; imágenes con `aspect-ratio` reservado y fondo surface (sin salto de layout).
- **Imagen fallida**: `onerror` sustituye por el placeholder.
- **Vacío**: si una sección no tiene datos (p. ej. sin demo) se omite el botón, no se muestra una tarjeta vacía.
- **Error de copia al portapapeles**: mensaje "Copia manual: correo@…" y el texto seleccionable.
- **Contenido largo**: títulos con `overflow-wrap: anywhere`; chips en `flex-wrap`; descripciones recortadas a 2 líneas.
- **Impresión** (sugerencia): ocultar cabecera, tema claro, mostrar URLs.

## 7. Accesibilidad y rendimiento
- Landmarks `header/nav/main/footer`, un solo h1, jerarquía h2→h3, `lang="es"`.
- Enlaces con nombre descriptivo ("Código de Pizarra", no "Código"): usar `aria-label` o texto visualmente oculto.
- Meta `color-scheme`, `theme-color` por tema. CSP estricta sugerida: `default-src 'self'` (coherente con el perfil de ciberseguridad), sin scripts inline salvo el del tema con hash/nonce.
- Fotos en WebP, resto SVG; sin librerías. Presupuesto objetivo < 300 KB sin fuentes.

## 8. Por confirmar
Correo y URLs (GitHub, LinkedIn, demos, repos); descripciones y stack de proyectos distintos de Pizarra; nombres/fechas exactas de certificaciones; frase de valor; modalidad (remoto/híbrido).
