import { describe, expect, it } from 'vitest'
import { metaCondivisione } from './metaCondivisione.ts'

const valori = (urlSito: string) =>
  metaCondivisione(urlSito).map((tag) => tag.attrs.content ?? tag.attrs.href)

describe('metaCondivisione', () => {
  it('con l’indirizzo del sito scrive immagine, og:url e canonical assoluti', () => {
    expect(valori('https://esempio.it/')).toEqual([
      'https://esempio.it/og-image.png',
      'https://esempio.it/og-image.png',
      'https://esempio.it/',
      'https://esempio.it/',
    ])
  })

  it('senza indirizzo lascia solo l’immagine, con percorso dalla radice', () => {
    expect(valori('')).toEqual(['/og-image.png', '/og-image.png'])
  })
})
