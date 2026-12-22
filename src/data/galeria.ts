
export interface EntradaGaleria {
  readonly nombre: string
  readonly pie: string
  readonly src: string
}

export const GALERIA: readonly EntradaGaleria[] = [
  { nombre: 'Nala y Coco', pie: 'Primera vacunación', src: '/img/galeria/nala-y-coco.webp' },
  { nombre: 'Bruno', pie: 'Alta tras cirugía de rodilla', src: '/img/galeria/bruno.webp' },
  { nombre: 'Luna', pie: 'Revisión anual', src: '/img/galeria/luna.webp' },
  { nombre: 'Toby', pie: 'Chequeo geriátrico', src: '/img/galeria/toby.webp' },
  { nombre: 'Milo', pie: 'Cita de esterilización', src: '/img/galeria/milo.webp' },
  { nombre: 'Kira', pie: 'Curas tras una intervención', src: '/img/galeria/kira.webp' },
] as const satisfies readonly EntradaGaleria[]
