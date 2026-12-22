
export interface Profesional {
  readonly nombre: string
  readonly rol: string
  readonly formacion?: string
  
  readonly especialidades?: readonly string[]
}

export const EQUIPO: readonly Profesional[] = [
  { nombre: 'Elena Robles', rol: 'Directora veterinaria', formacion: 'Medicina interna' },
  { nombre: 'Diego Salas', rol: 'Cirujano jefe', formacion: 'Cirugía de tejidos blandos' },
  { nombre: 'Marta Vidal', rol: 'Veterinaria', formacion: 'Diagnóstico de imagen' },
  { nombre: 'Hugo Ferrer', rol: 'Veterinario', formacion: 'Medicina preventiva' },
  { nombre: 'Lucía Prado', rol: 'Auxiliar' },
  { nombre: 'Iván Castro', rol: 'Auxiliar' },
] as const satisfies readonly Profesional[]
