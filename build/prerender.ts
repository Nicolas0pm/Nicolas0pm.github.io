// Convierte los datos de src/data en HTML estático durante el build.
// Todo texto se escapa y toda URL se valida: si un dato no pasa, el build falla.
import {
  certificaciones,
  estudios,
  habilidades,
  otrosProyectos,
  perfil,
  proyectos,
} from '../src/data/contenido.ts';
import type { Enlace, Proyecto } from '../src/data/tipos.ts';

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s: string): string => s.replace(/[&<>"']/g, (c) => ESCAPES[c]);

export function urlSegura(u: string): string {
  if (u.startsWith('mailto:') && /^mailto:[^\s@<>"]+@[^\s@<>"]+$/.test(u)) return esc(u);
  if (/[\\\s\x00-\x1f]/.test(u)) throw new Error(`URL con caracteres no permitidos: ${u}`);
  if (u.startsWith('/')) {
    if (new URL(u, perfil.sitio).origin !== new URL(perfil.sitio).origin) throw new Error(`Ruta externa: ${u}`);
    return esc(u);
  }
  let p: URL;
  try {
    p = new URL(u);
  } catch {
    throw new Error(`URL inválida en los datos: ${u}`);
  }
  if (p.protocol !== 'https:') throw new Error(`Solo se permiten URLs https: ${u}`);
  return esc(u);
}

const NUEVA_PESTANA = '<span class="sr-only"> (se abre en una pestaña nueva)</span>';

function enlaceExterno(url: string, contenido: string, clase = '', ariaLabel?: string): string {
  const aria = ariaLabel ? ` aria-label="${esc(ariaLabel)} (se abre en una pestaña nueva)"` : '';
  const sr = ariaLabel ? '' : NUEVA_PESTANA;
  return `<a href="${urlSegura(url)}"${clase ? ` class="${clase}"` : ''} target="_blank" rel="noopener noreferrer"${aria}>${contenido}${sr}</a>`;
}

// Iconos SVG propios (trazo), aria-hidden: siempre van con texto o aria-label.
const svg = (d: string, extra = '') =>
  `<svg class="icono" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"${extra}>${d}</svg>`;

export const ICONOS = {
  github: svg(
    '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
  ),
  linkedin: svg(
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  ),
  correo: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
  externo: svg('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),
  codigo: svg('<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>'),
  sol: svg(
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    ' data-icono="sol"',
  ),
  luna: svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', ' data-icono="luna"'),
  menu: svg('<path d="M4 6h16M4 12h16M4 18h16"/>', ' data-icono="abrir"'),
  cerrar: svg('<path d="M18 6 6 18M6 6l12 12"/>', ' data-icono="cerrar"'),
  insignia: svg('<circle cx="12" cy="9" r="6"/><path d="m8.2 13.6-1.7 8.4 5.5-3 5.5 3-1.7-8.4"/>'),
  descargar: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>'),
  copiar: svg('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
  ubicacion: svg('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'),
};

export const SECCIONES = [
  { id: 'sobre-mi', titulo: 'Sobre mí' },
  { id: 'proyectos', titulo: 'Proyectos' },
  { id: 'habilidades', titulo: 'Habilidades' },
  { id: 'certificaciones', titulo: 'Certificaciones' },
  { id: 'formacion', titulo: 'Formación' },
  { id: 'contacto', titulo: 'Contacto' },
] as const;

const encabezado = (n: number, id: string, titulo: string) =>
  `<p class="etiqueta" aria-hidden="true">${String(n).padStart(2, '0')} // ${esc(id.replace('-', ' '))}</p>
      <h2 id="${id}-titulo">${esc(titulo)}</h2>`;

function seccion(n: number, id: string, titulo: string, cuerpo: string, alt = false): string {
  return `
  <section id="${id}" class="seccion${alt ? ' seccion--alt' : ''}" aria-labelledby="${id}-titulo">
    <div class="contenedor">
      ${encabezado(n, id, titulo)}
      ${cuerpo}
    </div>
  </section>`;
}

const redes = (enlaces: Enlace[], clase: string) =>
  enlaces
    .map((e) => enlaceExterno(e.url, `${ICONOS[e.icono]}<span>${esc(e.etiqueta)}</span>`, clase))
    .join('\n          ');

function cabecera(): string {
  const items = SECCIONES.filter((s) => s.id !== 'sobre-mi')
    .map((s) => `<li><a class="nav__enlace" href="#${s.id}">${esc(s.titulo)}</a></li>`)
    .join('\n          ');
  return `
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera">
  <div class="contenedor cabecera__fila">
    <a class="marca" href="#inicio"><span aria-hidden="true">${esc(perfil.iniciales)}</span><span class="sr-only">${esc(perfil.nombreCorto)}, ir al inicio</span></a>
    <div class="cabecera__acciones">
      <button class="boton-icono" type="button" id="boton-tema" aria-label="Cambiar a tema claro" hidden>${ICONOS.sol}${ICONOS.luna}</button>
      <button class="boton-icono boton-menu" type="button" id="boton-menu" aria-expanded="false" aria-controls="nav-lista" aria-label="Abrir menú" hidden>${ICONOS.menu}${ICONOS.cerrar}</button>
    </div>
    <nav class="nav" aria-label="Principal">
      <ul class="nav__lista" id="nav-lista">
          ${items}
      </ul>
    </nav>
  </div>
</header>`;
}

function botonCv(clase: string): string {
  const { url, tamano } = perfil.cv;
  return `<a class="${clase}" href="${urlSegura(url)}" download type="application/pdf">${ICONOS.descargar}<span>Descargar CV</span><span class="sr-only"> (PDF, ${esc(tamano)})</span></a>`;
}

function hero(): string {
  const f = perfil.foto;
  return `
  <section id="inicio" class="hero" aria-labelledby="inicio-titulo">
    <div class="contenedor hero__grid">
      <div class="hero__texto">
        <p class="hero__saludo" data-entrada><span aria-hidden="true">&gt; </span>${esc(perfil.saludo)}</p>
        <h1 id="inicio-titulo" class="hero__nombre" data-entrada>${esc(perfil.nombreCorto)}</h1>
        <p class="hero__titular" data-entrada>${esc(perfil.titular)}</p>
        <p class="hero__frase" data-entrada>${esc(perfil.fraseValor)}</p>
        <div class="hero__ctas" data-entrada>
          ${botonCv('boton boton--primario')}
          <a class="boton boton--secundario" href="#proyectos">Ver proyectos</a>
          <a class="boton boton--secundario" href="#contacto">Contacto</a>
        </div>
        <div class="hero__meta" data-entrada>
          ${redes(perfil.enlaces, 'enlace-red')}
          <span class="hero__ubicacion">${ICONOS.ubicacion}<span>${esc(perfil.ubicacion)}</span></span>
        </div>
      </div>
      <div class="hero__foto" data-entrada>
        <span class="disponible"><span class="disponible__punto" aria-hidden="true"></span>${esc(perfil.disponibilidad)}</span>
        <img src="${urlSegura(f.src)}" alt="${esc(f.alt)}" width="${entero(f.ancho)}" height="${entero(f.alto)}" fetchpriority="high" decoding="async">
      </div>
    </div>
  </section>`;
}

function sobreMi(n: number): string {
  const cuerpo = `<div class="prosa">
        ${perfil.resumen.map((p) => `<p>${esc(p)}</p>`).join('\n        ')}
      </div>`;
  return seccion(n, 'sobre-mi', 'Sobre mí', cuerpo);
}

const entero = (n: number): number => {
  if (!Number.isInteger(n) || n <= 0) throw new Error(`Dimensión inválida: ${n}`);
  return n;
};

function tarjetaProyecto(p: Proyecto): string {
  if (!/^[a-z0-9-]+$/.test(p.id)) throw new Error(`id de proyecto inválido: ${p.id}`);
  const img = p.imagen
    ? `<div class="proyecto__imagen"><img src="${urlSegura(p.imagen.src)}" alt="${esc(p.imagen.alt)}" width="${entero(p.imagen.ancho)}" height="${entero(p.imagen.alto)}" loading="lazy" decoding="async"></div>`
    : '';
  const botones = [
    p.demoUrl
      ? enlaceExterno(p.demoUrl, `${ICONOS.externo}<span>Ver demo</span>`, 'boton boton--primario boton--pequeno', `Ver demo de ${p.titulo}`)
      : '',
    p.repoUrl
      ? enlaceExterno(p.repoUrl, `${ICONOS.codigo}<span>Código</span>`, 'boton boton--secundario boton--pequeno', `Código de ${p.titulo}`)
      : '',
  ].filter(Boolean);
  return `
        <li class="proyecto revelar">
          <article aria-labelledby="proyecto-${p.id}">
            ${img}
            <div class="proyecto__cuerpo">
              <h3 id="proyecto-${p.id}" class="proyecto__titulo">${esc(p.titulo)}</h3>
              <p class="proyecto__resumen">${esc(p.resumen)}</p>
              ${p.nota ? `<p class="proyecto__nota">${esc(p.nota)}</p>` : ''}
              <ul class="chips" aria-label="Tecnologías">
                ${p.tecnologias.map((t) => `<li class="chip">${esc(t)}</li>`).join('')}
              </ul>
              ${p.aviso ? `<p class="proyecto__aviso">${esc(p.aviso)}</p>` : ''}
              <div class="proyecto__acciones">${botones.join('')}</div>
            </div>
          </article>
        </li>`;
}

function seccionProyectos(n: number): string {
  const menores = otrosProyectos
    .map(
      (m) => `<li class="menor">
            ${enlaceExterno(m.repoUrl, `<span class="menor__titulo">${esc(m.titulo)}</span>`, 'menor__enlace')}
            <span class="menor__resumen">${esc(m.resumen)}</span>
          </li>`,
    )
    .join('\n          ');
  const cuerpo = `<ul class="proyectos" role="list">${proyectos.map(tarjetaProyecto).join('')}
      </ul>
      <h3 class="subtitulo">Otros proyectos</h3>
      <ul class="menores" role="list">
          ${menores}
      </ul>`;
  return seccion(n, 'proyectos', 'Proyectos', cuerpo, true);
}

function seccionHabilidades(n: number): string {
  const grupos = habilidades
    .map(
      (g) => `<li class="grupo revelar">
          <h3 class="grupo__titulo"><span aria-hidden="true">// </span>${esc(g.categoria)}</h3>
          <ul class="chips" aria-label="${esc(g.categoria)}">${g.items.map((i) => `<li class="chip">${esc(i)}</li>`).join('')}</ul>
        </li>`,
    )
    .join('\n        ');
  return seccion(n, 'habilidades', 'Habilidades', `<ul class="grupos" role="list">\n        ${grupos}\n      </ul>`);
}

function seccionCertificaciones(n: number): string {
  const items = certificaciones
    .map(
      (c) => `<li class="cert${c.destacada ? ' cert--destacada' : ''} revelar">
          ${ICONOS.insignia}
          <div>
            <p class="cert__nombre">${esc(c.nombre)}</p>
            <p class="cert__emisor">${esc(c.emisor)}${c.destacada ? ' · <strong class="cert__etiqueta">Destacada</strong>' : ''}</p>
          </div>
        </li>`,
    )
    .join('\n        ');
  return seccion(n, 'certificaciones', 'Certificaciones', `<ul class="certs" role="list">\n        ${items}\n      </ul>`, true);
}

function seccionFormacion(n: number): string {
  const items = estudios
    .map(
      (e) => `<li class="hito revelar">
          <p class="hito__periodo">${esc(e.periodo)}</p>
          <h3 class="hito__titulo">${esc(e.titulo)}</h3>
          <p class="hito__lugar">${esc(e.institucion)}${e.detalle ? ` · ${esc(e.detalle)}` : ''}</p>
        </li>`,
    )
    .join('\n        ');
  return seccion(n, 'formacion', 'Formación', `<ol class="linea" role="list">\n        ${items}\n      </ol>`);
}

function seccionContacto(n: number): string {
  const mail = `mailto:${perfil.email}`;
  const cuerpo = `<div class="contacto revelar">
        <p class="contacto__lead">¿Buscas un practicante? Escríbeme y conversamos.</p>
        <div class="contacto__correo">
          <a class="boton boton--primario" href="${urlSegura(mail)}">${ICONOS.correo}<span>${esc(perfil.email)}</span></a>
          <button class="boton boton--secundario" type="button" id="copiar-correo" data-correo="${esc(perfil.email)}" hidden>${ICONOS.copiar}<span>Copiar correo</span></button>
        </div>
        <p class="contacto__estado" id="estado-copia" role="status" aria-live="polite"></p>
        <div class="contacto__redes">
          ${botonCv('boton boton--secundario')}
          ${redes(perfil.enlaces, 'boton boton--secundario')}
        </div>
        <p class="contacto__nota">${ICONOS.ubicacion}<span>${esc(perfil.ubicacion)}</span></p>
      </div>`;
  return seccion(n, 'contacto', 'Contacto', cuerpo, true);
}

function pie(): string {
  return `
<footer class="pie">
  <div class="contenedor pie__fila">
    <p>© ${new Date().getFullYear()} ${esc(perfil.nombre)}</p>
    <p>Hecho con HTML, CSS y TypeScript, sin rastreadores ni recursos de terceros.</p>
    <a href="#inicio">Volver arriba</a>
  </div>
</footer>`;
}

export function cuerpo(): string {
  return `${cabecera()}
<main id="contenido" tabindex="-1">${hero()}${sobreMi(1)}${seccionProyectos(2)}${seccionHabilidades(3)}${seccionCertificaciones(4)}${seccionFormacion(5)}${seccionContacto(6)}
</main>${pie()}`;
}

export const META = {
  titulo: `${perfil.nombreCorto} · Portafolio`,
  descripcion:
    'Portafolio de Nicolás Esteban Rodríguez Calderón, estudiante de Ingeniería de Software en Colombia: desarrollo web, bases de datos y ciberseguridad. Proyectos con demo y código.',
  sitio: perfil.sitio,
};

export function jsonLd(): string {
  const datos = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: perfil.nombre,
    jobTitle: 'Estudiante de Ingeniería de Software',
    url: perfil.sitio,
    image: new URL(perfil.foto.src, perfil.sitio).href,
    email: `mailto:${perfil.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressRegion: 'Bogotá D.C.', addressCountry: 'CO' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Manuela Beltrán' },
    sameAs: perfil.enlaces.map((e) => e.url),
    knowsAbout: habilidades.flatMap((g) => g.items),
  };
  // Escapa "<" para que ningún dato pueda cerrar la etiqueta <script>.
  return JSON.stringify(datos).replace(/</g, '\\u003c');
}
