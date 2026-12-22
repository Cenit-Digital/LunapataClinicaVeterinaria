import { VARIANTES_REDISENO } from '../lib/diseno/contratoRedisenho'


export interface VariantePaleta {
  readonly id: string
  readonly nombre: string
}

export const VARIANTES_PALETA: readonly VariantePaleta[] = [
  { id: VARIANTES_REDISENO[0], nombre: 'Clínica' },
  { id: VARIANTES_REDISENO[1], nombre: 'Cálida' },
  { id: VARIANTES_REDISENO[2], nombre: 'Tech' },
  { id: VARIANTES_REDISENO[3], nombre: 'Eco' },
  { id: VARIANTES_REDISENO[4], nombre: 'Morado' },
] as const satisfies readonly VariantePaleta[]
