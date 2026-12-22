import type { Profesional } from '../data/equipo'




export function rotuloBoton(abierto: boolean, nombre: string): string {
  if (abierto) {
    return `Ocultar la formación de ${nombre}`
  }
  return `Ver la formación de ${nombre}`
}


export function tieneFormacion(formacion: string | undefined): boolean {
  return formacion !== undefined
}


const PALABRAS_QUE_APORTAN_INICIAL = 2


export function inicialesDe(nombre: string): string {
  return nombre
    .trim()
    .split(/\s+/)
    .slice(0, PALABRAS_QUE_APORTAN_INICIAL)
    .map((palabra) => palabra[0])
    .join('')
}


export function profesionalesValidos(listado: readonly Profesional[]): Profesional[] {
  return listado.filter((profesional) => profesional.nombre.length > 0)
}


export function hayFormacionPublicada(listado: readonly Profesional[]): boolean {
  return listado.some((profesional) => tieneFormacion(profesional.formacion))
}


const RECUENTOS_EN_LETRA: readonly string[] = ['Un', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve']


export function recuentoEnLetra(recuento: number): string {
  return RECUENTOS_EN_LETRA[recuento - 1] ?? String(recuento)
}

const PISTA_DE_FORMACION = ' Pulsa el + para ver la formación publicada.'


export function resumenDelEquipo(recuento: number, hayFormacion: boolean, nombreComercial: string): string {
  if (recuento === 0) {
    return ''
  }
  const sujeto = recuento === 1 ? 'Un profesional' : `${recuentoEnLetra(recuento)} profesionales`
  const frase = `${sujeto} en el equipo de ${nombreComercial}.`
  return hayFormacion ? frase + PISTA_DE_FORMACION : frase
}


export function especialidadesVisibles(especialidades: readonly string[] | undefined): string[] {
  return (especialidades ?? []).map((especialidad) => especialidad.trim()).filter((especialidad) => especialidad.length > 0)
}
