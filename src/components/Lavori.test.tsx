import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { progetti } from '../data/progetti.ts'
import Lavori from './Lavori.tsx'

describe('Lavori', () => {
  it('è la sezione "Lavori", con il nome preso dal titolo', () => {
    render(<Lavori />)
    expect(screen.getByRole('region', { name: 'Lavori' })).toHaveAttribute('id', 'progetti')
    expect(screen.getByRole('heading', { level: 2, name: 'Lavori' })).toHaveClass('grande')
  })

  it('ha una riga per progetto, con nome e descrizione', () => {
    render(<Lavori />)
    const righe = screen.getAllByRole('listitem')
    expect(righe).toHaveLength(progetti.length)
    progetti.forEach((progetto, i) => {
      expect(within(righe[i]).getByRole('heading', { level: 3, name: progetto.nome })).toBeInTheDocument()
      expect(within(righe[i]).getByText(progetto.descrizione)).toBeInTheDocument()
    })
  })

  it.each(progetti)('$nome porta alla demo e al codice', (progetto) => {
    render(<Lavori />)
    expect(screen.getByRole('link', { name: `Demo di ${progetto.nome}` })).toHaveAttribute('href', progetto.demo)
    expect(screen.getByRole('link', { name: `Codice di ${progetto.nome}` })).toHaveAttribute('href', progetto.codice)
  })

  it('rende cliccabile tutta la riga senza annidare un link nell\'altro', () => {
    const { container } = render(<Lavori />)
    expect(container.querySelector('a a')).toBeNull()
    for (const progetto of progetti) {
      expect(screen.getByRole('link', { name: `Demo di ${progetto.nome}` })).toHaveClass('after:absolute', 'after:inset-0')
    }
  })
})
