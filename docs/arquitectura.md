> Estado: BORRADOR — pendiente de revisión del usuario

# Arquitectura — Portafolio personal (https://nicolas0pm.github.io/)

**Supuestos** (no hay `docs/REQUISITOS.md`; conviene pasar por el `documentador`): una sola página en español, sin backend, sin formulario, sin analítica ni recursos de terceros; contacto por `mailto:`, LinkedIn y GitHub; el teléfono no se publica. Email y URL de LinkedIn aún no definidos (marcados `PENDIENTE` en los datos).

## 1. Stack y por qué
| Pieza | Elección | Por qué / alternativa descartada |
|---|---|---|
| Build | **Vite** (único build) + **TypeScript** | Tipos para el archivo de datos; Astro/11ty harían lo mismo pero suman otra herramienta. |
| Render | **Prerender en build**: plugin local de Vite (`transformIndexHtml`) que convierte `src/data/*.ts` en HTML | HTML completo sin JS = SEO y LCP óptimos; render en cliente (vanilla o React) penaliza ambos. |
| JS en cliente | Un módulo opcional `<5 KB` (tema claro/oscuro y año) | Todo lo demás (menú, anclas, scroll) con HTML/CSS. Sin framework. |
| Estilos | CSS plano con variables y `@layer`; sin Tailwind | Cero dependencias en runtime. |
| Fuente | `@fontsource-variable/inter` (OFL), solo subset `latin`, woff2 autoalojado | Sin Google Fonts (privacidad + CSP). Alternativa: pila del sistema (0 KB) si se quiere aún más rápido. |
| Hosting | GitHub Pages (sitio de usuario) + Actions | Gratis, HTTPS, sin servidor. |

Dependencias de desarrollo únicamente: `vite`, `typescript`, `@fontsource-variable/inter`, `@playwright/test`, `@axe-core/playwright`, `html-validate`, `linkinator`, `@lhci/cli`. Ninguna se envía al navegador salvo la fuente.

## 2. Estructura de carpetas
```
Nicolas0pm.github.io/
├─ index.html                 # plantilla con marcadores <!--@seccion-->
├─ vite.config.ts             # plugin prerender + build.modulePreload.polyfill=false
├─ build/prerender.ts         # funciones puras datos → HTML (escapan texto)
├─ src/
│  ├─ data/perfil.ts estudios.ts habilidades.ts certificaciones.ts proyectos.ts
│  ├─ data/tipos.ts           # interfaces (sección 3)
│  ├─ styles/main.css
│  └─ main.ts                 # tema + año (opcional)
├─ public/                    # se copia tal cual: favicon.svg, robots.txt, sitemap.xml, og.png, img/
├─ tests/ portafolio.spec.ts  # smoke, a11y, seguridad
├─ .github/workflows/deploy.yml, dependabot.yml
└─ docs/
```
Imágenes (en `public/img/`): `foto.webp` se muestra a ≤ 280 px de ancho; con 361 px de original no hay versión 2x nítida, así que se usa tal cual (añadir `srcset` si llega una foto más grande). `img/pizarra.jpg` → convertir a WebP 800 px y 400 px (squoosh/cwebp, una vez, sin dependencia).

## 3. Modelo de datos (`src/data/tipos.ts`)
```ts
type Url = `https://${string}`;
interface Enlace { etiqueta: string; url: Url | `mailto:${string}`; }
interface Perfil { nombre: string; titular: string; resumen: string; ubicacion: string; // "Zipaquirá, Colombia"
  disponibilidad: string; foto: { src: string; alt: string; ancho: 361; alto: 399 };
  email: string; enlaces: Enlace[]; }          // SIN campo teléfono, a propósito
interface Estudio { institucion: string; titulo: string; inicio: string; fin: string | null; // "2023-02", null = actual
  detalle?: string; }
type CategoriaHabilidad = 'Lenguajes' | 'Frontend' | 'Backend' | 'Datos' | 'Herramientas';
interface Habilidad { nombre: string; categoria: CategoriaHabilidad; }
interface Certificacion { nombre: string; emisor: 'Cisco Networking Academy'; fecha: string; // "AAAA-MM"
  credencialUrl?: Url; }                        // Credly, si existe
interface Proyecto { id: string; titulo: string; resumen: string; tecnologias: string[];
  destacado: boolean; demoUrl?: Url; repoUrl?: Url; imagen?: { src: string; alt: string; ancho: number; alto: number };
  aviso?: string; }                             // p. ej. "Servidor gratuito: puede tardar ~1 min en despertar"
