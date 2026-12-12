import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Hero from './Hero.tsx'

describe('Hero', () => {
  it('è la sezione #top, intitolata con il nome', () => {
    render(<Hero />)
    const sezione = screen.getByRole('region', { name: 'Federico Maria Calato' })
    expect(sezione).toHaveAttribute('id', 'top')
    expect(screen.getByRole('heading', { level: 1, name: 'Federico Maria Calato' })).toBeInTheDocument()
  })

  it('dice disponibilità, ruolo e città', () => {
    render(<Hero />)
    expect(screen.getByText('aperto a nuove opportunità')).toBeInTheDocument()
    expect(screen.getByText('Junior developer · Palermo')).toBeInTheDocument()
  })

  it('fa scaricare il CV', () => {
    render(<Hero />)
    const cv = screen.getByRole('link', { name: 'Scarica il CV' })
    expect(cv).toHaveAttribute('href', '/cv-federico-calato.pdf')
    expect(cv).toHaveAttribute('download')
  })

  it('porta ai progetti, senza leggere la freccia', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: 'Guarda i progetti' })).toHaveAttribute('href', '#progetti')
  })
})
