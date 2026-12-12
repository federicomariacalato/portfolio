import { describe, expect, it } from 'vitest'
import { anteprima, posizioneAccanto } from './posizioneAccanto.ts'

const sezione = { top: -500, bottom: 1100, left: 40, right: 1240 }
const riga = (top: number) => ({ top, bottom: top + 200, left: 68, right: 1212 })
const finestra = 800
const bordi = (y: number) => {
  const centro = y + sezione.top
  return { alto: centro - anteprima.altezza / 2, basso: centro + anteprima.altezza / 2 }
}

describe('posizioneAccanto', () => {
  it('sta sotto la riga, allineata al suo bordo destro, se c\'è posto', () => {
    const { x, y } = posizioneAccanto(riga(100), sezione, finestra)
    expect(x + anteprima.larghezza / 2).toBe(1212 - sezione.left)
    expect(bordi(y).alto).toBe(300 + anteprima.distanza)
  })

  it('passa sopra la riga se sotto non c\'è posto', () => {
    const { y } = posizioneAccanto(riga(450), sezione, finestra)
    expect(bordi(y).basso).toBe(450 - anteprima.distanza)
  })

  it.each([
    { caso: 'riga in cima senza posto sotto', top: 100, altezza: 400 },
    { caso: 'riga che spunta dal bordo basso', top: 750, altezza: finestra },
    { caso: 'riga che spunta dal bordo alto', top: -180, altezza: finestra },
  ])('resta dentro la finestra: $caso', ({ top, altezza }) => {
    const { alto, basso } = bordi(posizioneAccanto(riga(top), sezione, altezza).y)
    expect(alto).toBeGreaterThanOrEqual(anteprima.distanza)
    expect(basso).toBeLessThanOrEqual(altezza - anteprima.distanza)
  })

  it('se la riga è fuori dallo schermo la segue invece di restare in vista', () => {
    const { y } = posizioneAccanto(riga(-600), sezione, finestra)
    expect(bordi(y).alto).toBe(-400 + anteprima.distanza)
  })
})
