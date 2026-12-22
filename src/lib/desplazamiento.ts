import { prefiereMenosMovimiento } from '../components/Galeria-logica'


export type ComportamientoDesplazamiento = 'auto' | 'smooth'

export function decidirComportamientoDesplazamiento(
  consultarMedios: typeof window.matchMedia | undefined,
): ComportamientoDesplazamiento {
  return prefiereMenosMovimiento(consultarMedios) ? 'auto' : 'smooth'
}
