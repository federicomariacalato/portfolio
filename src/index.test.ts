import { describe, expect, it } from 'vitest'
import css from './index.css?raw'

function bloccoRiduciMovimento() {
  const inizio = css.indexOf('@media (prefers-reduced-motion: reduce)')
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
    const blocco = bloccoRiduciMovimento()
    for (const selettore of ['.pagina', '.deco', '.pagina h1', '.pagina .grande']) {
      expect(blocco).toContain(selettore)
    }
    expect(blocco).toContain('transition: none')
  })
})
