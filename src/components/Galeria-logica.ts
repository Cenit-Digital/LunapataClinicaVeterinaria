import type { EntradaGaleria } from '../data/galeria'




export function entradasValidas(catalogo: readonly EntradaGaleria[]): EntradaGaleria[] {
  return catalogo.filter((entrada) => entrada.nombre.trim() !== '')
}


export const SEPARACION_ENTRE_TARJETAS_PX = 16

export type Sentido = 'anterior' | 'siguiente'

export interface SolicitudDeDesplazamiento {
  
  readonly distanciaPx: number
  readonly suave: boolean
}


export function calcularSolicitudDeDesplazamiento(
  anchoTarjetaPx: number,
  sentido: Sentido,
  prefiereMenos: boolean,
): SolicitudDeDesplazamiento | null {
  if (anchoTarjetaPx <= 0) {
    return null
  }
  const paso = anchoTarjetaPx + SEPARACION_ENTRE_TARJETAS_PX
  const signo = sentido === 'siguiente' ? 1 : -1
  return {
    distanciaPx: signo * paso,
    suave: !prefiereMenos,
  }
}

const CONSULTA_MENOS_MOVIMIENTO = '(prefers-reduced-motion: reduce)'


export function prefiereMenosMovimiento(consultarMedios: typeof window.matchMedia | undefined): boolean {
  if (typeof consultarMedios !== 'function') {
    return true
  }
  return consultarMedios(CONSULTA_MENOS_MOVIMIENTO).matches
}
