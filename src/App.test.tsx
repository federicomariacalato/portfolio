import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { vociNavigazione } from './data/navigazione.ts'
import { durataFase } from './hooks/useFaseCompilazione.ts'
import { simulaRiduciMovimento } from './test/matchMedia.ts'
import App from './App.tsx'

beforeEach(() => {
  window.sessionStorage.clear()
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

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

  it('mette la fase della compilazione sul contenitore di tutta la pagina', () => {
    vi.useFakeTimers()
    simulaRiduciMovimento(false)
    const { container } = render(<App />)
    const pagina = container.firstElementChild!
    expect(pagina).toHaveClass('pagina', 'fase-0')
    act(() => vi.advanceTimersByTime(durataFase[0]))
    expect(pagina).toHaveClass('fase-1')
    act(() => vi.advanceTimersByTime(durataFase[1]))
    expect(pagina).toHaveClass('fase-2')
  })

  it('in ogni fase il contenuto resta lo stesso', () => {
    vi.useFakeTimers()
    simulaRiduciMovimento(false)
    const { container } = render(<App />)
    const testoIniziale = container.textContent
    act(() => vi.advanceTimersByTime(durataFase[0]))
    expect(container.textContent).toBe(testoIniziale)
    act(() => vi.advanceTimersByTime(durataFase[1]))
    expect(container.textContent).toBe(testoIniziale)
  })

  it('etichetta per la fase di layout il logo, i pezzi della hero, la didascalia dello stack, i lavori, il percorso e i contatti', () => {
    const { container } = render(<App />)
    const etichette = [...container.querySelectorAll('[data-i]')].map((elemento) => elemento.getAttribute('data-i'))
    expect(etichette).toEqual([
      'a.logo',
      'p.kicker',
      'h1 · Anton · 120px',
      'p.ruolo',
      'a.btn',
      'a.btn',
      'p.didascalia',
      'h2',
      'a.progetto · pitwall',
      'a.progetto · dejabug',
      'a.progetto · terre-doliva',
      'a.progetto · gestionale',
      'h2',
      'pre.git-log',
      'a.cta · 180px',
    ])
  })

  it('con "riduci movimento" la pagina compare già finita', () => {
    vi.useFakeTimers()
    simulaRiduciMovimento(true)
    const { container } = render(<App />)
    expect(container.firstElementChild).toHaveClass('fase-2')
    expect(vi.getTimerCount()).toBe(0)
  })
})
