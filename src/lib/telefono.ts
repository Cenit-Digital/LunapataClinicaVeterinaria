

const PREFIJO_INTERNACIONAL_ESPANOL = '+34'
const LONGITUD_NUMERO_NACIONAL = 9
const PATRON_NUMERO_NACIONAL = /^\d{9}$/


function sinEspacios(valor: string): string {
  return valor.replace(/\s+/g, '')
}

function errorTelefonoNoValido(valorOriginal: string, motivo: string): Error {
  return new Error(`Teléfono no válido: "${valorOriginal}" ${motivo}`)
}


export function normalizarTelefono(valor: string): string {
  const compacto = sinEspacios(valor)

  if (compacto === '') {
    throw errorTelefonoNoValido(valor, 'está vacío')
  }

  const digitos = compacto.startsWith(PREFIJO_INTERNACIONAL_ESPANOL)
    ? compacto.slice(PREFIJO_INTERNACIONAL_ESPANOL.length)
    : compacto

  if (!PATRON_NUMERO_NACIONAL.test(digitos)) {
    throw errorTelefonoNoValido(valor, `no tiene ${LONGITUD_NUMERO_NACIONAL} dígitos`)
  }

  return PREFIJO_INTERNACIONAL_ESPANOL + digitos
}


// Demostración: los números son inventados, así que ningún enlace marca ni abre WhatsApp.
export function enlaceLlamada(valor: string): string {
  normalizarTelefono(valor)
  return '#contacto'
}

export function enlaceMensajeria(valor: string, _texto?: string): string {
  normalizarTelefono(valor)
  return '#contacto'
}
