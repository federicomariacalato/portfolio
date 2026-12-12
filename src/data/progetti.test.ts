import { describe, expect, it } from 'vitest'
import { progetti } from './progetti.ts'

describe('progetti', () => {
  it('sono i quattro del mockup, numerati in ordine', () => {
    expect(progetti.map((progetto) => `${progetto.numero} ${progetto.nome}`)).toEqual([
      '01 PITWALL',
      '02 DejaBug',
      "03 Terre d'Oliva",
      '04 Gestionale',
    ])
    expect(new Set(progetti.map((progetto) => progetto.id)).size).toBe(progetti.length)
  })

  it.each(progetti)('$nome ha demo e codice in https', (progetto) => {
    expect(new URL(progetto.demo).protocol).toBe('https:')
    expect(progetto.codice).toMatch(/^https:\/\/github\.com\/federicomariacalato\//)
  })

  it.each(progetti)('$nome ha uno screenshot WebP con la sua descrizione', (progetto) => {
    expect(progetto.screenshot).toMatch(/\.webp$/)
    expect(progetto.screenshotPiccolo).toMatch(/-700.*\.webp$/)
    expect(progetto.alt.length).toBeGreaterThan(10)
    expect(progetto.descrizione.length).toBeGreaterThan(20)
  })
})
