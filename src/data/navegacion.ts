
export interface EnlaceNavegacion {
  readonly nombre: string
  readonly destino: string
}


export const DESTINO_TIENDA = '/tienda'

export const ENLACES_NAVEGACION: readonly EnlaceNavegacion[] = [
  { nombre: 'Reservar', destino: '#reservar' },
  { nombre: 'Servicios', destino: '#servicios' },
  { nombre: 'Campañas', destino: '/campanas' },
  { nombre: 'Equipo', destino: '#equipo' },
  { nombre: 'Blog', destino: '/blog' },
  { nombre: 'Contacto', destino: '#contacto' },
  { nombre: 'FAQ', destino: '#faq' },
  { nombre: 'Tienda', destino: DESTINO_TIENDA },
] as const satisfies readonly EnlaceNavegacion[]
