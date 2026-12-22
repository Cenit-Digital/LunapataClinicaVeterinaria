

const BASE_HEXADECIMAL = 16
const MAXIMO_CANAL_8_BITS = 255
const UMBRAL_GAMMA_LINEAL = 0.03928
const DIVISOR_GAMMA_LINEAL = 12.92
const DESPLAZAMIENTO_GAMMA = 0.055
const DIVISOR_GAMMA = 1.055
const EXPONENTE_GAMMA = 2.4
const PESO_ROJO = 0.2126
const PESO_VERDE = 0.7152
const PESO_AZUL = 0.0722
const COMPENSACION_LUMINANCIA = 0.05

interface ComponentesRgb {
  rojo: number
  verde: number
  azul: number
}


const PATRON_HEXADECIMAL_VALIDO = /^#[0-9a-fA-F]{6}$/

function validarHexadecimal(valor: string): void {
  if (!PATRON_HEXADECIMAL_VALIDO.test(valor)) {
    throw new Error(`"${valor}" no es un color hexadecimal válido: se esperaba "#" seguido de 6 dígitos hexadecimales`)
  }
}

function componenteLineal(canal8Bits: number): number {
  const canal = canal8Bits / MAXIMO_CANAL_8_BITS
  return canal <= UMBRAL_GAMMA_LINEAL
    ? canal / DIVISOR_GAMMA_LINEAL
    : ((canal + DESPLAZAMIENTO_GAMMA) / DIVISOR_GAMMA) ** EXPONENTE_GAMMA
}

function luminanciaRelativa({ rojo, verde, azul }: ComponentesRgb): number {
  return (
    PESO_ROJO * componenteLineal(rojo) +
    PESO_VERDE * componenteLineal(verde) +
    PESO_AZUL * componenteLineal(azul)
  )
}

function aComponentesRgb(hexadecimal: string): ComponentesRgb {
  const sinAlmohadilla = hexadecimal.slice(1)
  return {
    rojo: parseInt(sinAlmohadilla.slice(0, 2), BASE_HEXADECIMAL),
    verde: parseInt(sinAlmohadilla.slice(2, 4), BASE_HEXADECIMAL),
    azul: parseInt(sinAlmohadilla.slice(4, 6), BASE_HEXADECIMAL),
  }
}


export function calcularRatioContraste(color: string, fondo: string): number {
  validarHexadecimal(color)
  validarHexadecimal(fondo)

  const luminanciaColor = luminanciaRelativa(aComponentesRgb(color))
  const luminanciaFondo = luminanciaRelativa(aComponentesRgb(fondo))
  const masClara = Math.max(luminanciaColor, luminanciaFondo)
  const masOscura = Math.min(luminanciaColor, luminanciaFondo)
  return (masClara + COMPENSACION_LUMINANCIA) / (masOscura + COMPENSACION_LUMINANCIA)
}


export type UsoDeColor = 'texto normal' | 'texto grande' | 'componente de interfaz o borde de foco'

const USOS_DE_COLOR: readonly UsoDeColor[] = [
  'texto normal',
  'texto grande',
  'componente de interfaz o borde de foco',
]

const RATIO_MINIMO_POR_USO: Record<UsoDeColor, number> = {
  'texto normal': 4.5,
  'texto grande': 3,
  'componente de interfaz o borde de foco': 3,
}


export function esAptoParaUso(ratio: number, uso: UsoDeColor): boolean {
  return ratio >= RATIO_MINIMO_POR_USO[uso]
}


export function evaluarAptitudPareja(
  color: string,
  fondo: string,
): { ratio: number; apta: Record<UsoDeColor, boolean> } {
  const ratio = calcularRatioContraste(color, fondo)
  const apta = Object.fromEntries(
    USOS_DE_COLOR.map((uso) => [uso, esAptoParaUso(ratio, uso)]),
  ) as Record<UsoDeColor, boolean>
  return { ratio, apta }
}


export interface ParDeContraste {
  color: string
  fondo: string
  uso: UsoDeColor
}

interface ParEvaluada extends ParDeContraste {
  ratio: number
}

export interface InformePuertaDeContraste {
  pasa: boolean
  parejasEvaluadas: number
  parejas: readonly ParEvaluada[]
  motivo?: string
}

const CERO_PAREJAS = 0

