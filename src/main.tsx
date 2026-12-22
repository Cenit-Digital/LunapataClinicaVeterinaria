import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './App'
import './styles/global.scss'

const ID_ELEMENTO_RAIZ = 'root'


function errorElementoRaizAusente(): Error {
  return new Error(`No se encontró ningún elemento con id "${ID_ELEMENTO_RAIZ}" donde montar la aplicación.`)
}

function elementoRaiz(): HTMLElement {
  const elemento = document.getElementById(ID_ELEMENTO_RAIZ)
  if (elemento === null) {
    throw errorElementoRaizAusente()
  }
  return elemento
}

const arbol: React.JSX.Element = <App />

ReactDOM.createRoot(elementoRaiz()).render(arbol)
