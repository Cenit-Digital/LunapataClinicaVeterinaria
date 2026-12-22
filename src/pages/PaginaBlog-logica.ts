import type { ArticuloDemo, BloqueDeCuerpo } from '../data/blog'
import { SERVICIOS } from '../data/servicios'




export const CATEGORIAS_PUBLICADAS: readonly string[] = SERVICIOS.map((bloque) => bloque.titulo)


export function normalizarCategoriaSeleccionada(
  categoriaParam: string | null,
  categoriasValidas: readonly string[] = CATEGORIAS_PUBLICADAS,
): string | null {
  const valor = (categoriaParam ?? '').trim()
  return categoriasValidas.includes(valor) ? valor : null
}


export function filtrarPorCategoria(catalogo: readonly ArticuloDemo[], categoria: string | null): ArticuloDemo[] {
  if (categoria === null) {
    return [...catalogo]
  }
  return catalogo.filter((articuloDemo) => articuloDemo.categoria === categoria)
}

const CAMPOS_DE_AUTORIA_PROHIBIDOS = ['autor', 'firma', 'iniciales'] as const

function errorCampoDeAutoriaProhibido(identificador: string, campo: string): Error {
  return new Error(`El artículo "${identificador}" declara el campo prohibido "${campo}"`)
}


function comprobarSinCamposDeAutoria(articuloDemo: ArticuloDemo): void {
  for (const campo of CAMPOS_DE_AUTORIA_PROHIBIDOS) {
    if (campo in articuloDemo) {
      throw errorCampoDeAutoriaProhibido(articuloDemo.identificador, campo)
    }
  }
}


export const PATRONES_PROHIBIDOS_DE_CONTENIDO: readonly RegExp[] = [
  /\d+\s?€/,
  /\d{2,3}[\s.]?\d{2}[\s.]?\d{2}[\s.]?\d{2}/,
  /\d+\s?%/,
  /garantiza/i,
  /24\s?h\b/i,
]

function textoCompleto(cuerpo: readonly BloqueDeCuerpo[]): string {
  return cuerpo.map((bloque) => bloque.texto).join(' ')
}

function errorTextoProhibido(identificador: string, textoEncontrado: string): Error {
  return new Error(`El artículo "${identificador}" contiene el texto prohibido "${textoEncontrado}"`)
}

function comprobarSinTextosProhibidos(articuloDemo: ArticuloDemo): void {
  const texto = textoCompleto(articuloDemo.cuerpo)
  for (const patron of PATRONES_PROHIBIDOS_DE_CONTENIDO) {
    const coincidencia = texto.match(patron)
    if (coincidencia !== null) {
      throw errorTextoProhibido(articuloDemo.identificador, coincidencia[0])
    }
  }
}


export function construirCatalogoBlog(catalogo: readonly ArticuloDemo[]): ArticuloDemo[] {
  for (const articuloDemo of catalogo) {
    comprobarSinCamposDeAutoria(articuloDemo)
    comprobarSinTextosProhibidos(articuloDemo)
  }
  return [...catalogo]
}


export const VELOCIDAD_LECTURA_PPM = 200

function contarPalabras(cuerpo: readonly BloqueDeCuerpo[]): number {
  const texto = textoCompleto(cuerpo).trim()
  if (texto === '') {
    return 0
  }
  return texto.split(/\s+/).length
}


export function calcularTiempoDeLectura(cuerpo: readonly BloqueDeCuerpo[]): number | null {
  const palabras = contarPalabras(cuerpo)
  if (palabras === 0) {
    return null
  }
  return Math.ceil(palabras / VELOCIDAD_LECTURA_PPM)
}

export function formatearTiempoDeLectura(minutos: number): string {
  return `${minutos} min`
}


export function resolverArticulo(catalogo: readonly ArticuloDemo[], identificador: string | undefined): ArticuloDemo | undefined {
  if (identificador === undefined) {
    return undefined
  }
  return catalogo.find((articuloDemo) => articuloDemo.identificador === identificador)
}


export const MAXIMO_ARTICULOS_RELACIONADOS = 3


export function articulosRelacionados(catalogo: readonly ArticuloDemo[], articuloActual: ArticuloDemo): ArticuloDemo[] {
  return catalogo
    .filter(
      (articuloDemo) =>
        articuloDemo.categoria === articuloActual.categoria && articuloDemo.identificador !== articuloActual.identificador,
    )
    .slice(0, MAXIMO_ARTICULOS_RELACIONADOS)
}
