import { describe, expect, it } from 'vitest'
import { anteprima, posizioneAccanto } from './posizioneAccanto.ts'

const sezione = { top: 100, bottom: 1100, left: 40, right: 1240 }
const riga = { top: 300, bottom: 500, left: 68, right: 1212 }

describe('posizioneAccanto', () => {
  it('mette l\'anteprima sotto la riga, allineata al suo bordo destro', () => {
    const { x, y } = posizioneAccanto(riga, sezione, false)
    expect(x + anteprima.larghezza / 2).toBe(riga.right - sezione.left)
    expect(y - anteprima.altezza / 2).toBe(riga.bottom - sezione.top + anteprima.distanza)
  })

  it('oppure sopra, senza coprire la riga', () => {
    const { y } = posizioneAccanto(riga, sezione, true)
    expect(y + anteprima.altezza / 2).toBe(riga.top - sezione.top - anteprima.distanza)
  })
})
