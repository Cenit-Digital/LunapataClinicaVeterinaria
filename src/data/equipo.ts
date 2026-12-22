
export interface Profesional {
  readonly nombre: string
  readonly rol: string
  readonly formacion?: string
  
  readonly especialidades?: readonly string[]
}

export const EQUIPO: readonly Profesional[] = [
  { nombre: 'Elena Robles', especialidades: ['Medicina interna', 'Análisis'], rol: 'Directora veterinaria', formacion: 'Medicina interna' },
  { nombre: 'Diego Salas', especialidades: ['Cirugía', 'Anestesia'], rol: 'Cirujano jefe', formacion: 'Cirugía de tejidos blandos' },
  { nombre: 'Marta Vidal', especialidades: ['Diagnóstico de imagen'], rol: 'Veterinaria', formacion: 'Diagnóstico de imagen' },
  { nombre: 'Hugo Ferrer', especialidades: ['Medicina general', 'Odontología'], rol: 'Veterinario', formacion: 'Medicina preventiva' },
  { nombre: 'Lucía Prado', rol: 'Auxiliar' },
  { nombre: 'Iván Castro', rol: 'Auxiliar' },
] as const satisfies readonly Profesional[]
