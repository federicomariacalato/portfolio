import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { contatti } from '../data/contatti.ts'
import Contatti from './Contatti.tsx'

describe('Contatti', () => {
  it('è la regione che prende il nome dal suo titolo', () => {
    const { container } = render(<Contatti />)
    expect(screen.getByRole('region', { name: 'Contatti' })).toBe(container.querySelector('#contatti'))
    expect(screen.getByRole('heading', { level: 2, name: 'Contatti' })).toBeInTheDocument()
  })

  it('"Scrivimi" apre la posta e compare come un titolo nelle fasi della compilazione', () => {
    render(<Contatti />)
    const invito = screen.getByRole('link', { name: 'Scrivimi' })
    expect(invito).toHaveAttribute('href', `mailto:${contatti.email}`)
    expect(invito).toHaveClass('grande')
    expect(invito).toHaveAttribute('data-i', 'a.cta · 180px')
  })

  it('scrive l\'indirizzo per chi non ha un programma di posta', () => {
    render(<Contatti />)
    expect(screen.getByText(contatti.email)).toBeInTheDocument()
  })

  it('porta a LinkedIn e a GitHub e fa scaricare il CV', () => {
    render(<Contatti />)
    expect(screen.getByRole('link', { name: 'linkedin' })).toHaveAttribute('href', contatti.linkedin)
    expect(screen.getByRole('link', { name: 'github' })).toHaveAttribute('href', contatti.github)
    const cv = screen.getByRole('link', { name: 'cv.pdf' })
    expect(cv).toHaveAttribute('href', contatti.cv)
    expect(cv).toHaveAttribute('download')
  })

  it('il CV che il sito fa scaricare è davvero nella cartella public', () => {
    const file = Object.keys(import.meta.glob('../../public/*.pdf'))
    expect(file).toEqual([`../../public${contatti.cv}`])
  })
})
