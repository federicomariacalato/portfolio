import { useCallback, useSyncExternalStore } from 'react'

function media(query: string): MediaQueryList | null {
  return typeof window.matchMedia === 'function' ? window.matchMedia(query) : null
}

export function useMediaQuery(query: string) {
  const iscriviti = useCallback(
    (avvisa: () => void) => {
      const lista = media(query)
      lista?.addEventListener('change', avvisa)
      return () => lista?.removeEventListener('change', avvisa)
    },
    [query],
  )

  return useSyncExternalStore(
    iscriviti,
    () => media(query)?.matches ?? false,
    () => false,
  )
}
