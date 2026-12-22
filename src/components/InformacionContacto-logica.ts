import type { EncuadreDeMapa } from '../data/mapa'
import { enlaceLlamada } from '../lib/telefono'




export interface TramoHorario {
  readonly dias: string
  readonly horas: string
}

export interface EnlaceTelefono {
  readonly textoVisible: string
  readonly href: string
}


export function construirEnlaceTelefono(textoVisible: string): EnlaceTelefono {
  return { textoVisible, href: enlaceLlamada(textoVisible) }
}


export function titularDeContacto(localidad: string): string {
  return `Estamos en ${localidad}`
}


export interface Coordenadas {
  readonly latitud: number
  readonly longitud: number
}


export interface PosicionDelPin {
  readonly x: number
  readonly y: number
}

const LADO_DE_TESELA_PX = 256
const GRADOS_DE_MEDIA_VUELTA = 180
const GRADOS_DE_VUELTA_COMPLETA = 360
const DECIMALES_DEL_PORCENTAJE = 100
const CIEN_POR_CIENTO = 100

function aRadianes(grados: number): number {
  return (grados * Math.PI) / GRADOS_DE_MEDIA_VUELTA
}

function redondearPorcentaje(valor: number): number {
  return Math.round(valor * DECIMALES_DEL_PORCENTAJE) / DECIMALES_DEL_PORCENTAJE
}


export function posicionDelPin(coordenadas: Coordenadas, encuadre: EncuadreDeMapa): PosicionDelPin {
  const ladoDelMundoPx = LADO_DE_TESELA_PX * 2 ** encuadre.zoom
  const latitud = aRadianes(coordenadas.latitud)

  const xEnElMundo = ((coordenadas.longitud + GRADOS_DE_MEDIA_VUELTA) / GRADOS_DE_VUELTA_COMPLETA) * ladoDelMundoPx
  const yEnElMundo = ((1 - Math.log(Math.tan(latitud) + 1 / Math.cos(latitud)) / Math.PI) / 2) * ladoDelMundoPx

  const xEnElRecorte = xEnElMundo - encuadre.teselaX * LADO_DE_TESELA_PX
  const yEnElRecorte = yEnElMundo - encuadre.teselaY * LADO_DE_TESELA_PX - encuadre.recorteY

  return {
    x: redondearPorcentaje((xEnElRecorte / encuadre.ancho) * CIEN_POR_CIENTO),
    y: redondearPorcentaje((yEnElRecorte / encuadre.alto) * CIEN_POR_CIENTO),
  }
}


export function describirMapa(nombreComercial: string, direccionEnUnaLinea: string): string {
  return `Mapa con la ubicación de ${nombreComercial} en ${direccionEnUnaLinea}`
}
