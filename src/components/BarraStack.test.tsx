import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { stack } from '../data/stack.ts'
import BarraStack from './BarraStack.tsx'

describe('BarraStack', () => {
  it('è la sezione #stack', () => {
    render(<BarraStack />)
    expect(screen.getByRole('region', { name: 'Stack tecnologico' })).toHaveAttribute('id', 'stack')
  })

  it('legge le tecnologie una volta sola, in un gruppo con la didascalia come nome', () => {
    render(<BarraStack />)
    const gruppo = screen.getByRole('group', { name: 'stack · quello che uso ogni giorno' })
    const liste = within(gruppo).getAllByRole('list')
    expect(liste).toHaveLength(1)
    const voci = within(liste[0]).getAllByRole('listitem')
    expect(voci.map((voce) => voce.textContent)).toEqual(stack.map((tecnologia) => tecnologia.nome))
  })

  it('duplica la lista per lo scorrimento, con la copia nascosta ai lettori di schermo', () => {
    const { container } = render(<BarraStack />)
    const [originale, copia] = container.querySelectorAll('ul')
    expect(originale).not.toHaveAttribute('aria-hidden')
    expect(copia).toHaveAttribute('aria-hidden', 'true')
    expect(copia.textContent).toBe(originale.textContent)
  })

  it('disegna ogni logo a contorno, nascosto ai lettori di schermo', () => {
    const { container } = render(<BarraStack />)
    const loghi = container.querySelectorAll('ul:first-child svg')
    expect(loghi).toHaveLength(stack.length)
    for (const logo of loghi) {
      expect(logo).toHaveAttribute('aria-hidden', 'true')
      expect(logo.querySelector('path')).toHaveAttribute('fill', 'none')
    }
  })

  it('legge la didascalia una volta sola, come nome del gruppo', () => {
    const { container } = render(<BarraStack />)
    const didascalia = container.querySelector('#didascalia-stack')!
    expect(didascalia.textContent).toBe('stack · quello che uso ogni giorno')
    expect(didascalia.closest('p')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByText(/quello che uso ogni giorno/, { ignore: '[aria-hidden="true"] *, [aria-hidden="true"]' })).toBeNull()
  })

  it('la barra si raggiunge con la tastiera, così il focus la ferma', () => {
    render(<BarraStack />)
    const gruppo = screen.getByRole('group')
    expect(gruppo).toHaveAttribute('tabindex', '0')
    expect(gruppo).toHaveClass('barra-stack')
    expect(gruppo.firstElementChild).toHaveClass('nastro-stack')
    expect(gruppo.parentElement).toHaveClass('anello-stack', 'deco')
  })

  it('la barra è una decorazione e la didascalia ha la sua etichetta di layout', () => {
    const { container } = render(<BarraStack />)
    expect(container.querySelector('ul')!.closest('.deco')).not.toBeNull()
    expect(container.querySelector('#didascalia-stack')!.closest('p')).toHaveAttribute('data-i', 'p.didascalia')
  })
})
