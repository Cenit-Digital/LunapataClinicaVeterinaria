import { construirDatosEstructurados } from './seo-logica'
import { datosNegocio } from './site'


export const DATOS_ESTRUCTURADOS_NEGOCIO: Record<string, unknown> = construirDatosEstructurados({
  nombreComercial: datosNegocio.identidad.nombreComercial,
  direccion: datosNegocio.direccion,
  telefonoClinica: datosNegocio.telefonoClinica.textoVisible,
  horario: datosNegocio.horario,
  email: datosNegocio.email,
  redesSociales: datosNegocio.redesSociales,
})
