import type { ParDeContraste } from './contraste'


export const coloresDeMarca = {
  morado: '#77286B',
  lima: '#B4C718',
  verdeProfundo: '#48704B',
} as const

const BLANCO = '#FFFFFF'


export const catalogoDeContraste: readonly ParDeContraste[] = [
  { color: coloresDeMarca.morado, fondo: BLANCO, uso: 'texto normal' },
  { color: coloresDeMarca.verdeProfundo, fondo: BLANCO, uso: 'texto normal' },
  { color: coloresDeMarca.lima, fondo: coloresDeMarca.morado, uso: 'texto normal' },
  { color: coloresDeMarca.morado, fondo: BLANCO, uso: 'texto grande' },
  { color: coloresDeMarca.morado, fondo: BLANCO, uso: 'componente de interfaz o borde de foco' },
]
