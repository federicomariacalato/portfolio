export const anteprima = { larghezza: 440, altezza: 275, distanza: 8 } as const

interface Riquadro {
  top: number
  bottom: number
  left: number
  right: number
}

export function posizioneAccanto(riga: Riquadro, sezione: Riquadro, altezzaFinestra: number) {
  const mezza = anteprima.altezza / 2
  const sopra = riga.bottom + anteprima.altezza + anteprima.distanza > altezzaFinestra
  const centro = sopra ? riga.top - anteprima.distanza - mezza : riga.bottom + anteprima.distanza + mezza
  const minimo = anteprima.distanza + mezza
  const massimo = altezzaFinestra - anteprima.distanza - mezza
  const visibile = riga.bottom > 0 && riga.top < altezzaFinestra
  return {
    x: riga.right - sezione.left - anteprima.larghezza / 2,
    y: (visibile ? Math.max(minimo, Math.min(massimo, centro)) : centro) - sezione.top,
  }
}
