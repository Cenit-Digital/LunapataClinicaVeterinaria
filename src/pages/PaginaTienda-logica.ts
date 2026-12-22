import { CATEGORIAS_TIENDA, type ProductoDemo } from '../data/tienda'



function errorCategoriaNoPublicada(nombre: string, categoria: string): Error {
  return new Error(`El producto "${nombre}" declara la categoría no publicada "${categoria}"`)
}

function comprobarCategoriaPublicada(producto: ProductoDemo): void {
  if (!CATEGORIAS_TIENDA.includes(producto.categoria)) {
    throw errorCategoriaNoPublicada(producto.nombre, producto.categoria)
  }
}

function errorImporteInvalido(nombre: string, importeCentimos: number): Error {
  return new Error(`El producto "${nombre}" declara un importe inválido: "${importeCentimos}"`)
}


function comprobarImporteValido(producto: ProductoDemo): void {
  if (!Number.isInteger(producto.importeCentimos) || producto.importeCentimos < 0) {
    throw errorImporteInvalido(producto.nombre, producto.importeCentimos)
  }
}


export function construirCatalogoTienda(catalogo: readonly ProductoDemo[]): ProductoDemo[] {
  for (const producto of catalogo) {
    comprobarCategoriaPublicada(producto)
    comprobarImporteValido(producto)
  }
  return catalogo.filter((producto) => producto.nombre.trim() !== '')
}

const CENTIMOS_POR_EURO = 100


export function formatearImporte(centimos: number): string {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(centimos / CENTIMOS_POR_EURO)
}


export function filtrarProductosPorCategoria(catalogo: readonly ProductoDemo[], categoria: string | null): ProductoDemo[] {
  if (categoria === null) {
    return [...catalogo]
  }
  return catalogo.filter((producto) => producto.categoria === categoria)
}


export interface LineaCesta {
  readonly identificador: string
  readonly cantidad: number
}


export type EstadoCesta = readonly LineaCesta[]


export const TOPE_UNIDADES_POR_LINEA = 99


export function alcanzoTopeUnidades(cantidad: number): boolean {
  return cantidad >= TOPE_UNIDADES_POR_LINEA
}

function buscarLinea(estado: EstadoCesta, identificador: string): LineaCesta | undefined {
  return estado.find((linea) => linea.identificador === identificador)
}


function conCantidadFijada(estado: EstadoCesta, identificador: string, cantidad: number): EstadoCesta {
  return estado.map((linea) => (linea.identificador === identificador ? { ...linea, cantidad } : linea))
}


export function anadirUnidad(estado: EstadoCesta, identificador: string): EstadoCesta {
  const existente = buscarLinea(estado, identificador)
  if (existente === undefined) {
    return [...estado, { identificador, cantidad: 1 }]
  }
  const cantidad = alcanzoTopeUnidades(existente.cantidad) ? existente.cantidad : existente.cantidad + 1
  return conCantidadFijada(estado, identificador, cantidad)
}


export function quitarUnidad(estado: EstadoCesta, identificador: string): EstadoCesta {
  const existente = buscarLinea(estado, identificador)
  if (existente === undefined) {
    return estado
  }
  if (existente.cantidad <= 1) {
    return estado.filter((linea) => linea.identificador !== identificador)
  }
  return conCantidadFijada(estado, identificador, existente.cantidad - 1)
}

function errorCantidadInvalida(cantidad: unknown): Error {
  return new Error(`cantidad inválida: "${String(cantidad)}"`)
}


export function fijarCantidad(estado: EstadoCesta, identificador: string, cantidad: number): EstadoCesta {
  if (!Number.isInteger(cantidad) || cantidad < 0) {
    throw errorCantidadInvalida(cantidad)
  }
  if (cantidad === 0) {
    return estado.filter((linea) => linea.identificador !== identificador)
  }
  if (buscarLinea(estado, identificador) === undefined) {
    return [...estado, { identificador, cantidad }]
  }
  return conCantidadFijada(estado, identificador, cantidad)
}


export function eliminarLinea(estado: EstadoCesta, identificador: string): EstadoCesta {
  return estado.filter((linea) => linea.identificador !== identificador)
}


export function vaciarCesta(): EstadoCesta {
  return []
}


export interface LineaResumen {
  readonly identificador: string
  readonly nombre: string
  readonly cantidad: number
  readonly subtotalCentimos: number
}


export interface ResumenCesta {
  readonly lineas: readonly LineaResumen[]
  readonly totalCentimos: number
  readonly numeroDeArticulos: number
}


export function calcularResumenCesta(estado: EstadoCesta, catalogo: readonly ProductoDemo[]): ResumenCesta {
  const lineas: LineaResumen[] = []
  for (const linea of estado) {
    const producto = catalogo.find((candidato) => candidato.nombre === linea.identificador)
    if (producto === undefined) {
      continue
    }
    lineas.push({
      identificador: linea.identificador,
      nombre: producto.nombre,
      cantidad: linea.cantidad,
      subtotalCentimos: producto.importeCentimos * linea.cantidad,
    })
  }
  const totalCentimos = lineas.reduce((suma, linea) => suma + linea.subtotalCentimos, 0)
  const numeroDeArticulos = lineas.reduce((suma, linea) => suma + linea.cantidad, 0)
  return { lineas, totalCentimos, numeroDeArticulos }
}

const NUMERO_SINGULAR = 1


export function formatearContadorArticulos(numeroDeArticulos: number): string {
  return numeroDeArticulos === NUMERO_SINGULAR ? '1 artículo' : `${numeroDeArticulos} artículos`
}


export function rotuloBotonAnadir(cantidadEnCesta: number): string {
  return cantidadEnCesta === 0 ? 'Añadir' : `En la cesta · ${cantidadEnCesta}`
}


export function nombreAccesibleBotonAnadir(nombreProducto: string, cantidadEnCesta: number): string {
  return cantidadEnCesta === 0
    ? `Añadir ${nombreProducto} a la cesta`
    : `Añadir otra unidad de ${nombreProducto}, ${cantidadEnCesta} en la cesta`
}


export function elementoTrasAtraparFoco(
  elementosFocusables: readonly HTMLElement[],
  elementoActivo: Element | null,
  retroceder: boolean,
): HTMLElement | null {
  if (elementosFocusables.length === 0) {
    return null
  }
  const primero = elementosFocusables[0] ?? null
  const ultimo = elementosFocusables[elementosFocusables.length - 1] ?? null
  const elementoActivoDentroDelDialogo = elementosFocusables.includes(elementoActivo as HTMLElement)
  if (retroceder && (elementoActivo === primero || !elementoActivoDentroDelDialogo)) {
    return ultimo
  }
  if (!retroceder && elementoActivo === ultimo) {
    return primero
  }
  return null
}
