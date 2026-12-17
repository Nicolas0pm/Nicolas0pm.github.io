import type {
  Certificacion,
  Estudio,
  GrupoHabilidades,
  Perfil,
  Proyecto,
  ProyectoMenor,
} from './tipos.ts';

export const perfil: Perfil = {
  nombre: 'Nicolás Esteban Rodríguez Calderón',
  nombreCorto: 'Nicolás Rodríguez',
  iniciales: 'NR',
  saludo: 'Hola, soy',
  titular: 'Estudiante de Ingeniería de Software · Desarrollo web y ciberseguridad',
  fraseValor:
    'Construyo y despliego aplicaciones web completas, con la seguridad pensada desde el diseño. Busco una práctica donde aportar y seguir aprendiendo.',
  resumen: [
    'Estudio octavo semestre de Ingeniería de Software en la Universidad Manuela Beltrán. Me interesan el desarrollo web de punta a punta y la ciberseguridad.',
    'He construido y publicado aplicaciones con JavaScript/TypeScript, Python, PostgreSQL y Docker: desde un ERP con control de permisos hasta una pizarra colaborativa en tiempo real. Tengo certificaciones de Cisco en redes y ethical hacking.',
  ],
  ubicacion: 'Bogotá, Colombia',
  cv: { url: '/cv/Nicolas-Rodriguez-CV.pdf', tamano: '246 KB' },
  disponibilidad: 'Disponible para práctica profesional',
  foto: {
    src: '/img/foto.webp',
    alt: 'Retrato de Nicolás Rodríguez con traje oscuro y corbata',
    ancho: 361,
    alto: 399,
  },
  email: 'nicolas.e.rodriguez.18@gmail.com',
  sitio: 'https://nicolas0pm.github.io/',
  enlaces: [
    { etiqueta: 'GitHub', url: 'https://github.com/Nicolas0pm', icono: 'github' },
    {
      etiqueta: 'LinkedIn',
      url: 'https://www.linkedin.com/in/nicolas-esteban-rodriguez-calderon-783b63456/',
      icono: 'linkedin',
    },
  ],
};

export const proyectos: Proyecto[] = [
  {
    id: 'erp',
    titulo: 'ERP Comercial para PyMEs',
    resumen:
      'Sistema de gestión con ventas, compras, inventario con kárdex, cobros, facturas en PDF y permisos por rol. Incluye una demo pública de solo lectura.',
    tecnologias: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    demoUrl: 'https://erp-snowy-six.vercel.app',
    repoUrl: 'https://github.com/Nicolas0pm/erp',
    imagen: {
      src: '/img/erp.webp',
      alt: 'Panel de inicio del ERP en modo demo con ventas del mes, facturas vencidas y pedidos pendientes',
      ancho: 800,
      alto: 450,
    },
    aviso: 'La API está en un servidor gratuito: la primera carga puede tardar cerca de un minuto.',
  },
  {
    id: 'pizarra',
    titulo: 'Pizarra colaborativa en tiempo real',
    resumen:
      'Varias personas dibujan a la vez en la misma sala, con cursores en directo y trazo a mano alzada. Tiene un servidor MCP para que una IA dibuje diagramas.',
    tecnologias: ['React', 'TypeScript', 'Node.js', 'WebSocket', 'MCP'],
    demoUrl: 'https://pizarra-tikf.onrender.com',
    repoUrl: 'https://github.com/Nicolas0pm/pizarra',
    imagen: {
      src: '/img/pizarra.webp',
      alt: 'Pizarra con un diagrama de arquitectura dibujado a mano alzada',
      ancho: 800,
      alto: 450,
    },
    aviso: 'Servidor gratuito: la primera carga puede tardar cerca de un minuto.',
  },
  {
    id: 'showroom',
    titulo: 'Showroom 3D de zapatillas',
    resumen:
      'Tienda virtual en 3D: recorres una sala urbana, tomas un zapato, lo giras y eliges color y talla. Modelos hechos en Blender con scripts de Python.',
    tecnologias: ['React', 'Three.js', 'GSAP', 'Blender', 'Python'],
    demoUrl: 'https://showroom-zapatos.vercel.app',
    repoUrl: 'https://github.com/Nicolas0pm/showroom-zapatos',
    imagen: {
      src: '/img/showroom.webp',
      alt: 'Sala virtual del showroom con estanterías de zapatillas en 3D',
      ancho: 800,
      alto: 450,
    },
    nota: 'Proyecto universitario en equipo.',
  },
];

export const otrosProyectos: ProyectoMenor[] = [
  {
    titulo: 'Air Quality Intelligence',
    resumen: 'Monitoreo de calidad del aire con dashboard de inteligencia de negocios (Python + React).',
    repoUrl: 'https://github.com/Nicolas0pm/air-quality-intelligence',
  },
  {
    titulo: 'Inventario tecnológico',
    resumen: 'Formulario y dashboard interactivo para inventariar equipos.',
    repoUrl: 'https://github.com/Nicolas0pm/inventario-tecnologico',
  },
  {
    titulo: 'Visualizador de encuestas',
    resumen: 'Aplicación de escritorio portable con Python, Tkinter, matplotlib y SQLite.',
    repoUrl: 'https://github.com/Nicolas0pm/guia9-visualizacion-datos',
  },
];

export const habilidades: GrupoHabilidades[] = [
  { categoria: 'Lenguajes', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL'] },
  { categoria: 'Frontend', items: ['HTML', 'CSS', 'React', 'Three.js'] },
  { categoria: 'Backend y datos', items: ['Node.js', 'FastAPI', 'PostgreSQL', 'WebSocket'] },
  { categoria: 'Herramientas y DevOps', items: ['Git', 'GitHub Actions', 'Docker', 'Linux', 'Vercel', 'Render'] },
  { categoria: 'Seguridad y redes', items: ['Ethical hacking', 'Switching y routing', 'Redes inalámbricas', 'Fundamentos de ciberseguridad'] },
];

export const certificaciones: Certificacion[] = [
  { nombre: 'CCNA: Switching, Routing, and Wireless Essentials', emisor: 'Cisco Networking Academy', destacada: true },
  { nombre: 'Ethical Hacker', emisor: 'Cisco Networking Academy', destacada: true },
  { nombre: 'Introduction to Cybersecurity', emisor: 'Cisco Networking Academy' },
  { nombre: 'Python Essentials 1', emisor: 'Cisco Networking Academy' },
  { nombre: 'JavaScript Essentials', emisor: 'Cisco Networking Academy' },
  { nombre: 'HTML Essentials', emisor: 'Cisco Networking Academy' },
  { nombre: 'CSS Essentials', emisor: 'Cisco Networking Academy' },
  { nombre: 'Networking Academy Learn-A-Thon 2023', emisor: 'Cisco Networking Academy' },
];

export const estudios: Estudio[] = [
  {
    institucion: 'Universidad Manuela Beltrán',
    titulo: 'Ingeniería de Software',
    periodo: '2023 – actualidad',
    detalle: 'Octavo semestre.',
  },
  {
    institucion: 'Colegio Francisco José de Caldas',
    titulo: 'Bachiller',
    periodo: 'Finalizado en 2022',
  },
];