```
Datos iniciales: estudios = Colegio Francisco José de Caldas (Bachiller, 2022) y UMB Ingeniería de Software (2023-02 → actual, 8.º semestre); habilidades = HTML, CSS, JavaScript, TypeScript, Java, Python, SQL/PostgreSQL, Docker, Git/GitHub, Linux, React, FastAPI, Node.js; 8 certificaciones Cisco; proyectos destacados = ERP (demo https://erp-snowy-six.vercel.app), Pizarra colaborativa (https://pizarra-tikf.onrender.com), Showroom 3D de zapatillas; menores con `destacado: false`.

## 4. Secciones (una página, anclas)
`<header>` con nav (enlace "Saltar al contenido") → `#inicio` (foto, nombre, titular, "Busco práctica", CTA a contacto y CV) → `#sobre-mi` → `#proyectos` (tarjetas destacadas con imagen, tecnologías, Demo/Código; menores en lista compacta) → `#habilidades` (agrupadas por categoría) → `#formacion` (línea de tiempo) → `#certificaciones` → `#contacto` (mailto, LinkedIn, GitHub) → `<footer>`. Un solo `<h1>`, `h2` por sección, `lang="es-CO"`, contraste AA en ambos temas, `prefers-reduced-motion` respetado, foco visible.

**SEO:** `<title>`, `meta description`, `canonical`, Open Graph + Twitter card (`og.png` 1200×630 en `public/`), `robots.txt`, `sitemap.xml`, JSON-LD `Person` (name, jobTitle, url, sameAs[GitHub, LinkedIn], alumniOf[UMB], knowsAbout[habilidades]). El JSON-LD va en `<script type="application/ld+json">`: no es ejecutable, CSP no lo bloquea.

## 5. Presupuesto de rendimiento (verificado con Lighthouse CI, móvil)
| Métrica | Límite |
|---|---|
| Lighthouse Performance / A11y / Best Practices / SEO | ≥ 0.95 / 1.0 / 1.0 / 1.0 |
| LCP / CLS / TBT | < 1.5 s / < 0.02 / < 50 ms |
| HTML / CSS / JS (gzip) | ≤ 15 KB / ≤ 10 KB / ≤ 5 KB |
| Fuentes | 1 woff2 variable latin ≤ 50 KB, `font-display: swap`, `preload` |
| Imágenes | ≤ 60 KB c/u; todas con `width`/`height`; `loading="lazy"` excepto la foto (`fetchpriority="high"`) |
| Peticiones totales en carga inicial | ≤ 10 |

## 6. Plan de seguridad
Pages no permite cabeceras propias, así que:
- **CSP por `<meta http-equiv>`** (primer hijo de `<head>`), inyectada solo en build de producción por el plugin (el dev server de Vite usa estilos inline):
```
default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self';
connect-src 'none'; manifest-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none';
upgrade-insecure-requests
```
- Reglas que la hacen viable: cero `<script>` inline ejecutables, cero atributos `style=""` y `on*=`, `build.assetsInlineLimit: 0` (nada en `data:`), `build.modulePreload.polyfill: false`, ningún recurso de terceros (ni fuentes, ni analítica, ni iconos CDN; iconos como SVG en `public/` o inline `<svg>` estático, que sí está permitido).
- No aplicables por meta: `frame-ancestors`, `X-Frame-Options`, HSTS, `X-Content-Type-Options`. Riesgo aceptado: el sitio no tiene acciones que un clickjacking pueda explotar; Pages ya sirve HTTPS con HSTS en `github.io`.
- `<meta name="referrer" content="strict-origin-when-cross-origin">`.
- Todo enlace externo: `target="_blank" rel="noopener noreferrer"` (lo genera el prerender, no se escribe a mano) y texto que indique que abre pestaña nueva (sr-only).
- El prerender escapa todo texto de los datos (`&<>"'`) y valida URLs (`https:` o `mailto:`; rechaza `javascript:`). El build falla si un dato no pasa.
- Sin teléfono: el tipo no lo admite y un test busca `tel:` y patrones `+57`/`3\d{9}` en `dist/`.
- Supply chain: `package-lock.json` + `npm ci`, acciones fijadas por SHA, `permissions` mínimas, Dependabot semanal (npm + actions).
- **Repos privados**: ERP y Pizarra están en repos privados → `repoUrl` daría 404. Antes de enlazarlos, hacerlos públicos tras revisar el historial con `gitleaks` (gratis); si no, omitir `repoUrl`.
- Email en `mailto:` queda expuesto a scrapers: riesgo aceptado (usar un correo dedicado si preocupa).

