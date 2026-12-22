import { construirEnlaceTelefono, type EnlaceTelefono, type TramoHorario } from './InformacionContacto-logica'



export interface EntradaFaq {
  readonly pregunta: string
  readonly respuesta: string
}

const CONECTOR_TRAMOS_SEPARADOS = ' y '
const CONECTOR_TRAMOS_SEPARADOS_CON_DE = ' y de '
const HORAS_CERRADO = 'cerrado'


function esTramoCerrado(horas: string): boolean {
  return horas.toLowerCase() === HORAS_CERRADO
}


function textoTramo(tramo: TramoHorario): string {
  const dias = tramo.dias.toLowerCase()
  const horas = tramo.horas.toLowerCase()
  if (esTramoCerrado(horas)) {
    return `${dias} ${horas}`
  }
  return `de ${dias} de ${horas.split(CONECTOR_TRAMOS_SEPARADOS).join(CONECTOR_TRAMOS_SEPARADOS_CON_DE)}`
}


export function textoHorario(horario: readonly TramoHorario[]): string {
  return `El horario es ${horario.map(textoTramo).join(', ')}.`
}


export function textoCita(telefonoClinica: string, telefonoMovil: string): string {
  return `Puedes pedir cita llamando al ${telefonoClinica} o al ${telefonoMovil}.`
}

const SEPARADOR_LISTA = ', '
const CONECTOR_ULTIMO_ELEMENTO = ' y '


function enumerar(elementos: readonly string[]): string {
  if (elementos.length <= 1) {
    return elementos.join('')
  }
  const ultimo = elementos[elementos.length - 1]
  const resto = elementos.slice(0, -1)
  return `${resto.join(SEPARADOR_LISTA)}${CONECTOR_ULTIMO_ELEMENTO}${ultimo}`
}

interface BloqueServicioFaq {
  readonly titulo: string
}


export function textoServicios(servicios: readonly BloqueServicioFaq[]): string {
  return `Ofrecemos ${enumerar(servicios.map((bloque) => bloque.titulo))}.`
}


export function textoUrgencias(telefonoUrgencias: string): string {
  return `Si tu animal necesita atención fuera del horario de la clínica, llama al ${telefonoUrgencias}.`
}


export const RESPUESTA_DIVULGATIVA_VACUNACION =
  'La pauta de vacunación depende de la edad, la especie y el estilo de vida de cada animal: lo habitual es empezar de cachorro o gatito y repetir con refuerzos periódicos a lo largo de su vida. Consulta con tu veterinario para ajustarla al caso concreto de tu mascota.'

interface CatalogoFaqInput {
  readonly horario: readonly TramoHorario[]
  readonly telefonoClinica: string
  readonly telefonoMovil: string
  readonly telefonoUrgencias: string
  readonly servicios: readonly BloqueServicioFaq[]
}


export function construirCatalogoFaq({
  horario,
  telefonoClinica,
  telefonoMovil,
  telefonoUrgencias,
  servicios,
}: CatalogoFaqInput): readonly EntradaFaq[] {
  return [
    { pregunta: '¿Qué horario tiene la clínica?', respuesta: textoHorario(horario) },
    { pregunta: '¿Cómo pido cita?', respuesta: textoCita(telefonoClinica, telefonoMovil) },
    { pregunta: '¿Qué servicios ofrecéis?', respuesta: textoServicios(servicios) },
    { pregunta: '¿Qué hago si mi animal necesita atención fuera del horario?', respuesta: textoUrgencias(telefonoUrgencias) },
    { pregunta: '¿Cada cuánto hay que vacunar a un perro o a un gato?', respuesta: RESPUESTA_DIVULGATIVA_VACUNACION },
  ]
}


export function entradasValidas(catalogo: readonly EntradaFaq[]): EntradaFaq[] {
  return catalogo.filter((entrada) => entrada.pregunta.length > 0 && entrada.respuesta.length > 0)
}


export function siguienteIndiceAbierto(actual: number | null, pulsado: number): number | null {
  return actual === pulsado ? null : pulsado
}


export function segmentosDeRespuesta(texto: string, enlaces: readonly EnlaceTelefono[]): ReadonlyArray<string | EnlaceTelefono> {
  for (const enlace of enlaces) {
    const posicion = texto.indexOf(enlace.textoVisible)
    if (posicion === -1) {
      continue
    }
    const antes = texto.slice(0, posicion)
    const despues = texto.slice(posicion + enlace.textoVisible.length)
    const restantes = enlaces.filter((candidato) => candidato !== enlace)
    return [...(antes ? [antes] : []), enlace, ...segmentosDeRespuesta(despues, restantes)]
  }
  return texto ? [texto] : []
}


export function enlacesDeContacto(telefonoClinica: string, telefonoMovil: string, telefonoUrgencias: string): readonly EnlaceTelefono[] {
  return [construirEnlaceTelefono(telefonoClinica), construirEnlaceTelefono(telefonoMovil), construirEnlaceTelefono(telefonoUrgencias)]
}
