import type { CampanaDemo } from '../data/campanas'



function errorPrecioNoConfirmado(titulo: string, precio: string): Error {
  return new Error(`La campaña "${titulo}" declara un precio no confirmado: "${precio}"`)
}

function errorVigenciaNoConfirmada(titulo: string, vigencia: string): Error {
  return new Error(`La campaña "${titulo}" declara una vigencia no confirmada: "${vigencia}"`)
}


export function detalleDeCampana(bloque: string | undefined): string | null {
  const bloqueVisible = bloque?.trim()
  return bloqueVisible === undefined || bloqueVisible === '' ? null : `Bloque de servicios: ${bloqueVisible}`
}


export function construirModeloCampanas(catalogo: readonly CampanaDemo[]): CampanaDemo[] {
  for (const campana of catalogo) {
    if (campana.precio !== undefined) {
      throw errorPrecioNoConfirmado(campana.titulo, campana.precio)
    }
    if (campana.vigencia !== undefined) {
      throw errorVigenciaNoConfirmada(campana.titulo, campana.vigencia)
    }
  }
  return catalogo.filter((campana) => campana.titulo.trim() !== '')
}
