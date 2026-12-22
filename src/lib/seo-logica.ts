

import { normalizarTelefono } from './telefono'


export interface MetadatosPagina {
  readonly clave: string
  readonly titulo: string
  readonly descripcion: string
}

export const METADATOS_INICIO: MetadatosPagina = {
  clave: 'inicio',
  titulo: 'Lunapata · Centro veterinario en Villaluna',
  descripcion:
    'Lunapata, tu centro veterinario en Villaluna (Madrid): consultas, cirugía, diagnóstico por imagen y mucho más.',
}

export const METADATOS_CAMPANAS: MetadatosPagina = {
  clave: 'campanas',
  titulo: 'Campañas de prevención · Lunapata',
  descripcion: 'Campañas de prevención veterinaria de Lunapata: revisiones, vacunación y chequeos periódicos.',
}

export const METADATOS_FICHA_CAMPANA: MetadatosPagina = {
  clave: 'fichaCampana',
  titulo: 'Ficha de campaña · Lunapata',
  descripcion: 'Ficha con el detalle completo de una campaña de salud de Lunapata.',
}

export const METADATOS_BLOG: MetadatosPagina = {
  clave: 'blog',
  titulo: 'Blog de Lunapata',
  descripcion: 'Blog veterinario de Lunapata: consejos de salud y cuidado para tu mascota.',
}

export const METADATOS_ARTICULO_BLOG: MetadatosPagina = {
  clave: 'articuloBlog',
  titulo: 'Artículo del blog · Lunapata',
  descripcion: 'Artículo del blog de Lunapata con información práctica sobre el cuidado de tu mascota.',
}

export const METADATOS_TIENDA: MetadatosPagina = {
  clave: 'tienda',
  titulo: 'Tienda de Lunapata',
  descripcion: 'Tienda de Lunapata con productos para el cuidado de tu mascota, pendiente de catálogo y precios.',
}


export const METADATOS_PAGINAS: readonly MetadatosPagina[] = [
  METADATOS_INICIO,
  METADATOS_CAMPANAS,
  METADATOS_FICHA_CAMPANA,
  METADATOS_BLOG,
  METADATOS_ARTICULO_BLOG,
  METADATOS_TIENDA,
]


export interface ResultadoValidacionMetadatos {
  readonly valida: boolean
  readonly mensaje?: string
}

function mensajeDescripcionDuplicada(descripcion: string, claveAnterior: string, claveActual: string): string {
  return `Descripción duplicada "${descripcion}" en las páginas "${claveAnterior}" y "${claveActual}".`
}


export function validarMetadatos(paginas: readonly MetadatosPagina[]): ResultadoValidacionMetadatos {
  const claveDePaginaPorDescripcion = new Map<string, string>()

  for (const pagina of paginas) {
    const claveAnterior = claveDePaginaPorDescripcion.get(pagina.descripcion)
    if (claveAnterior !== undefined) {
      return { valida: false, mensaje: mensajeDescripcionDuplicada(pagina.descripcion, claveAnterior, pagina.clave) }
    }
    claveDePaginaPorDescripcion.set(pagina.descripcion, pagina.clave)
  }

  return { valida: true }
}


export interface DireccionSeo {
  readonly calle: string
  readonly codigoPostal: string
  readonly localidad: string
  readonly region: string
}


export interface TramoHorarioSeo {
  readonly dias: string
  readonly horas: string
}


export interface DatosNegocioSeo {
  readonly nombreComercial: string
  readonly direccion: DireccionSeo
  readonly telefonoClinica: string
  readonly horario: readonly TramoHorarioSeo[]
  readonly email?: string | undefined
  readonly redesSociales: readonly string[]
  readonly coordenadas?: { readonly latitud?: number; readonly longitud?: number } | undefined
}

const CONTEXTO_SCHEMA_ORG = 'https://schema.org'
const TIPOS_SCHEMA: readonly string[] = ['VeterinaryCare', 'LocalBusiness']
const PAIS_ISO = 'ES'

function construirDireccionPostal(direccion: DireccionSeo): Record<string, unknown> {
  return {
    '@type': 'PostalAddress',
    streetAddress: direccion.calle,
    postalCode: direccion.codigoPostal,
    addressLocality: direccion.localidad,
    addressRegion: direccion.region,
    addressCountry: PAIS_ISO,
  }
}


const DIAS_SEMANA_POR_ETIQUETA: Readonly<Record<string, readonly string[]>> = {
  'Lunes a viernes': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  Sábados: ['Saturday'],
}


const PATRON_TRAMO_HORAS = /(\d{2}:\d{2}) a (\d{2}:\d{2})/g

function extraerTramosDeHoras(horas: string): ReadonlyArray<{ opens: string; closes: string }> {
  return Array.from(horas.matchAll(PATRON_TRAMO_HORAS), (coincidencia) => ({
    opens: coincidencia[1] as string,
    closes: coincidencia[2] as string,
  }))
}


function construirEspecificacionesHorario(horario: readonly TramoHorarioSeo[]): readonly Record<string, unknown>[] {
  return horario.flatMap((entrada) => {
    const diasSemana = DIAS_SEMANA_POR_ETIQUETA[entrada.dias]
    if (diasSemana === undefined) {
      return []
    }
    return extraerTramosDeHoras(entrada.horas).map((tramo) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [...diasSemana],
      opens: tramo.opens,
      closes: tramo.closes,
    }))
  })
}


export function construirDatosEstructurados(datos: DatosNegocioSeo): Record<string, unknown> {
  const especificacionesHorario = construirEspecificacionesHorario(datos.horario)

  return {
    '@context': CONTEXTO_SCHEMA_ORG,
    '@type': [...TIPOS_SCHEMA],
    name: datos.nombreComercial,
    address: construirDireccionPostal(datos.direccion),
    telephone: normalizarTelefono(datos.telefonoClinica),
    ...(especificacionesHorario.length > 0 && { openingHoursSpecification: especificacionesHorario }),
    ...(datos.email !== undefined && { email: datos.email }),
    ...(datos.redesSociales.length > 0 && { sameAs: [...datos.redesSociales] }),
  }
}
