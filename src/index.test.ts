import { describe, expect, it } from 'vitest'
import css from './index.css?raw'

function blocco(intestazione: string) {
  const inizio = css.indexOf(intestazione)
  expect(inizio).toBeGreaterThan(-1)
  const apertura = css.indexOf('{', inizio)
  let profondita = 0
  for (let i = apertura; i < css.length; i++) {
    if (css[i] === '{') profondita++
    if (css[i] === '}') profondita--
    if (profondita === 0) return css.slice(apertura, i + 1)
  }
  return ''
}

describe('regole CSS per "riduci movimento"', () => {
  it('lo scroll morbido vale solo senza "riduci movimento"', () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: no-preference\)\s*\{\s*html\s*\{\s*scroll-behavior: smooth;/)
  })

  it('spegne le dissolvenze della compilazione', () => {
    const regole = blocco('@media (prefers-reduced-motion: reduce)')
    for (const selettore of ['.pagina', '.deco', '.pagina h1', '.pagina .grande']) {
      expect(regole).toContain(selettore)
    }
    expect(regole).toContain('transition: none')
  })
})

describe('etichette della fase di layout', () => {
  it('non ereditano il contorno dei titoli', () => {
    expect(blocco('.fase-1 [data-i]::after {')).toContain('-webkit-text-stroke: 0')
  })
})
