
export interface PaginaLegal {
  readonly nombre: string
  readonly destino: string
}

export const PAGINAS_LEGALES: readonly PaginaLegal[] = [
  { nombre: 'Aviso legal', destino: 'https://lunapata.com/aviso-legal' },
  { nombre: 'Política de cookies', destino: 'https://lunapata.com/politica-de-cookies' },
  { nombre: 'Personalizar cookies', destino: 'https://lunapata.com/personalizar-cookies' },
] as const satisfies readonly PaginaLegal[]
