export type Url = `https://${string}`;

export interface Enlace {
  etiqueta: string;
  url: Url | `mailto:${string}`;
  icono: 'github' | 'linkedin' | 'correo';
}

/** Sin campo de teléfono a propósito: no se publica. */
export interface Perfil {
  nombre: string;
  nombreCorto: string;
  iniciales: string;
  titular: string;
  saludo: string;
  fraseValor: string;
  resumen: string[];
  ubicacion: string;
  /** Hoja de vida en PDF servida desde public/ */
  cv: { url: string; tamano: string };
  disponibilidad: string;
  foto: { src: string; alt: string; ancho: number; alto: number };
  email: string;
  sitio: Url;
  enlaces: Enlace[];
}

export interface Estudio {
  institucion: string;
  titulo: string;
  periodo: string;
  detalle?: string;
}

export interface GrupoHabilidades {
  categoria: string;
  items: string[];
}

export interface Certificacion {
  nombre: string;
  emisor: string;
  destacada?: boolean;
}

export interface Proyecto {
  id: string;
  titulo: string;
  resumen: string;
  tecnologias: string[];
  demoUrl?: Url;
  repoUrl?: Url;
  imagen?: { src: string; alt: string; ancho: number; alto: number };
  aviso?: string;
  nota?: string;
}

export interface ProyectoMenor {
  titulo: string;
  resumen: string;
  repoUrl: Url;
}
