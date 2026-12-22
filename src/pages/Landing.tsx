import React from 'react'
import { CampanasPortada } from '../components/CampanasPortada'
import { Equipo } from '../components/Equipo'
import { Faq } from '../components/Faq'
import { FormularioContacto } from '../components/FormularioContacto'
import { Galeria } from '../components/Galeria'
import { Hero } from '../components/Hero'
import { CabeceraDeContacto, InformacionContacto } from '../components/InformacionContacto'
import { MetadatosPagina } from '../components/MetadatosPagina'
import { ReservaChat } from '../components/ReservaChat'
import { Servicios } from '../components/Servicios'
import { DATOS_ESTRUCTURADOS_NEGOCIO } from '../lib/datosEstructuradosNegocio'
import { construirDatosEstructurados, METADATOS_INICIO } from '../lib/seo-logica'
import { datosNegocio } from '../lib/site'
import styles from './Landing.module.scss'

interface LandingProps {
  
  calleDireccion?: string
}


export function Landing({ calleDireccion = datosNegocio.direccion.calle }: LandingProps = {}): React.JSX.Element {
  const esLaCalleReal = calleDireccion === datosNegocio.direccion.calle
  const direccionVisible: readonly [string, string] = [calleDireccion, datosNegocio.direccion.lineas[1]]
  const datosEstructurados = esLaCalleReal
    ? DATOS_ESTRUCTURADOS_NEGOCIO
    : construirDatosEstructurados({
        nombreComercial: datosNegocio.identidad.nombreComercial,
        direccion: { ...datosNegocio.direccion, calle: calleDireccion },
        telefonoClinica: datosNegocio.telefonoClinica.textoVisible,
        horario: datosNegocio.horario,
        email: datosNegocio.email,
        redesSociales: datosNegocio.redesSociales,
      })

  return (
    <main id="contenido-principal">
      <MetadatosPagina metadatos={METADATOS_INICIO} datosEstructurados={datosEstructurados} />
      <div id="inicio" className={styles.seccionHero}>
        <Hero />
      </div>
      <div id="servicios" className={styles.seccion}>
        <Servicios />
      </div>
      <div className={styles.seccionAlterna}>
        <CampanasPortada />
      </div>
      <div id="equipo" className={styles.seccion}>
        <Equipo />
      </div>
      <div id="reservar" className={styles.seccionAlterna}>
        <ReservaChat />
      </div>
      <div id="galeria" className={`${styles.seccion} ${styles.seccionGaleria}`}>
        <Galeria />
      </div>
      <div id="contacto" className={`${styles.seccionAlterna} ${styles.seccionContacto}`}>
        <div data-contacto-contenido>
          <CabeceraDeContacto />
          <FormularioContacto />
          <InformacionContacto direccion={direccionVisible} />
        </div>
      </div>
      <div id="faq" className={styles.seccion}>
        <Faq />
      </div>
    </main>
  )
}
