import { vi } from 'vitest'
import { queryCursore } from '../hooks/useAnteprimaAttiva.ts'

export interface MediaFinta {
  imposta: (corrisponde: boolean) => void
}

export function simulaRiduciMovimento(corrisponde: boolean): MediaFinta {
  return simulaMedia({ riduci: corrisponde })
}

export function simulaMedia({ riduci = false, cursore = false }): MediaFinta {
  let stato = riduci
  const ascoltatori = new Set<(evento: MediaQueryListEvent) => void>()

  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      get matches() {
        if (query.includes('prefers-reduced-motion: reduce')) return stato
        return query === queryCursore && cursore
      },
      media: query,
      onchange: null,
      addEventListener: (_tipo: string, ascoltatore: (evento: MediaQueryListEvent) => void) => {
        ascoltatori.add(ascoltatore)
      },
      removeEventListener: (_tipo: string, ascoltatore: (evento: MediaQueryListEvent) => void) => {
        ascoltatori.delete(ascoltatore)
      },
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  )

  return {
    imposta(nuovo) {
      stato = nuovo
      for (const ascoltatore of ascoltatori) {
        ascoltatore({ matches: nuovo } as MediaQueryListEvent)
      }
    },
  }
}
