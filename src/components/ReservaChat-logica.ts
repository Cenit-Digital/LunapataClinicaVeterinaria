


export function puedeRegistrarRespuesta(texto: string): boolean {
  return texto.trim().length > 0
}


export function normalizarRespuesta(texto: string): string {
  return texto.trim()
}

const SEPARADOR_RESUMEN = ' · '


export function componerResumen(servicio: string, animal: string, cuando: string): string {
  return [servicio, animal, cuando].join(SEPARADOR_RESUMEN)
}


export type IdPaso = 'servicio' | 'animal' | 'cuando' | 'nombre' | 'final' | 'urgencia'


export const OPCION_URGENCIA = 'Es una urgencia'


export function siguientePaso(pasoActual: IdPaso, respuesta: string): IdPaso {
  switch (pasoActual) {
    case 'servicio':
      return respuesta === OPCION_URGENCIA ? 'urgencia' : 'animal'
    case 'animal':
      return 'cuando'
    case 'cuando':
      return 'nombre'
    case 'nombre':
      return 'final'
    case 'final':
    case 'urgencia':
      return pasoActual
  }
}


export type AutorDeMensaje = 'asistente' | 'visitante'

export const AUTOR_ASISTENTE: AutorDeMensaje = 'asistente'
export const AUTOR_VISITANTE: AutorDeMensaje = 'visitante'


export const AUTORES_DE_MENSAJE: readonly AutorDeMensaje[] = [AUTOR_ASISTENTE, AUTOR_VISITANTE]

const ROTULO_POR_AUTOR: Readonly<Record<AutorDeMensaje, string>> = {
  asistente: 'Asistente',
  visitante: 'Tú',
}

const SEPARADOR_DE_ROTULO = ': '


export function rotularMensaje(autor: AutorDeMensaje, texto: string): string {
  return `${ROTULO_POR_AUTOR[autor]}${SEPARADOR_DE_ROTULO}${texto}`
}
