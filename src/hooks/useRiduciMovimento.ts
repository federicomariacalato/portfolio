import { useSyncExternalStore } from 'react'

const query = '(prefers-reduced-motion: reduce)'

function media(): MediaQueryList | null {
  return typeof window.matchMedia === 'function' ? window.matchMedia(query) : null
}

function iscriviti(avvisa: () => void) {
  const lista = media()
  lista?.addEventListener('change', avvisa)
  return () => lista?.removeEventListener('change', avvisa)
}

function leggi() {
  return media()?.matches ?? false
}

export function useRiduciMovimento() {
  return useSyncExternalStore(iscriviti, leggi, () => false)
}
