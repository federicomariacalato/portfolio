import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { vociNavigazione } from './data/navigazione.ts'
import App from './App.tsx'

describe('App', () => {
  it('mostra il nome di Federico', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Federico Maria Calato' })).toBeInTheDocument()
  })

  it('ha le sezioni della pagina nell\'ordine del mockup', () => {
    const { container } = render(<App />)
    const id = [...container.querySelectorAll('main > section')].map((sezione) => sezione.id)
    expect(id).toEqual(['top', 'stack', 'progetti', 'percorso', 'contatti'])
  })

  it('ogni ancora della nav punta a una sezione che esiste', () => {
    const { container } = render(<App />)
    for (const voce of vociNavigazione) {
      expect(container.querySelector(voce.ancora)).not.toBeNull()
    }
  })
})
