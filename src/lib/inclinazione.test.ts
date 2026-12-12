import { describe, expect, it } from 'vitest'
import { inclinazione, inclinazioneMassima } from './inclinazione.ts'

describe('inclinazione', () => {
  it('è zero quando il cursore è fermo', () => {
    expect(inclinazione(0)).toBe(0)
  })

  it('segue la direzione e cresce con la velocità', () => {
    expect(inclinazione(500)).toBe(4)
    expect(inclinazione(-500)).toBe(-4)
  })

  it('non supera mai gli 8 gradi', () => {
    expect(inclinazioneMassima).toBe(8)
    expect(inclinazione(50_000)).toBe(8)
    expect(inclinazione(-50_000)).toBe(-8)
  })

  it('ignora una velocità non valida', () => {
    expect(inclinazione(Number.NaN)).toBe(0)
    expect(inclinazione(Number.POSITIVE_INFINITY)).toBe(0)
  })
})
