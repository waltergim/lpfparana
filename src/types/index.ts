
//forma de noticas
export interface Noticias {
  id: number
  title: { rendered: string }
  excerpt: { rendered: string }
  link: string
  date: string
  featured_image_src?: string
  _embedded?: {
    "wp:featuredmedia"?: { source_url: string }[]
  }
}


//forma equipo
export interface Equipo {
  posicion: number
  nombre: string
  pj: number
  pg: number
  pe: number
  pp: number
  gf: number
  gc: number
  puntos: number
}

// Formato Tabla de equipos
export interface EquipoTabla {
  puesto: string;
  equipo: string;
  pj: string;
  pg: string;
  pe: string;
  pp: string;
  gf: string;
  gc: string;
  dg: string;
  pts: string;
}

//forma partido
export interface Partido {
  id: number
  estado: "programado" | "finalizado" | "suspendido" | string
  estado_label: string
  goles_local: number
  goles_visitante: number
  html: string
}