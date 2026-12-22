
export interface EnlacePieDePagina {
  readonly nombre: string
  readonly destino: string
}


export const ENLACES_CLINICA: readonly EnlacePieDePagina[] = [
  { nombre: 'Servicios', destino: '#servicios' },
  { nombre: 'Equipo', destino: '#equipo' },
  { nombre: 'Reservar cita', destino: '#reservar' },
  { nombre: 'Galería', destino: '#galeria' },
] as const satisfies readonly EnlacePieDePagina[]


export const ENLACES_CONTENIDO: readonly EnlacePieDePagina[] = [
  { nombre: 'Blog', destino: '/blog' },
  { nombre: 'Campañas', destino: '/campanas' },
  { nombre: 'Tienda', destino: '/tienda' },
  { nombre: 'Preguntas frecuentes', destino: '#faq' },
] as const satisfies readonly EnlacePieDePagina[]
