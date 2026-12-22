
import { DESTINO_TIENDA } from '../data/navegacion'
export const PUNTO_DE_CORTE_NAVEGACION_PX = 1024


export function esMovil(anchoVentana: number): boolean {
  if (!(anchoVentana > 0)) {
    return true
  }
  return anchoVentana < PUNTO_DE_CORTE_NAVEGACION_PX
}


export function esAncla(destino: string): boolean {
  return destino.startsWith('#')
}


export function esPaginaActual(destino: string, rutaActual: string): boolean {
  return !esAncla(destino) && (destino === rutaActual || destino + '/' === rutaActual)
}


export function esDestinoTienda(destino: string): boolean {
  return destino === DESTINO_TIENDA
}


export function posicionDeScrollParaAncla(
  desplazamientoActual: number,
  distanciaAlElemento: number,
  alturaFijaReal: number,
): number {
  return desplazamientoActual + distanciaAlElemento - alturaFijaReal
}
