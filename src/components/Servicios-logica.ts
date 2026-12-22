


export function rotuloBoton(abierto: boolean): string {
  if (abierto) {
    return 'Ocultar detalle'
  }
  return 'Ver qué incluye'
}


export function puntosVisibles(puntos: readonly string[]): string[] {
  return puntos.filter((punto) => punto.trim().length > 0)
}



export function resumenDeServicio(puntos: readonly string[]): string {
  return puntosVisibles(puntos).slice(0, 2).join(' · ')
}

export function tieneDesglose(puntos: readonly string[]): boolean {
  return puntosVisibles(puntos).length > 0
}


export function nombreAccesibleBoton(rotulo: string, tituloBloque: string): string {
  return `${rotulo} de ${tituloBloque}`
}


export function categoriaDeServicio(tituloBloque: string): string {
  const palabras = tituloBloque.match(/\S+/)
  return palabras?.[0] ?? ''
}
