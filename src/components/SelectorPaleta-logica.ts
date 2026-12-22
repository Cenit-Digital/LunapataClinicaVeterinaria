import type { VariantePaleta } from '../data/variantesPaleta'
import { VARIANTE_PREDETERMINADA } from '../lib/diseno/contratoRedisenho'



export const CLAVE_ALMACENAMIENTO_VARIANTE = 'lunapata-variante'
export const VARIANTE_POR_DEFECTO = VARIANTE_PREDETERMINADA

export interface AlmacenamientoDeLectura {
  getItem(clave: string): string | null
}


export function leerVarianteAlmacenada(almacenamiento: AlmacenamientoDeLectura): string | null {
  try {
    return almacenamiento.getItem(CLAVE_ALMACENAMIENTO_VARIANTE)
  } catch {
    return null
  }
}

export interface AlmacenamientoDeEscritura {
  setItem(clave: string, valor: string): void
}


export function guardarVarianteElegida(almacenamiento: AlmacenamientoDeEscritura, id: string): void {
  try {
    almacenamiento.setItem(CLAVE_ALMACENAMIENTO_VARIANTE, id)
  } catch {
  }
}


function idsDelCatalogo(catalogo: readonly VariantePaleta[]): readonly string[] {
  return catalogo.map((variante) => variante.id)
}


export function resolverVarianteInicial(stored: string | null, catalogo: readonly VariantePaleta[]): string {
  if (stored !== null && idsDelCatalogo(catalogo).includes(stored)) {
    return stored
  }
  return VARIANTE_POR_DEFECTO
}
