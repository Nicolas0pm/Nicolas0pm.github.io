# Portafolio · Nicolás Rodríguez

Sitio personal: **https://nicolas0pm.github.io/**

Página única, estática y sin rastreadores. El contenido vive en [`src/data/contenido.ts`](src/data/contenido.ts) y se convierte en HTML durante el build, así que la página se ve completa incluso sin JavaScript.

## Stack

- **Vite + TypeScript**, sin framework. Un plugin local ([`build/prerender.ts`](build/prerender.ts)) genera el HTML a partir de los datos: escapa todo el texto y solo acepta URLs `https:` o `mailto:`.
- **CSS** con variables (tema oscuro/claro) y fuentes autoalojadas (Inter y JetBrains Mono, licencia OFL).
- **JavaScript** mínimo (~1 KB gzip): tema, menú móvil, sección activa, animaciones y copiar correo.

## Seguridad

- CSP estricta por `<meta>`: `default-src 'none'`, solo recursos propios, sin scripts ni estilos inline.
- Enlaces externos con `rel="noopener noreferrer"`. Ningún recurso de terceros.
- Acciones de GitHub fijadas por SHA, permisos mínimos y Dependabot semanal.

## Desarrollo

```bash
npm ci
npm run dev        # servidor de desarrollo
npm run check      # tipos + build + validación HTML + pruebas
```

Las pruebas (Playwright + axe-core) cubren: carga sin errores, anclas, imágenes, JSON-LD, accesibilidad WCAG AA en ambos temas, menú móvil, tema persistente, CSP, enlaces seguros, ausencia de teléfono y de recursos de terceros.

## Despliegue

GitHub Actions construye y prueba en cada push; si todo pasa, publica `dist/` en GitHub Pages ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).
