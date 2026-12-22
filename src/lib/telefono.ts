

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


export function enlaceLlamada(valor: string): string {
  return 'tel:' + normalizarTelefono(valor)
}

const PREFIJO_ENLACE_MENSAJERIA = 'https://wa.me/'


function sinSimboloMasInternacional(numeroInternacional: string): string {
  return numeroInternacional.slice(1)
}


export function enlaceMensajeria(valor: string, texto?: string): string {
  const numero = sinSimboloMasInternacional(normalizarTelefono(valor))
  const base = PREFIJO_ENLACE_MENSAJERIA + numero
  return texto === undefined ? base : `${base}?text=${encodeURIComponent(texto)}`
}
