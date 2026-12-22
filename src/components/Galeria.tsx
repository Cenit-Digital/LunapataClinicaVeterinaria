import React, { useEffect, useRef } from 'react'
import { GALERIA, type EntradaGaleria } from '../data/galeria'
import { hrefDeDestino } from '../lib/hrefDeDestino'
import {
  calcularSolicitudDeDesplazamiento,
  entradasValidas,
  prefiereMenosMovimiento,
  type Sentido,
} from './Galeria-logica'
import styles from './Galeria.module.scss'

interface GaleriaProps {
  
  catalogo?: readonly EntradaGaleria[]
}


const TRAZO_DE_FLECHA: Readonly<Record<Sentido, string>> = {
  anterior: 'M13 8H3m4-4-4 4 4 4',
  siguiente: 'M3 8h10M9 4l4 4-4 4',
}


function Flecha({ sentido }: { sentido: Sentido }): React.JSX.Element {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={TRAZO_DE_FLECHA[sentido]} />
    </svg>
  )
}


export function Galeria({ catalogo = GALERIA }: GaleriaProps = {}): React.JSX.Element | null {
  const pistaRef = useRef<HTMLDivElement>(null)
  const validas = entradasValidas(catalogo)
  const enPausaRef = useRef(false)
  useEffect(() => {
    const temporizador = window.setInterval(() => {
      const pista = pistaRef.current
      if (pista === null || enPausaRef.current || document.hidden || prefiereMenosMovimiento(window.matchMedia)) return
      const ancho = pista.querySelector('figure')?.getBoundingClientRect().width ?? 0
      const solicitud = calcularSolicitudDeDesplazamiento(ancho, 'siguiente', false)
      if (solicitud === null) return
      if (pista.scrollLeft + pista.clientWidth >= pista.scrollWidth - 4) pista.scrollTo({ left: 0, behavior: 'smooth' })
      else pista.scrollBy({ left: solicitud.distanciaPx, behavior: 'smooth' })
    }, 3500)
    return () => window.clearInterval(temporizador)
  }, [])
  if (validas.length === 0) {
    return null
  }

  function desplazar(sentido: Sentido): void {
    const pista = pistaRef.current
    if (pista === null) {
      return
    }
    const primeraTarjeta = pista.querySelector('figure')
    const anchoTarjetaPx = primeraTarjeta?.getBoundingClientRect().width ?? 0
    const solicitud = calcularSolicitudDeDesplazamiento(
      anchoTarjetaPx,
      sentido,
      prefiereMenosMovimiento(window.matchMedia),
    )
    if (solicitud === null) {
      return
    }
    pista.scrollBy({ left: solicitud.distanciaPx, behavior: solicitud.suave ? 'smooth' : 'auto' })
  }

  return (
    <section aria-label="Galería" aria-describedby="galeria-aviso-demostracion" data-galeria-contenido>
      {}
      <div className={styles.cabecera} data-contenedor-principal data-galeria-cabecera>
        <div className={styles.texto}>
          <h2>Galería</h2>
          <p id="galeria-aviso-demostracion" className={styles.aviso}>
            Contenido de demostración. Estas fotografías y sus pies son de ejemplo, no fotografías reales de pacientes
            de Lunapata: la clínica todavía no ha cedido fotografías propias ni el consentimiento de las familias
            fotografiadas.
          </p>
        </div>
        <div className={styles.controles} data-galeria-controles>
          <button type="button" aria-label="Foto anterior" onClick={() => desplazar('anterior')}>
            <Flecha sentido="anterior" />
          </button>
          <button type="button" aria-label="Foto siguiente" onClick={() => desplazar('siguiente')}>
            <Flecha sentido="siguiente" />
          </button>
        </div>
      </div>
      {}
      {}
      <div ref={pistaRef} role="group" aria-label="Fotografías de la galería" tabIndex={0} onPointerEnter={() => { enPausaRef.current = true }} onPointerLeave={() => { enPausaRef.current = false }} onFocus={() => { enPausaRef.current = true }} onBlur={() => { enPausaRef.current = false }} className={styles.pista}>
        {validas.map((entrada) => (
          <figure key={entrada.nombre}>
            <img src={hrefDeDestino(entrada.src)} alt={entrada.nombre} width={800} height={600} loading="lazy" decoding="async" />
            <figcaption>
              <span className={styles.nombre} data-galeria-nombre>
                {entrada.nombre}
              </span>
              <span className={styles.pie} data-galeria-pie>
                {entrada.pie}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
