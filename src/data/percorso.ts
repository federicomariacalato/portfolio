export interface Tappa {
  data: string
  tipo: 'feat' | 'refactor' | 'init'
  testo: string
}

export const percorso: Tappa[] = [
  { data: '2026-12', tipo: 'feat', testo: 'corso Full Stack Arkemis, 160 ore · DejaBug al Demo Day' },
  { data: '2026', tipo: 'feat', testo: 'corso Front-end Develhope · React e TypeScript' },
  { data: '2025-10', tipo: 'refactor', testo: 'da referente tecnico (Ecoparking) a developer' },
  { data: '2022-05', tipo: 'init', testo: 'primo lavoro, settore edile' },
]
