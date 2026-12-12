import { describe, expect, it } from 'vitest'
import { precaricaFont } from './precaricaFont.ts'

describe('precaricaFont', () => {
  it('precarica solo i woff2 latini dei font visibili subito', () => {
    const tag = precaricaFont([
      'assets/anton-latin-400-normal-AbC123.woff2',
      'assets/anton-latin-400-normal-AbC123.woff',
      'assets/anton-latin-ext-400-normal-AbC123.woff2',
      'assets/inter-latin-400-normal-AbC123.woff2',
      'assets/index-AbC123.js',
    ])

    expect(tag.map((t) => t.attrs.href)).toEqual(['/assets/anton-latin-400-normal-AbC123.woff2'])
    expect(tag[0].attrs).toMatchObject({ rel: 'preload', as: 'font', crossorigin: '' })
  })

  it('in sviluppo, senza file di build, non aggiunge niente', () => {
    expect(precaricaFont([])).toEqual([])
  })
})
