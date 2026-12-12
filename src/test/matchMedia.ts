import { vi } from 'vitest'

export interface MediaFinta {
  imposta: (corrisponde: boolean) => void
}

export function simulaRiduciMovimento(corrisponde: boolean): MediaFinta {
  let stato = corrisponde
  const ascoltatori = new Set<(evento: MediaQueryListEvent) => void>()

  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      get matches() {
        return query.includes('prefers-reduced-motion: reduce') ? stato : false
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
