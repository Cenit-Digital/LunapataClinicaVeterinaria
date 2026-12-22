


export interface EncuadreDeMapa {
  readonly zoom: number
  readonly teselaX: number
  readonly teselaY: number
  readonly recorteY: number
  readonly ancho: number
  readonly alto: number
}

export interface MapaEstatico {
  readonly ruta: string
  readonly encuadre: EncuadreDeMapa
  readonly atribucion: string
  readonly urlDeLicencia: string
}

export const MAPA_ESTATICO: MapaEstatico = {
  ruta: '/img/mapa/villaluna.webp',
  encuadre: { zoom: 16, teselaX: 32038, teselaY: 24809, recorteY: 150, ancho: 1024, alto: 520 },
  atribucion: 'Plano ilustrativo (dirección ficticia)',
  urlDeLicencia: 'https://lunapata.cenitdigital.es/',
}