## 7. Estrategia de tests (todo gratuito, corre en CI sobre `dist/` servido con `vite preview`)
1. `tsc --noEmit` — los datos cumplen los tipos.
2. `html-validate dist/**/*.html` — HTML válido y reglas a11y estáticas.
3. Playwright (Chromium) smoke: carga 200, un `h1`, todas las anclas del nav llevan a un `id` existente, sin errores de consola (incluye violaciones CSP), imágenes con `alt` y dimensiones, JSON-LD parsea y es `Person`.
4. `@axe-core/playwright`: 0 violaciones con etiquetas `wcag2a, wcag2aa, wcag21aa`, en tema claro y oscuro, y viewport móvil.
5. Seguridad (en `portafolio.spec.ts`): existe la meta CSP, todos los `target=_blank` tienen `noopener`, no hay `tel:` ni teléfono, no hay URLs a dominios externos en `src`/`href` de recursos.
6. `linkinator dist --recurse`: enlaces internos estrictos (bloquea); externos en job aparte sin bloquear el deploy (Render dormido o LinkedIn con 999 dan falsos negativos), más ejecución semanal programada.
7. Lighthouse CI (`@lhci/cli autorun`, 3 corridas) con las aserciones de la sección 5.

## 8. CI/CD (`.github/workflows/deploy.yml`)
- Disparadores: `push` a `main`, `pull_request`, `workflow_dispatch`, `schedule` semanal (solo enlaces externos).
- `permissions: contents: read` global; el job `deploy` añade `pages: write, id-token: write`. `concurrency: group: pages-${{ github.ref }}, cancel-in-progress: false`.
- Job **build-test** (ubuntu-latest, Node 22 LTS con caché npm): `npm ci` → `npm run typecheck` → `npm run build` → `npx playwright install --with-deps chromium` → `npm run lint:html` → `npm test` (Playwright + axe + seguridad) → `npm run links` → `npm run lhci` → `actions/upload-pages-artifact` con `dist/`.
- Job **deploy** (`needs: build-test`, solo en `push` a `main`, `environment: github-pages`): `actions/deploy-pages`.
- Ajuste único en el repo: Settings → Pages → Source = "GitHub Actions". Commits sin atribución a Claude.

## 9. Tareas de implementación (en orden)
1. Crear repo público `Nicolas0pm/Nicolas0pm.github.io`, Vite vanilla-ts, `tsconfig` estricto, Dependabot. *Hecho:* `npm run build` genera `dist/`.
2. `tipos.ts` y archivos de datos con el contenido real (campos `PENDIENTE` para email/LinkedIn/fechas de certificaciones). *Hecho:* `tsc` pasa.
3. `build/prerender.ts` + plugin Vite (escape, validación de URL, `rel`, CSP solo en prod). *Hecho:* `dist/index.html` contiene todo el contenido sin JS.
4. CSS: variables, tema claro/oscuro, layout responsive, foco visible, reduced-motion; fuente autoalojada con preload. *Hecho:* axe 0 violaciones manual.
5. Imágenes: optimizar `pizarra.jpg`, capturas de ERP y Showroom 3D, `og.png`, `favicon.svg`. *Hecho:* cada una ≤ 60 KB.
6. SEO: meta, OG, canonical, JSON-LD, `robots.txt`, `sitemap.xml`. *Hecho:* Rich Results Test valida `Person`.
7. `main.ts` (tema persistido en `localStorage`, año). *Hecho:* JS ≤ 5 KB, funciona sin JS.
8. Tests (sección 7) y scripts npm. *Hecho:* todo verde en local.
9. Workflow de Actions y activación de Pages. *Hecho:* sitio en https://nicolas0pm.github.io/ y Lighthouse dentro del presupuesto.
10. Decidir visibilidad de repos de proyectos (gitleaks) y añadir CV en PDF si se desea. *Hecho:* ningún enlace 404.

## 10. Decisiones pendientes para el usuario
- Email público y URL de LinkedIn; ¿se publica un CV en PDF (sin teléfono)?
- ¿Hacer públicos los repos de ERP y Pizarra (tras gitleaks) o mostrar solo la demo?
- Fuente Inter autoalojada vs. pila del sistema (0 KB).
- URLs/capturas del Showroom 3D y lista de proyectos menores; nombres y fechas exactos de las 8 certificaciones Cisco (y si hay credenciales Credly).
- ¿Tema oscuro sí/no? (es lo único que justifica JS).
