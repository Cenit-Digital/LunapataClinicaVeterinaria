import React from 'react'
import { MAPA_ESTATICO } from '../data/mapa'
import { hrefDeDestino } from '../lib/hrefDeDestino'
import { datosNegocio } from '../lib/site'
import {
  construirEnlaceTelefono,
  describirMapa,
  posicionDelPin,
  titularDeContacto,
  type TramoHorario,
} from './InformacionContacto-logica'
import styles from './InformacionContacto.module.scss'


const INTRODUCCION_DE_CONTACTO =
  'Aquí tienes la dirección, los teléfonos y el horario de la clínica, y un formulario para escribirnos.'


export function CabeceraDeContacto(): React.JSX.Element {
  return (
    <div className={styles.cabecera} data-contacto-cabecera>
      <h2>{titularDeContacto(datosNegocio.direccion.localidad)}</h2>
      <p>{INTRODUCCION_DE_CONTACTO}</p>
    </div>
  )
}


const ROTULO_DIRECCION = 'Dirección'
const ROTULO_TELEFONOS = 'Teléfonos'
const ROTULO_HORARIO = 'Horario'

interface InformacionContactoProps {
  
  telefonoClinica?: string
  
  horario?: readonly TramoHorario[]
  
  direccion?: readonly [string, string] | null
}


export function InformacionContacto({
  telefonoClinica = datosNegocio.telefonoClinica.textoVisible,
  horario = datosNegocio.horario,
  direccion = datosNegocio.direccion.lineas,
}: InformacionContactoProps = {}): React.JSX.Element {
  const enlacesTelefono = [
    construirEnlaceTelefono(telefonoClinica),
    construirEnlaceTelefono(datosNegocio.telefonoMovil.textoVisible),
  ]
  const pin = posicionDelPin(datosNegocio.coordenadas, MAPA_ESTATICO.encuadre)
  const descripcionDelMapa = describirMapa(datosNegocio.identidad.nombreComercial, datosNegocio.direccion.unaLinea)

  return (
    <section aria-label="Información de contacto" className={styles.informacionContacto}>
      {}
      <div data-tarjeta-de="datos">
        {direccion !== null && (
          <>
            {}
            <div className={styles.mapa} data-mapa-de-contacto>
              <img
                src={hrefDeDestino(MAPA_ESTATICO.ruta)}
                alt={descripcionDelMapa}
                width={MAPA_ESTATICO.encuadre.ancho}
                height={MAPA_ESTATICO.encuadre.alto}
                loading="lazy"
                decoding="async"
              />
              <span className={styles.pin} aria-hidden="true" style={{ left: `${pin.x}%`, top: `${pin.y}%` }} />
            </div>
            {}
            <p className={styles.atribucion}>
              <a href={MAPA_ESTATICO.urlDeLicencia}>{MAPA_ESTATICO.atribucion}</a>
            </p>
          </>
        )}
        <div className={styles.bloques}>
          {direccion !== null && (
            <fieldset aria-label="Dirección">
              <legend>{ROTULO_DIRECCION}</legend>
              <p>{direccion[0]}</p>
              <p>{direccion[1]}</p>
            </fieldset>
          )}
          <fieldset aria-label="Teléfonos">
            <legend>{ROTULO_TELEFONOS}</legend>
            {enlacesTelefono.map((enlace) => (
              <a key={enlace.href} href={enlace.href}>
                {enlace.textoVisible}
              </a>
            ))}
          </fieldset>
          {horario.length > 0 && (
            <fieldset aria-label="Horario">
              <legend>{ROTULO_HORARIO}</legend>
              <dl>
                {horario.map((tramo) => (
                  <div key={tramo.dias}>
                    <dt>{tramo.dias}</dt>
                    <dd>{tramo.horas}</dd>
                  </div>
                ))}
              </dl>
            </fieldset>
          )}
        </div>
      </div>
    </section>
  )
}
