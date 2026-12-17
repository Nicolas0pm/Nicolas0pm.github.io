import { defineConfig, type Plugin } from 'vite';
import { META, cuerpo, esc, jsonLd } from './build/prerender.ts';

const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'none'",
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');

/** Inserta el contenido de src/data en index.html; la CSP solo en producción. */
function prerender(): Plugin {
  let produccion = false;
  return {
    name: 'prerender-portafolio',
    configResolved(c) {
      produccion = c.command === 'build';
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace('<!--@csp-->', produccion ? `<meta http-equiv="Content-Security-Policy" content="${CSP}">` : '')
          .replaceAll('%TITULO%', () => esc(META.titulo))
          .replaceAll('%DESCRIPCION%', () => esc(META.descripcion))
          .replaceAll('%SITIO%', () => esc(META.sitio))
          .replace('%JSONLD%', () => jsonLd())
          .replace('<!--@cuerpo-->', () => cuerpo());
      },
    },
  };
}

export default defineConfig({
  plugins: [prerender()],
  build: {
    assetsInlineLimit: 0,
    modulePreload: { polyfill: false },
    cssCodeSplit: false,
  },
});
