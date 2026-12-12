export const anteprima = { larghezza: 440, altezza: 275, distanza: 8 } as const

interface Riquadro {
  top: number
  bottom: number
  left: number
  right: number
}

export function posizioneAccanto(riga: Riquadro, sezione: Riquadro, sopra: boolean) {
  const mezzaAltezza = anteprima.altezza / 2 + anteprima.distanza
  return {
    x: riga.right - sezione.left - anteprima.larghezza / 2,
    y: (sopra ? riga.top - mezzaAltezza : riga.bottom + mezzaAltezza) - sezione.top,
  }
}
