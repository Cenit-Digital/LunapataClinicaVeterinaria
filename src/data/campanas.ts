
import { SERVICIOS } from './servicios'

export interface CampanaDemo {
  readonly titulo: string
  readonly imagen?: string
  
  readonly precio?: string
  
  readonly vigencia?: string
  
  readonly id?: string
  
  readonly bloque?: string
  
  readonly puntos?: readonly string[]
  
  readonly plazas?: string
  
  readonly duracion?: string
}


function puntosDelBloque(bloque: string): readonly string[] {
  const encontrado = SERVICIOS.find((candidato) => candidato.titulo === bloque)
  if (encontrado === undefined) {
    throw new Error(`No existe el bloque de servicios "${bloque}" en SERVICIOS`)
  }
  return encontrado.puntos
}

const BLOQUE_MEDICINA_GENERAL = 'Medicina general'
const BLOQUE_ESPECIALIDADES = 'Especialidades'

export const CAMPANAS_DEMO: readonly CampanaDemo[] = [
  {
    id: 'vacunaciones',
    titulo: 'Vacunaciones',
    imagen: '/img/campanas/vacunaciones.webp',
    bloque: BLOQUE_MEDICINA_GENERAL,
    puntos: puntosDelBloque(BLOQUE_MEDICINA_GENERAL),
  },
  {
    id: 'chequeo',
    titulo: 'Chequeo',
    imagen: '/img/campanas/chequeo.webp',
    bloque: BLOQUE_MEDICINA_GENERAL,
    puntos: puntosDelBloque(BLOQUE_MEDICINA_GENERAL),
  },
  {
    id: 'odontologia',
    titulo: 'Odontología',
    imagen: '/img/campanas/odontologia.webp',
    bloque: BLOQUE_ESPECIALIDADES,
    puntos: puntosDelBloque(BLOQUE_ESPECIALIDADES),
  },
  {
    id: 'desparasitacion',
    titulo: 'Desparasitación',
    imagen: '/img/galeria/nala-y-coco.webp',
    bloque: BLOQUE_MEDICINA_GENERAL,
    puntos: puntosDelBloque(BLOQUE_MEDICINA_GENERAL),
  },
  {
    id: 'microchip',
    titulo: 'Microchip',
    imagen: '/img/galeria/milo.webp',
    bloque: BLOQUE_MEDICINA_GENERAL,
    puntos: puntosDelBloque(BLOQUE_MEDICINA_GENERAL),
  },
  {
    id: 'preventiva',
    titulo: 'Medicina preventiva',
    imagen: '/img/servicios/medicina-general.webp',
    bloque: BLOQUE_MEDICINA_GENERAL,
    puntos: puntosDelBloque(BLOQUE_MEDICINA_GENERAL),
  },
] as const satisfies readonly CampanaDemo[]