function motivoDeVacuidad(): string {
  return 'el catálogo de parejas color/fondo está vacío: se evaluaron 0 parejas'
}


export function ejecutarPuertaDeContraste(catalogo: readonly ParDeContraste[]): InformePuertaDeContraste {
  if (catalogo.length === CERO_PAREJAS) {
    return { pasa: false, parejasEvaluadas: CERO_PAREJAS, parejas: [], motivo: motivoDeVacuidad() }
  }

  const parejas = catalogo.map((par) => ({
    ...par,
    ratio: calcularRatioContraste(par.color, par.fondo),
  }))

  return { pasa: true, parejasEvaluadas: parejas.length, parejas }
}


export const TAMANO_TEXTO_GRANDE_PX = 24
export const TAMANO_TEXTO_GRANDE_NEGRITA_PX = 18.66

export interface UmbralesDeContraste {
  readonly textoNormal: number
  readonly textoGrande: number
  readonly tamanoTextoGrandePx: number
  readonly tamanoTextoGrandeNegritaPx: number
}


export function umbralesDeContraste(): UmbralesDeContraste {
  return {
    textoNormal: RATIO_MINIMO_POR_USO['texto normal'],
    textoGrande: RATIO_MINIMO_POR_USO['texto grande'],
    tamanoTextoGrandePx: TAMANO_TEXTO_GRANDE_PX,
    tamanoTextoGrandeNegritaPx: TAMANO_TEXTO_GRANDE_NEGRITA_PX,
  }
}


export function esTextoGrande(tamanoPx: number, negrita: boolean): boolean {
  return tamanoPx >= (negrita ? TAMANO_TEXTO_GRANDE_NEGRITA_PX : TAMANO_TEXTO_GRANDE_PX)
}

export interface VeredictoDePareja {
  readonly veredicto: 'aprobado' | 'suspenso'
  readonly ratio: number
  readonly umbral: number
  readonly color: string
  readonly fondo: string
}


export function formularVeredictoDePareja(par: ParDeContraste, ratio: number): VeredictoDePareja {
  return {
    veredicto: esAptoParaUso(ratio, par.uso) ? 'aprobado' : 'suspenso',
    ratio,
    umbral: RATIO_MINIMO_POR_USO[par.uso],
    color: par.color,
    fondo: par.fondo,
  }
}


export function evaluarParDeContraste(par: ParDeContraste): VeredictoDePareja {
  return formularVeredictoDePareja(par, calcularRatioContraste(par.color, par.fondo))
}

export interface InformePuertaDeContrastePorUso {
  readonly pasa: boolean
  readonly parejasEvaluadas: number
  readonly parejas: readonly ParEvaluada[]
  readonly motivo?: string
}


function ejecutarPuertaDeContrasteParaUso(
  catalogo: readonly ParDeContraste[],
  motivoDeVacuidadParaUso: string,
): InformePuertaDeContrastePorUso {
  if (catalogo.length === CERO_PAREJAS) {
    return { pasa: false, parejasEvaluadas: CERO_PAREJAS, parejas: [], motivo: motivoDeVacuidadParaUso }
  }

  const parejas = catalogo.map((par) => ({ ...par, ratio: calcularRatioContraste(par.color, par.fondo) }))
  const todasAptas = parejas.every((par) => esAptoParaUso(par.ratio, par.uso))

  return { pasa: todasAptas, parejasEvaluadas: parejas.length, parejas }
}


export function ejecutarPuertaDeContrasteTextoNormal(
  catalogo: readonly ParDeContraste[],
): InformePuertaDeContrastePorUso {
  return ejecutarPuertaDeContrasteParaUso(catalogo, 'no se calculó ninguna pareja de color de texto normal: el catálogo está vacío')
}


export function ejecutarPuertaDeContrasteTextoGrande(
  catalogo: readonly ParDeContraste[],
): InformePuertaDeContrastePorUso {
  return ejecutarPuertaDeContrasteParaUso(catalogo, 'no se calculó ninguna pareja de color de texto grande: el catálogo está vacío')
}


export function ejecutarPuertaDeContrasteComponentesInterfaz(
  catalogo: readonly ParDeContraste[],
): InformePuertaDeContrastePorUso {
  return ejecutarPuertaDeContrasteParaUso(
    catalogo,
    'no se calculó ningún componente de interfaz: el catálogo está vacío',
  )
}
