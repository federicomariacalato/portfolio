import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Nav from './Nav.tsx'

describe('Nav', () => {
  it('porta il logo in cima alla pagina', () => {
    render(<Nav />)
    expect(screen.getByRole('link', { name: /torna all'inizio/ })).toHaveAttribute('href', '#top')
  })

  it('collega ogni voce alla sua sezione, in ordine', () => {
    render(<Nav />)
    const lista = screen.getByRole('list')
    const voci = within(lista).getAllByRole('link')
    expect(voci.map((voce) => [voce.textContent, voce.getAttribute('href')])).toEqual([
      ['// 01 progetti', '#progetti'],
      ['// 02 percorso', '#percorso'],
      ['// 03 contatti', '#contatti'],
    ])
  })

  it('legge le voci senza il numero di commento', () => {
    render(<Nav />)
    expect(screen.getByRole('link', { name: 'progetti' })).toBeInTheDocument()
  })
})
