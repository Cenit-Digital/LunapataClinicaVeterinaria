

export interface CamposFormulario {
  readonly nombre: string
  readonly telefono: string
  readonly email: string
  readonly aceptaAvisoLegal: boolean
}

export interface ValidezCampos {
  readonly nombreInvalido: boolean
  readonly telefonoInvalido: boolean
  readonly emailInvalido: boolean
  readonly avisoLegalInvalido: boolean
}


function esTextoVacio(valor: string): boolean {
  return valor.trim().length === 0
}


const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function emailTieneFormatoValido(valor: string): boolean {
  return PATRON_EMAIL.test(valor)
}


export function validarCampos(campos: CamposFormulario): ValidezCampos {
  return {
    nombreInvalido: esTextoVacio(campos.nombre),
    telefonoInvalido: esTextoVacio(campos.telefono),
    emailInvalido: esTextoVacio(campos.email) || !emailTieneFormatoValido(campos.email),
    avisoLegalInvalido: !campos.aceptaAvisoLegal,
  }
}


export function formularioEsValido(validez: ValidezCampos): boolean {
  return !validez.nombreInvalido && !validez.telefonoInvalido && !validez.emailInvalido && !validez.avisoLegalInvalido
}
