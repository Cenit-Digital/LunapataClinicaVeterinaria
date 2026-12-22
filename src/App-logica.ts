import { esAncla } from './components/Cabecera-logica'
import { ENLACES_NAVEGACION, type EnlaceNavegacion } from './data/navegacion'


const RUTAS_YA_CON_PAGINA_PROPIA: ReadonlySet<string> = new Set(['/campanas', '/blog', '/tienda'])


export function derivarRutasDeSubpagina(
  enlaces: readonly EnlaceNavegacion[],
  rutasYaConPaginaPropia: ReadonlySet<string>,
): string[] {
  return enlaces
    .filter((enlace) => !esAncla(enlace.destino) && !rutasYaConPaginaPropia.has(enlace.destino))
    .map((enlace) => enlace.destino)
}


export const RUTAS_DE_SUBPAGINA = derivarRutasDeSubpagina(ENLACES_NAVEGACION, RUTAS_YA_CON_PAGINA_PROPIA)
