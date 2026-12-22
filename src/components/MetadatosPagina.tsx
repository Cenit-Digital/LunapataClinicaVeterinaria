import { useEffect } from 'react'
import { hrefDeDestino } from '../lib/hrefDeDestino'
import type { MetadatosPagina as DatosMetadatosPagina } from '../lib/seo-logica'


const LOCALE_OPEN_GRAPH = 'es_ES'
const TIPO_OPEN_GRAPH = 'website'

const DOMINIO_SITIO = 'https://lunapata.cenitdigital.es'

const RUTA_IMAGEN_OPEN_GRAPH = '/img/og/lunapata.png'
const IMAGEN_OPEN_GRAPH = `${DOMINIO_SITIO}${hrefDeDestino(RUTA_IMAGEN_OPEN_GRAPH)}`

const ID_SCRIPT_DATOS_ESTRUCTURADOS = 'datos-estructurados-pagina'


function fijarMeta(atributo: 'name' | 'property', valor: string, contenido: string): void {
  let etiqueta = document.head.querySelector<HTMLMetaElement>(`meta[${atributo}="${valor}"]`)
  if (etiqueta === null) {
    etiqueta = document.createElement('meta')
    etiqueta.setAttribute(atributo, valor)
    document.head.appendChild(etiqueta)
  }
  etiqueta.setAttribute('content', contenido)
}


function fijarDatosEstructurados(datosEstructurados: Record<string, unknown>): void {
  let script = document.getElementById(ID_SCRIPT_DATOS_ESTRUCTURADOS)
  if (script === null) {
    script = document.createElement('script')
    script.id = ID_SCRIPT_DATOS_ESTRUCTURADOS
    script.setAttribute('type', 'application/ld+json')
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(datosEstructurados)
}

interface MetadatosPaginaProps {
  
  readonly metadatos: DatosMetadatosPagina
  
  readonly datosEstructurados: Record<string, unknown>
}


export function MetadatosPagina({ metadatos, datosEstructurados }: MetadatosPaginaProps): null {
  useEffect(() => {
    document.title = metadatos.titulo
    fijarMeta('name', 'description', metadatos.descripcion)
    fijarMeta('property', 'og:title', metadatos.titulo)
    fijarMeta('property', 'og:type', TIPO_OPEN_GRAPH)
    fijarMeta('property', 'og:image', IMAGEN_OPEN_GRAPH)
    fijarMeta('property', 'og:url', window.location.href)
    fijarMeta('property', 'og:locale', LOCALE_OPEN_GRAPH)
    fijarDatosEstructurados(datosEstructurados)
  }, [metadatos, datosEstructurados])

  return null
}
