import { esAncla } from '../components/Cabecera-logica'


function sinBarraFinal(base: string): string {
  return base.endsWith('/') ? base.slice(0, -1) : base
}


export function hrefDeDestino(destino: string, base: string = import.meta.env.BASE_URL): string {
  if (esAncla(destino)) {
    return destino
  }
  return `${sinBarraFinal(base)}${destino}`
}
