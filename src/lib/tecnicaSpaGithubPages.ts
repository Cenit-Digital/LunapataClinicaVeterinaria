


export const SEGMENTOS_DE_SUBPATH_A_CONSERVAR = 1

export interface RutaCompleta {
  
  readonly pathname: string
  
  readonly search: string
  
  readonly hash: string
}

const SEPARADOR_DE_SEGMENTOS = '/'
const PREFIJO_DE_QUERY_CODIFICADA = '?/'
const MARCADOR_DE_AMPERSAND = '~and~'
const PATRON_AMPERSAND_LITERAL = /&/g
const PATRON_MARCADOR_DE_AMPERSAND = /~and~/g


function escaparAmpersands(texto: string): string {
  return texto.replace(PATRON_AMPERSAND_LITERAL, MARCADOR_DE_AMPERSAND)
}


function restaurarAmpersands(texto: string): string {
  return texto.replace(PATRON_MARCADOR_DE_AMPERSAND, '&')
}


export function codificarRedireccion404(ruta: RutaCompleta): RutaCompleta {
  const segmentos = ruta.pathname.split(SEPARADOR_DE_SEGMENTOS)
  const prefijoConservado = segmentos.slice(0, 1 + SEGMENTOS_DE_SUBPATH_A_CONSERVAR).join(SEPARADOR_DE_SEGMENTOS)
  const restoDeRuta = escaparAmpersands(
    ruta.pathname.slice(1).split(SEPARADOR_DE_SEGMENTOS).slice(SEGMENTOS_DE_SUBPATH_A_CONSERVAR).join(SEPARADOR_DE_SEGMENTOS),
  )
  const queryOriginalCodificada = ruta.search === '' ? '' : `&${escaparAmpersands(ruta.search.slice(1))}`

  return {
    pathname: `${prefijoConservado}${SEPARADOR_DE_SEGMENTOS}`,
    search: `${PREFIJO_DE_QUERY_CODIFICADA}${restoDeRuta}${queryOriginalCodificada}`,
    hash: ruta.hash,
  }
}


export function decodificarRedireccion404(ruta: RutaCompleta): RutaCompleta {
  if (ruta.search[1] !== '/') {
    return ruta
  }

  const rutaDecodificada = ruta.search
    .slice(1)
    .split('&')
    .map((segmento) => restaurarAmpersands(segmento))
    .join('?')
  const urlReconstruida = new URL(`${ruta.pathname.slice(0, -1)}${rutaDecodificada}${ruta.hash}`, 'http://localhost')

  return {
    pathname: urlReconstruida.pathname,
    search: urlReconstruida.search,
    hash: urlReconstruida.hash,
  }
}
