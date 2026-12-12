import dejabugPiccolo from '../assets/progetti/dejabug-700.webp'
import dejabug from '../assets/progetti/dejabug.webp'
import gestionalePiccolo from '../assets/progetti/gestionale-700.webp'
import gestionale from '../assets/progetti/gestionale.webp'
import pitwallPiccolo from '../assets/progetti/pitwall-700.webp'
import pitwall from '../assets/progetti/pitwall.webp'
import terreDolivaPiccolo from '../assets/progetti/terre-doliva-700.webp'
import terreDoliva from '../assets/progetti/terre-doliva.webp'

export interface Progetto {
  id: string
  numero: string
  nome: string
  descrizione: string
  demo: string
  codice: string
  screenshot: string
  screenshotPiccolo: string
  alt: string
}

export const progetti: Progetto[] = [
  {
    id: 'pitwall',
    numero: '01',
    nome: 'PITWALL',
    descrizione: 'Dashboard di Formula 1: ogni stagione dal 1950, strategie gomme e tempi sul giro.',
    demo: 'https://pitwall-two-iota.vercel.app',
    codice: 'https://github.com/federicomariacalato/pitwall',
    screenshot: pitwall,
    screenshotPiccolo: pitwallPiccolo,
    alt: "Home di PITWALL con l'ultima gara e la classifica del campionato",
  },
  {
    id: 'dejabug',
    numero: '02',
    nome: 'DejaBug',
    descrizione: 'Diario dei bug risolti: web app e CLI con ricerca per somiglianza. FastAPI e PostgreSQL.',
    demo: 'https://dejabug.vercel.app',
    codice: 'https://github.com/federicomariacalato/dejabug',
    screenshot: dejabug,
    screenshotPiccolo: dejabugPiccolo,
    alt: 'Ricerca di DejaBug: un errore di Python incollato e i bug simili già risolti',
  },
  {
    id: 'terre-doliva',
    numero: '03',
    nome: "Terre d'Oliva",
    descrizione: 'E-commerce con carrello, checkout e login. Prezzi calcolati dal database.',
    demo: 'https://terre-doliva-ecommerce.vercel.app',
    codice: 'https://github.com/federicomariacalato/terre-doliva-ecommerce',
    screenshot: terreDoliva,
    screenshotPiccolo: terreDolivaPiccolo,
    alt: "Home di Terre d'Oliva con la bottiglia d'olio e il pulsante per esplorare la raccolta",
  },
  {
    id: 'gestionale',
    numero: '04',
    nome: 'Gestionale',
    descrizione: "Il pannello admin del negozio: gli ordini di Terre d'Oliva compaiono qui.",
    demo: 'https://management-software-three.vercel.app',
    codice: 'https://github.com/federicomariacalato/management-software',
    screenshot: gestionale,
    screenshotPiccolo: gestionalePiccolo,
    alt: 'Dashboard del gestionale con ricavi, ordini e grafico delle vendite',
  },
]
