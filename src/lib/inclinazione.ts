export const inclinazioneMassima = 8

export const gradiPerPixelAlSecondo = 0.008

export function inclinazione(velocita: number) {
  if (!Number.isFinite(velocita)) return 0
  return Math.max(-inclinazioneMassima, Math.min(inclinazioneMassima, velocita * gradiPerPixelAlSecondo))
}
