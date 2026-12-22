import React from 'react'
import { PAGINAS_LEGALES, type PaginaLegal } from '../data/paginasLegales'
import { ENLACES_CLINICA, ENLACES_CONTENIDO, type EnlacePieDePagina } from '../data/pieDePaginaEnlaces'
import { hrefDeDestino } from '../lib/hrefDeDestino'
import { datosNegocio } from '../lib/site'
import { construirEnlacesContacto, construirEnlacesLegales, textoCopyright } from './PieDePagina-logica'
import styles from './PieDePagina.module.scss'


const SRC_LOGO = '/img/logo-lunapata.webp'

interface ColumnaEnlacesProps {
  titulo: string
  enlaces: readonly EnlacePieDePagina[]
}


function resolverDestinos(enlaces: readonly EnlacePieDePagina[]): readonly EnlacePieDePagina[] {
  return enlaces.map((enlace) => ({ ...enlace, destino: hrefDeDestino(enlace.destino) }))
}


function ColumnaEnlaces({ titulo, enlaces }: ColumnaEnlacesProps): React.JSX.Element {
  return (
    <div className={styles.columna} data-pie-columna>
      <h3>{titulo}</h3>
      <ul>
        {enlaces.map((enlace) => (
          <li key={enlace.nombre}>
            <a href={enlace.destino}>{enlace.nombre}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

interface PieDePaginaProps {
  
  paginasLegales?: readonly PaginaLegal[]
  
  fecha?: Date
  
  telefonoClinica?: string
}


export function PieDePagina({
  paginasLegales = PAGINAS_LEGALES,
  fecha,
  telefonoClinica = datosNegocio.telefonoClinica.textoVisible,
}: PieDePaginaProps = {}): React.JSX.Element {
  const enlacesContacto = construirEnlacesContacto({
    telefonoClinica,
    telefonoMovil: datosNegocio.telefonoMovil.textoVisible,
  })
  const enlacesLegales = construirEnlacesLegales(paginasLegales)
  const copyright = textoCopyright(fecha ?? new Date(), datosNegocio.identidad.nombreComercial)

  return (
    <footer className={styles.pie}>
      <div className={styles.interior} data-contenedor-principal>
        <div className={styles.superior} data-pie-superior>
          <div className={styles.marca} data-pie-marca>
            <div className={styles.cabeceraMarca} data-pie-marca-cabecera>
              {}
              <img src={hrefDeDestino(SRC_LOGO)} alt="" width={201} height={201} loading="lazy" decoding="async" />
              <p>{datosNegocio.identidad.nombreComercial}</p>
            </div>
            <p>{datosNegocio.identidad.descriptorConLocalidad}</p>
          </div>
          <ColumnaEnlaces titulo="Clínica" enlaces={resolverDestinos(ENLACES_CLINICA)} />
          <ColumnaEnlaces titulo="Contenido" enlaces={resolverDestinos(ENLACES_CONTENIDO)} />
          <ColumnaEnlaces titulo="Contacto" enlaces={enlacesContacto} />
        </div>
        <div className={styles.barraInferior} data-pie-barra-legal>
          <p>{copyright}</p>
          <ul aria-label="Enlaces legales">
            {enlacesLegales.map((enlace) => (
              <li key={enlace.destino}>
                <a href={enlace.destino} target="_blank" rel="noopener noreferrer" aria-label={enlace.nombreAccesible}>
                  {enlace.nombreVisible}
                  <span className={styles.soloLectores}> (se abre en una ventana nueva)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
