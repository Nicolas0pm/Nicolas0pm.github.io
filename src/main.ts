import './styles/main.css';

const raiz = document.documentElement;
const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefiereClaro = window.matchMedia('(prefers-color-scheme: light)');

// ---- Tema claro / oscuro ----
function temaActual(): 'light' | 'dark' {
  const forzado = raiz.getAttribute('data-theme');
  if (forzado === 'light' || forzado === 'dark') return forzado;
  return prefiereClaro.matches ? 'light' : 'dark';
}

function iniciarTema(): void {
  const boton = document.getElementById('boton-tema');
  if (!boton) return;
  const pintar = () => {
    const claro = temaActual() === 'light';
    boton.setAttribute('aria-label', claro ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro');
    boton.dataset.tema = claro ? 'claro' : 'oscuro';
  };
  boton.hidden = false;
  pintar();
  boton.addEventListener('click', () => {
    const nuevo = temaActual() === 'light' ? 'dark' : 'light';
    raiz.setAttribute('data-theme', nuevo);
    try {
      localStorage.setItem('tema', nuevo === 'light' ? 'claro' : 'oscuro');
    } catch {
      /* almacenamiento no disponible: el cambio dura solo esta visita */
    }
    pintar();
  });
  prefiereClaro.addEventListener('change', pintar);
}

// ---- Menú móvil ----
function iniciarMenu(): void {
  const boton = document.getElementById('boton-menu');
  const lista = document.getElementById('nav-lista');
  if (!boton || !lista) return;
  boton.hidden = false;
  raiz.classList.add('menu-js');

  const abierto = () => boton.getAttribute('aria-expanded') === 'true';
  const cerrar = (devolverFoco: boolean) => {
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-label', 'Abrir menú');
    raiz.classList.remove('menu-abierto');
    if (devolverFoco) boton.focus();
  };
  const abrir = () => {
    boton.setAttribute('aria-expanded', 'true');
    boton.setAttribute('aria-label', 'Cerrar menú');
    raiz.classList.add('menu-abierto');
    lista.querySelector<HTMLAnchorElement>('a')?.focus();
  };

  boton.addEventListener('click', () => (abierto() ? cerrar(true) : abrir()));
  lista.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) cerrar(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && abierto()) cerrar(true);
  });
  document.addEventListener('click', (e) => {
    const t = e.target as Node;
    if (abierto() && !lista.contains(t) && !boton.contains(t)) cerrar(false);
  });
  boton.closest('header')?.addEventListener('focusout', (e) => {
    const destino = e.relatedTarget as Node | null;
    if (abierto() && destino && !boton.closest('header')!.contains(destino)) cerrar(false);
  });
  window.matchMedia('(min-width: 768px)').addEventListener('change', (m) => {
    if (m.matches) cerrar(false);
  });
}

// ---- Enlace activo según la sección visible ----
function iniciarScrollspy(): void {
  const enlaces = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>('.nav__enlace').forEach((a) => {
    enlaces.set(a.hash.slice(1), a);
  });
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        enlaces.forEach((a) => a.removeAttribute('aria-current'));
        enlaces.get(e.target.id)?.setAttribute('aria-current', 'location');
      }
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );
  document.querySelectorAll('main section[id]').forEach((s) => observador.observe(s));
  // Al llegar al final, la última sección (Contacto) puede no cruzar la banda central.
  window.addEventListener(
    'scroll',
    () => {
      if (window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 2) return;
      const ultimo = [...enlaces.values()].at(-1);
      enlaces.forEach((a) => a.removeAttribute('aria-current'));
      ultimo?.setAttribute('aria-current', 'location');
    },
    { passive: true },
  );
}

// ---- Aparición al hacer scroll (desactivada con movimiento reducido) ----
function iniciarRevelado(): void {
  const elementos = document.querySelectorAll<HTMLElement>('.revelar');
  if (reducirMovimiento.matches || !('IntersectionObserver' in window)) {
    elementos.forEach((el) => el.classList.add('visible'));
    return;
  }
  const mostrarTodo = () => elementos.forEach((el) => el.classList.add('visible'));
  try {
    const observador = new IntersectionObserver(
      (entradas, obs) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    elementos.forEach((el) => observador.observe(el));
    raiz.classList.add('animar');
  } catch {
    mostrarTodo();
    return;
  }
  // Si el usuario activa "reducir movimiento" o va a imprimir, se muestra todo.
  reducirMovimiento.addEventListener('change', (m) => m.matches && mostrarTodo());
  window.addEventListener('beforeprint', mostrarTodo);
}

// ---- Copiar correo ----
function iniciarCopiar(): void {
  const boton = document.getElementById('copiar-correo');
  const estado = document.getElementById('estado-copia');
  const correo = boton?.dataset.correo;
  if (!boton || !estado || !correo || !navigator.clipboard) return;
  boton.hidden = false;
  let temporizador = 0;
  boton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(correo);
      estado.textContent = 'Correo copiado al portapapeles.';
    } catch {
      estado.textContent = `No se pudo copiar. Correo: ${correo}`;
    }
    window.clearTimeout(temporizador);
    temporizador = window.setTimeout(() => (estado.textContent = ''), 3000);
  });
}

iniciarTema();
iniciarMenu();
iniciarScrollspy();
iniciarRevelado();
iniciarCopiar();
