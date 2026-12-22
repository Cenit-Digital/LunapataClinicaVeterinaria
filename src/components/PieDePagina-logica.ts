import type { PaginaLegal } from '../data/paginasLegales'
import type { EnlacePieDePagina } from '../data/pieDePaginaEnlaces'
import { construirEnlaceTelefono } from './InformacionContacto-logica'



const SUFIJO_VENTANA_NUEVA = ' (se abre en una ventana nueva)'

export interface EnlaceLegalRenderable {
  readonly nombreVisible: string
  readonly nombreAccesible: string
  readonly destino: string
}


export function construirEnlacesLegales(paginas: readonly PaginaLegal[]): readonly EnlaceLegalRenderable[] {
  return paginas.map((pagina) => ({
    nombreVisible: pagina.nombre,
    nombreAccesible: `${pagina.nombre}${SUFIJO_VENTANA_NUEVA}`,
    destino: pagina.destino,
  }))
}


export function textoCopyright(fecha: Date, nombreComercial: string): string {
  return `© ${fecha.getFullYear()} ${nombreComercial}`
}

const NOMBRE_COMO_LLEGAR = 'Cómo llegar'
const DESTINO_COMO_LLEGAR = '#contacto'

export interface DatosContactoPie {
  readonly telefonoClinica: string
  readonly telefonoMovil: string
}


export function construirEnlacesContacto({
  telefonoClinica,
  telefonoMovil,
}: DatosContactoPie): readonly EnlacePieDePagina[] {
  const enlaceClinica = construirEnlaceTelefono(telefonoClinica)
  const enlaceMovil = construirEnlaceTelefono(telefonoMovil)

  return [
    { nombre: enlaceClinica.textoVisible, destino: enlaceClinica.href },
    { nombre: enlaceMovil.textoVisible, destino: enlaceMovil.href },
    { nombre: NOMBRE_COMO_LLEGAR, destino: DESTINO_COMO_LLEGAR },
  ]
}
