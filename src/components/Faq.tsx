import React, { useState } from 'react'
import { SERVICIOS } from '../data/servicios'
import { datosNegocio } from '../lib/site'
import {
  construirCatalogoFaq,
  enlacesDeContacto,
  entradasValidas,
  segmentosDeRespuesta,
  siguienteIndiceAbierto,
  type EntradaFaq,
} from './Faq-logica'
import type { EnlaceTelefono } from './InformacionContacto-logica'
import styles from './Faq.module.scss'


function idRegion(indice: number): string {
  return `faq-respuesta-${indice}`
}

interface RespuestaFaqProps {
  entrada: EntradaFaq
  indice: number
  enlaces: readonly EnlaceTelefono[]
}


function RespuestaFaq({ entrada, indice, enlaces }: RespuestaFaqProps): React.JSX.Element {
  return (
    <section id={idRegion(indice)} aria-label={entrada.pregunta}>
      {segmentosDeRespuesta(entrada.respuesta, enlaces).map((segmento) =>
        typeof segmento === 'string' ? (
          segmento
        ) : (
          <a key={segmento.href} href={segmento.href}>
            {segmento.textoVisible}
          </a>
        ),
      )}
    </section>
  )
}

interface FaqProps {
  
  catalogo?: readonly EntradaFaq[]
  
  telefonoUrgencias?: string
}


export function Faq({
  catalogo,
  telefonoUrgencias = datosNegocio.telefonoUrgencias.textoVisible,
}: FaqProps = {}): React.JSX.Element | null {
  const [indiceAbierto, setIndiceAbierto] = useState<number | null>(null)
  const catalogoCompleto =
    catalogo ??
    construirCatalogoFaq({
      horario: datosNegocio.horario,
      telefonoClinica: datosNegocio.telefonoClinica.textoVisible,
      telefonoMovil: datosNegocio.telefonoMovil.textoVisible,
      telefonoUrgencias,
      servicios: SERVICIOS,
    })
  const enlaces = enlacesDeContacto(
    datosNegocio.telefonoClinica.textoVisible,
    datosNegocio.telefonoMovil.textoVisible,
    telefonoUrgencias,
  )
  const validas = entradasValidas(catalogoCompleto)

  if (validas.length === 0) {
    return null
  }

  return (
    <section aria-label="Preguntas frecuentes" className={styles.faq} data-contenedor-principal>
      <div className={styles.cabecera} data-faq-cabecera>
        <h2>Preguntas frecuentes</h2>
      </div>
      <div className={styles.lista} data-faq-lista>
        {validas.map((entrada, indice) => {
          const abierto = indiceAbierto === indice
          return (
            <React.Fragment key={entrada.pregunta}>
              <button
                type="button"
                aria-label={entrada.pregunta}
                aria-expanded={abierto}
                aria-controls={idRegion(indice)}
                onClick={() => setIndiceAbierto((actual) => siguienteIndiceAbierto(actual, indice))}
              >
                {entrada.pregunta}
              </button>
              {abierto && <RespuestaFaq entrada={entrada} indice={indice} enlaces={enlaces} />}
            </React.Fragment>
          )
        })}
      </div>
    </section>
  )
}
