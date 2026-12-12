import { describe, expect, it } from 'vitest'
import html from '../index.html?raw'
import css from './index.css?raw'

function chiudi(apertura: number) {
  let profondita = 0
  for (let i = apertura; i < css.length; i++) {
    if (css[i] === '{') profondita++
    if (css[i] === '}') profondita--
    if (profondita === 0) return css.slice(apertura, i + 1)
  }
  return ''
}

function blocco(intestazione: string) {
  const inizio = css.indexOf(intestazione)
  expect(inizio).toBeGreaterThan(-1)
  return chiudi(css.indexOf('{', inizio))
}

function bloccoCheContiene(intestazione: string, indizio: string) {
  const blocchi = []
  for (let inizio = css.indexOf(intestazione); inizio > -1; inizio = css.indexOf(intestazione, inizio + 1)) {
    blocchi.push(chiudi(css.indexOf('{', inizio)))
  }
  const trovati = blocchi.filter((testo) => testo.includes(indizio))
  expect(trovati, `un solo blocco "${intestazione}" con "${indizio}"`).toHaveLength(1)
  return trovati[0]
}

describe('regole CSS per "riduci movimento"', () => {
  it('lo scroll morbido vale solo senza "riduci movimento"', () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: no-preference\)\s*\{\s*html\s*\{\s*scroll-behavior: smooth;/)
  })

  it('spegne le dissolvenze della compilazione', () => {
    const regole = bloccoCheContiene('@media (prefers-reduced-motion: reduce)', '.pagina .grande')
    for (const selettore of ['.pagina', '.deco', '.pagina h1', '.pagina .grande']) {
      expect(regole).toContain(selettore)
    }
    expect(regole).toContain('transition: none')
  })
})

describe('barra dello stack', () => {
  it('scorre di mezzo nastro, cioè di una lista, in 45 secondi', () => {
    expect(blocco('.nastro-stack {')).toContain('animation: scorri-stack 45s linear infinite')
    expect(blocco('@keyframes scorri-stack')).toContain('transform: translateX(-50%)')
  })

  it('si ferma al focus e, con il mouse, al passaggio', () => {
    expect(blocco('.barra-stack:focus-within .nastro-stack')).toContain('animation-play-state: paused')
    expect(blocco('@media (hover: hover)')).toMatch(/\.barra-stack:hover \.nastro-stack\s*\{\s*animation-play-state: paused;/)
  })

  it('disegna il contorno del focus sul contenitore senza maschera, così la sfumatura non lo taglia', () => {
    expect(blocco('.barra-stack:focus-visible {')).toContain('outline: none')
    const anello = blocco('.anello-stack:has(> .barra-stack:focus-visible) {')
    expect(anello).toContain('outline: 2px solid var(--color-accento)')
    expect(anello).toContain('outline-offset: -2px')
  })

  it('sfuma ai bordi', () => {
    const regole = blocco('.barra-stack {')
    expect(regole).toContain('mask-image: var(--sfuma)')
    expect(regole).toContain('linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)')
  })

  it('con "riduci movimento" è ferma, si scorre a mano e non mostra la copia', () => {
    const regole = bloccoCheContiene('@media (prefers-reduced-motion: reduce)', '.nastro-stack')
    expect(regole).toMatch(/\.barra-stack\s*\{\s*overflow-x: auto;/)
    expect(regole).toMatch(/\.nastro-stack\s*\{\s*animation: none;/)
    expect(regole).toMatch(/\.nastro-stack > \[aria-hidden='true'\]\s*\{\s*display: none;/)
  })
})

describe('etichette della fase di layout', () => {
  it('non ereditano il contorno dei titoli', () => {
    expect(blocco('.fase-1 [data-i]::after {')).toContain('-webkit-text-stroke: 0')
  })
})

const filePubblici = Object.keys(import.meta.glob('../public/*.{svg,png,pdf,txt}'))

describe('etichette della compilazione', () => {
  it('non entrano nel nome letto dai lettori di schermo', () => {
    expect(css).toContain("content: attr(data-i) / '';")
  })
})

describe('fase 0', () => {
  it('colora di bianco anche il fondo del rimbalzo dello scroll', () => {
    expect(css).toContain('html:has(.fase-0)')
  })
})

describe('index.html', () => {
  it('ha il titolo, la descrizione e i tag per l’anteprima del link', () => {
    expect(html).toContain('<title>Federico Maria Calato · Junior Developer a Palermo</title>')
    for (const nome of ['og:title', 'og:description', 'og:image:width', 'og:image:height']) {
      expect(html).toContain(`property="${nome}"`)
    }
    expect(html).toContain('name="description"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
  })

  it('i file che cita esistono in public', () => {
    for (const nome of ['favicon.svg', 'apple-touch-icon.png', 'og-image.png', 'robots.txt']) {
      expect(filePubblici).toContain(`../public/${nome}`)
    }
  })
})
