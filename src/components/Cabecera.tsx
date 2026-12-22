import React, { useEffect, useId, useRef, useState } from 'react'
import { ENLACES_NAVEGACION, type EnlaceNavegacion } from '../data/navegacion'
import { decidirComportamientoDesplazamiento } from '../lib/desplazamiento'
import { hrefDeDestino } from '../lib/hrefDeDestino'
import { datosNegocio } from '../lib/site'
import { esAncla, esDestinoTienda, esMovil, esPaginaActual, posicionDeScrollParaAncla } from './Cabecera-logica'
import styles from './Cabecera.module.scss'

interface CabeceraProps {
  
  ancho: number
  
  enlaces?: readonly EnlaceNavegacion[]
  
  rutaActual?: string
}

interface ListaDeEnlacesProps {
  enlaces: readonly EnlaceNavegacion[]
  rutaActual: string
  
  alPulsar?: (destino: string, evento: React.MouseEvent<HTMLAnchorElement>) => void
}

const NINGUNA_RUTA_ACTUAL = ''


function ListaDeEnlaces({ enlaces, rutaActual, alPulsar }: ListaDeEnlacesProps): React.JSX.Element {
  return (
    <ul>
      {enlaces.map((enlace) => (
        <li key={enlace.destino}>
          <a
            href={hrefDeDestino(enlace.destino)}
            aria-current={esPaginaActual(enlace.destino, rutaActual) ? 'page' : undefined}
            data-enlace-tienda={esDestinoTienda(enlace.destino) ? '' : undefined}
            onClick={alPulsar && ((evento) => alPulsar(enlace.destino, evento))}
          >
            {enlace.nombre}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Cabecera({
  ancho,
  enlaces = ENLACES_NAVEGACION,
  rutaActual = NINGUNA_RUTA_ACTUAL,
}: CabeceraProps): React.JSX.Element {
  const movil = esMovil(ancho)
  const hayEnlaces = enlaces.length > 0
  const [abierto, setAbierto] = useState(false)
  const idPanel = useId()
  const refBotonMenu = useRef<HTMLButtonElement>(null)
  const refCabecera = useRef<HTMLElement>(null)

  
  function desplazarAAncla(destino: string, evento: React.MouseEvent<HTMLAnchorElement>): void {
    if (!esAncla(destino)) {
      return
    }
    const elementoDestino = document.querySelector(destino)
    if (elementoDestino === null) {
      return
    }
    evento.preventDefault()
    const alturaFijaReal = refCabecera.current?.getBoundingClientRect().bottom ?? 0
    const distanciaAlElemento = elementoDestino.getBoundingClientRect().top
    window.scrollTo({
      top: posicionDeScrollParaAncla(window.scrollY, distanciaAlElemento, alturaFijaReal),
      behavior: decidirComportamientoDesplazamiento(window.matchMedia),
    })
    window.history.pushState(null, '', destino)
  }

  
  useEffect(() => {
    if (!abierto) {
      return
    }
    function alPulsarTecla(evento: KeyboardEvent): void {
      if (evento.key === 'Escape') {
        setAbierto(false)
        refBotonMenu.current?.focus()
      }
    }
    document.addEventListener('keydown', alPulsarTecla)
    return () => document.removeEventListener('keydown', alPulsarTecla)
  }, [abierto])

  return (
    <header ref={refCabecera} className={styles.cabecera}>
      <div className={styles.interior} data-cabecera-interior>
        <a
          className={styles.marca}
          href="#inicio"
          aria-label={`${datosNegocio.identidad.nombreComercial}: ${datosNegocio.identidad.descriptor}`}
        >
          <img
            src={hrefDeDestino('/img/logo-lunapata.webp')}
            alt=""
            width={201}
            height={201}
            loading="eager"
            decoding="async"
          />
          <span>
            <strong>{datosNegocio.identidad.nombreComercial}</strong>
            <span>{datosNegocio.identidad.descriptor}</span>
          </span>
        </a>
        {hayEnlaces && !movil && (
          <nav aria-label="Navegación principal" className={styles.navPrincipal}>
            <ListaDeEnlaces enlaces={enlaces} rutaActual={rutaActual} alPulsar={desplazarAAncla} />
          </nav>
        )}
        {hayEnlaces && movil && (
          <button
            type="button"
            ref={refBotonMenu}
            className={styles.botonMenu}
            aria-label="Abrir menú"
            aria-expanded={abierto}
            aria-controls={idPanel}
            onClick={() => setAbierto((valorPrevio) => !valorPrevio)}
          >
            <span className={styles.textoSoloLectores}>Abrir menú</span>
            <span className={styles.lineasMenu} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        )}
        {hayEnlaces && movil && abierto && (
          <div id={idPanel} className={styles.panelMovil}>
            <ListaDeEnlaces
              enlaces={enlaces}
              rutaActual={rutaActual}
              alPulsar={(destino, evento) => {
                if (!esAncla(destino)) {
                  evento.preventDefault()
                  window.history.pushState(null, '', hrefDeDestino(destino))
                }
                setAbierto(false)
              }}
            />
          </div>
        )}
      </div>
    </header>
  )
}
