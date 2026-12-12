import { useEffect, useState } from 'react'
import { useRiduciMovimento } from './useRiduciMovimento.ts'

export type Fase = 0 | 1 | 2

export const durataFase = { 0: 700, 1: 1900 } as const

export const chiaveCompilazione = 'compilazione-vista'

export const eventiSalto = ['pointerdown', 'keydown', 'wheel', 'touchmove', 'focusin'] as const

function giaVista() {
  try {
    return window.sessionStorage.getItem(chiaveCompilazione) === 'si'
  } catch {
    return false
  }
}

function segnaVista() {
  try {
    window.sessionStorage.setItem(chiaveCompilazione, 'si')
    return true
  } catch {
    return false
  }
}

export function useFaseCompilazione(): Fase {
  const riduci = useRiduciMovimento()
  const [parte] = useState(() => !riduci && !giaVista())
  const [fase, setFase] = useState<Fase>(parte ? 0 : 2)

  useEffect(() => {
    if (parte) segnaVista()
  }, [parte])

  useEffect(() => {
    if (fase === 2) return
    const salta = () => setFase(2)
    const timer = window.setTimeout(() => setFase(fase === 0 ? 1 : 2), durataFase[fase])
    for (const evento of eventiSalto) {
      window.addEventListener(evento, salta, { passive: true })
    }
    return () => {
      window.clearTimeout(timer)
      for (const evento of eventiSalto) {
        window.removeEventListener(evento, salta)
      }
    }
  }, [fase])

  if (riduci && fase !== 2) setFase(2)

  return fase
}
