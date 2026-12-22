import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { RUTAS_DE_SUBPAGINA } from './App-logica'
import { Cabecera } from './components/Cabecera'
import { PieDePagina } from './components/PieDePagina'
import { SelectorPaleta } from './components/SelectorPaleta'
import { Landing } from './pages/Landing'
import { PaginaBlog } from './pages/PaginaBlog'
import { PaginaCampanas } from './pages/PaginaCampanas'
import { PaginaNoEncontrada } from './pages/PaginaNoEncontrada'
import { PaginaTienda } from './pages/PaginaTienda'


export const ANCHO_ANTES_DE_MEDIR = 0


function useAnchoDeVentana(): number {
  const [ancho, setAncho] = useState(ANCHO_ANTES_DE_MEDIR)

  useEffect(() => {
    function leerAncho(): void {
      setAncho(window.innerWidth)
    }
    leerAncho()
    window.addEventListener('resize', leerAncho)
    return () => window.removeEventListener('resize', leerAncho)
  }, [])

  return ancho
}

interface AppInteriorProps {
  ancho: number
}


function AppInterior({ ancho }: AppInteriorProps): React.JSX.Element {
  const { pathname } = useLocation()

  return (
    <>
      <a className="salto-contenido" href="#contenido-principal">
        Saltar al contenido principal
      </a>
      <Cabecera ancho={ancho} rutaActual={pathname} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/campanas" element={<PaginaCampanas />} />
        <Route path="/blog" element={<PaginaBlog />} />
        <Route path="/blog/:identificador" element={<PaginaBlog />} />
        <Route path="/tienda" element={<PaginaTienda />} />
        {RUTAS_DE_SUBPAGINA.map((ruta) => (
          <Route key={ruta} path={ruta} element={<PaginaNoEncontrada />} />
        ))}
        <Route path="*" element={<PaginaNoEncontrada />} />
      </Routes>
      <PieDePagina />
      <SelectorPaleta />
    </>
  )
}


export function App(): React.JSX.Element {
  const ancho = useAnchoDeVentana()

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppInterior ancho={ancho} />
    </BrowserRouter>
  )
}
