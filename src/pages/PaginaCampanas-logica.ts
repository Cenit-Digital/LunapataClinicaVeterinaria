import { prefiereMenosMovimiento } from '../components/Galeria-logica'
import type { CampanaDemo } from '../data/campanas'
import { SERVICIOS } from '../data/servicios'



const PUNTOS_PUBLICADOS: ReadonlySet<string> = new Set(SERVICIOS.flatMap((bloque) => bloque.puntos))


export interface CampanaValidada {
  readonly id: string
  readonly titulo: string
  readonly imagen?: string
  readonly bloque: string
  readonly puntos: readonly string[]
}

function errorPrecioNoConfirmado(titulo: string, precio: string): Error {
  return new Error(`La campaña "${titulo}" declara un precio no confirmado: "${precio}"`)
}

function errorVigenciaNoConfirmada(titulo: string, vigencia: string): Error {
  return new Error(`La campaña "${titulo}" declara una vigencia no confirmada: "${vigencia}"`)
}

function errorPlazasNoConfirmadas(titulo: string, plazas: string): Error {
  return new Error(`La campaña "${titulo}" declara unas plazas no confirmadas: "${plazas}"`)
}

function errorDuracionNoConfirmada(titulo: string, duracion: string): Error {
  return new Error(`La campaña "${titulo}" declara una duración no confirmada: "${duracion}"`)
}


function comprobarDatosPendientesNoDeclarados(campana: CampanaDemo): void {
  if (campana.precio !== undefined) {
    throw errorPrecioNoConfirmado(campana.titulo, campana.precio)
  }
  if (campana.vigencia !== undefined) {
    throw errorVigenciaNoConfirmada(campana.titulo, campana.vigencia)
  }
  if (campana.plazas !== undefined) {
    throw errorPlazasNoConfirmadas(campana.titulo, campana.plazas)
  }
  if (campana.duracion !== undefined) {
    throw errorDuracionNoConfirmada(campana.titulo, campana.duracion)
  }
}

function errorPuntoNoPublicado(titulo: string, punto: string): Error {
  return new Error(
    `La campaña "${titulo}" declara el punto no publicado "${punto}", que no aparece en el catálogo de servicios publicado por el cliente`,
  )
}


function puntosNoVacios(puntos: readonly string[] | undefined): string[] {
  return (puntos ?? []).filter((punto) => punto.trim() !== '')
}


function comprobarPuntosPublicados(titulo: string, puntos: readonly string[]): void {
  for (const punto of puntos) {
    if (!PUNTOS_PUBLICADOS.has(punto)) {
      throw errorPuntoNoPublicado(titulo, punto)
    }
  }
}


function normalizarCampana(campana: CampanaDemo): CampanaValidada {
  const validada: CampanaValidada = {
    id: campana.id ?? '',
    titulo: campana.titulo,
    bloque: campana.bloque ?? '',
    puntos: puntosNoVacios(campana.puntos),
  }
  if (campana.imagen === undefined) {
    return validada
  }
  return { ...validada, imagen: campana.imagen }
}


export function construirCatalogoCampanas(catalogo: readonly CampanaDemo[]): CampanaValidada[] {
  for (const campana of catalogo) {
    comprobarDatosPendientesNoDeclarados(campana)
    comprobarPuntosPublicados(campana.titulo, puntosNoVacios(campana.puntos))
  }
  return catalogo.filter((campana) => campana.titulo.trim() !== '').map(normalizarCampana)
}

export type VistaCampanas =
  | { readonly tipo: 'listado' }
  | { readonly tipo: 'listado-no-encontrada' }
  | { readonly tipo: 'ficha'; readonly campana: CampanaValidada }


export function resolverVista(catalogo: readonly CampanaValidada[], idParam: string | null): VistaCampanas {
  const id = (idParam ?? '').trim()
  if (id === '') {
    return { tipo: 'listado' }
  }
  const campana = catalogo.find((entrada) => entrada.id === id)
  return campana === undefined ? { tipo: 'listado-no-encontrada' } : { tipo: 'ficha', campana }
}


export function otrasCampanas(catalogo: readonly CampanaValidada[], idCampanaAbierta: string): CampanaValidada[] {
  return catalogo.filter((campana) => campana.id !== idCampanaAbierta)
}

export type ComportamientoDesplazamiento = 'auto' | 'smooth'


export function decidirComportamientoDesplazamiento(
  consultarMedios: typeof window.matchMedia | undefined,
): ComportamientoDesplazamiento {
  return prefiereMenosMovimiento(consultarMedios) ? 'auto' : 'smooth'
}
