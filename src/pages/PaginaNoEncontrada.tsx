import React from 'react'
import { hrefDeDestino } from '../lib/hrefDeDestino'
import styles from './PaginaNoEncontrada.module.scss'


export function PaginaNoEncontrada(): React.JSX.Element {
  return (
    <section className={styles.paginaNoEncontrada} data-contenedor-principal>
      <h1>Página no encontrada</h1>
      <a href={hrefDeDestino('/')}>Volver al inicio</a>
    </section>
  )
}
