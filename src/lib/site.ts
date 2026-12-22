

import { enlaceLlamada, enlaceMensajeria } from './telefono'

const TELEFONO_CLINICA = '910 000 000'
const TELEFONO_MOVIL = '600 000 000'
const TELEFONO_URGENCIAS = '900 000 000'
const ROTULO_URGENCIAS = 'Urgencias fuera de horario'

interface Telefono {
  rotulo?: string
  textoVisible: string
  enlaceLlamada: string
}

function crearTelefono(textoVisible: string, rotulo?: string): Telefono {
  return { ...(rotulo !== undefined && { rotulo }), textoVisible, enlaceLlamada: enlaceLlamada(textoVisible) }
}

interface TramoHorario {
  dias: string
  horas: string
}


const HORARIO: readonly TramoHorario[] = [
  { dias: 'Lunes a viernes', horas: '11:00 a 14:00 y 16:30 a 20:00' },
  { dias: 'Sábados', horas: '11:00 a 14:00' },
  { dias: 'Domingos', horas: 'Cerrado' },
]

const SEPARADOR_UNA_LINEA = ', '

interface DireccionEstructurada {
  readonly calle: string
  readonly codigoPostal: string
  readonly localidad: string
  readonly region: string
}


function crearDireccion(estructurada: DireccionEstructurada): DireccionEstructurada & {
  lineas: readonly [string, string]
  unaLinea: string
} {
  const segundaLinea = `${estructurada.codigoPostal} ${estructurada.localidad}, ${estructurada.region}`
  const lineas = [estructurada.calle, segundaLinea] as const
  return { ...estructurada, lineas, unaLinea: lineas.join(SEPARADOR_UNA_LINEA) }
}

const LOCALIDAD = 'Villaluna'
const PROVINCIA = 'Madrid'

const DIRECCION = crearDireccion({
  calle: 'Calle de la Luna, 1',
  codigoPostal: '28000',
  localidad: LOCALIDAD,
  region: PROVINCIA,
})


const COORDENADAS = { latitud: 40.0000000, longitud: -4.0000000 }

const NOMBRE_COMERCIAL = 'Lunapata'
const DESCRIPTOR = 'Centro integral veterinario'


const IDENTIDAD = {
  nombreComercial: NOMBRE_COMERCIAL,
  descriptor: DESCRIPTOR,
  descriptorConLocalidad: `${DESCRIPTOR} en ${LOCALIDAD}, ${PROVINCIA}.`,
}

export const datosNegocio = {
  telefonoClinica: crearTelefono(TELEFONO_CLINICA),
  telefonoMovil: {
    ...crearTelefono(TELEFONO_MOVIL),
    enlaceMensajeria: (texto?: string) => enlaceMensajeria(TELEFONO_MOVIL, texto),
  },
  telefonoUrgencias: crearTelefono(TELEFONO_URGENCIAS, ROTULO_URGENCIAS),
  horario: HORARIO,
  
  email: undefined as string | undefined,
  
  redesSociales: [] as readonly string[],
  direccion: DIRECCION,
  
  coordenadas: COORDENADAS,
  identidad: IDENTIDAD,
}
