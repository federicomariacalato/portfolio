import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Percorso from './Percorso.tsx'

describe('Percorso', () => {
  it('è la regione che prende il nome dal suo titolo', () => {
    const { container } = render(<Percorso />)
    expect(screen.getByRole('region', { name: 'Percorso' })).toBe(container.querySelector('#percorso'))
    expect(screen.getByRole('heading', { level: 2, name: 'Percorso' })).toHaveClass('grande')
    expect(container.querySelector('h2')).toHaveAttribute('data-i', 'h2')
  })

  it('racconta le tappe come un git log, dalla più recente', () => {
    render(<Percorso />)
    const righe = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(righe.map((riga) => riga.textContent)).toEqual([
      '2026-12 feat: corso Full Stack Arkemis, 160 ore · DejaBug al Demo Day',
      '2026 feat: corso Front-end Develhope · React e TypeScript',
      '2025-10 refactor: da referente tecnico (Ecoparking) a developer',
      '2022-05 init: primo lavoro, settore edile',
    ])
    expect(righe[0].querySelector('time')).toHaveAttribute('datetime', '2026-12')
  })

  it('non fa leggere il comando del terminale agli screen reader', () => {
    render(<Percorso />)
    expect(screen.getByText('$ git log --oneline federico')).toHaveAttribute('aria-hidden', 'true')
  })
})
