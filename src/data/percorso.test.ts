import { describe, expect, it } from 'vitest'
import { percorso } from './percorso.ts'

describe('percorso', () => {
  it('ha le quattro tappe della scheda, scritte come commit', () => {
    expect(percorso.map((tappa) => `${tappa.data} ${tappa.tipo}: ${tappa.testo}`)).toEqual([
      '2026-12 feat: corso Full Stack Arkemis, 160 ore · DejaBug al Demo Day',
      '2026 feat: corso Front-end Develhope · React e TypeScript',
      '2025-10 refactor: da referente tecnico (Ecoparking) a developer',
      '2022-05 init: primo lavoro, settore edile',
    ])
  })

  it('va dalla tappa più recente alla più vecchia', () => {
    const anni = percorso.map((tappa) => Number(tappa.data.slice(0, 4)))
    expect(anni).toEqual([...anni].sort((a, b) => b - a))
  })
})
