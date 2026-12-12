import { describe, expect, it } from 'vitest'
import { contatti } from './contatti.ts'

describe('contatti', () => {
  it('ha email, LinkedIn e GitHub di Federico', () => {
    expect(contatti.email).toBe('calatofederico48@gmail.com')
    expect(contatti.linkedin).toBe('https://www.linkedin.com/in/federico-maria-calato-5abb99410')
    expect(contatti.github).toBe('https://github.com/federicomariacalato')
  })

  it('serve il CV dalla radice del sito con un nome stabile', () => {
    expect(contatti.cv).toBe('/cv-federico-calato.pdf')
  })
})
