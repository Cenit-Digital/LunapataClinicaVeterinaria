
export interface PaginaLegal {
  readonly nombre: string
  readonly destino: string
}

export const PAGINAS_LEGALES: readonly PaginaLegal[] = [
  { nombre: 'Aviso legal', destino: '/legal.html' },
  { nombre: 'Política de cookies', destino: '/legal.html' },
  { nombre: 'Personalizar cookies', destino: '/legal.html' },
] as const satisfies readonly PaginaLegal[]
