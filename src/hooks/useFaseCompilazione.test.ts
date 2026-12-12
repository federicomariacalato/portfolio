import { act, fireEvent, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { simulaRiduciMovimento } from '../test/matchMedia.ts'
import { chiaveCompilazione, durataFase, eventiSalto, useFaseCompilazione } from './useFaseCompilazione.ts'

beforeEach(() => {
  window.sessionStorage.clear()
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('useFaseCompilazione', () => {
  it('passa da HTML puro a layout a pagina finita con i tempi del mockup', () => {
    simulaRiduciMovimento(false)
    const { result } = renderHook(() => useFaseCompilazione())
    expect(result.current).toBe(0)

    act(() => vi.advanceTimersByTime(durataFase[0] - 1))
    expect(result.current).toBe(0)
    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe(1)

    act(() => vi.advanceTimersByTime(durataFase[1] - 1))
    expect(result.current).toBe(1)
    act(() => vi.advanceTimersByTime(1))
    expect(result.current).toBe(2)
  })

  it('arriva alla pagina finita entro 2,6 secondi', () => {
    simulaRiduciMovimento(false)
    const { result } = renderHook(() => useFaseCompilazione())
    let trascorsi = 0
    while (result.current !== 2 && trascorsi < 5000) {
      act(() => vi.advanceTimersByTime(100))
      trascorsi += 100
    }
    expect(result.current).toBe(2)
    expect(trascorsi).toBeLessThanOrEqual(2600)
  })

  it.each([
    ['un clic', () => fireEvent.pointerDown(window)],
    ['un tasto', () => fireEvent.keyDown(window, { key: 'Escape' })],
    ['la rotella', () => fireEvent.wheel(window)],
    ['un trascinamento su touch', () => fireEvent.touchMove(window)],
    ['il focus che entra nella pagina', () => fireEvent.focusIn(document.body)],
  ])('si salta con %s', (_nome, azione) => {
    simulaRiduciMovimento(false)
    const { result } = renderHook(() => useFaseCompilazione())
    act(() => azione())
    expect(result.current).toBe(2)
  })

  it('si salta anche durante la fase di layout', () => {
    simulaRiduciMovimento(false)
    const { result } = renderHook(() => useFaseCompilazione())
    act(() => vi.advanceTimersByTime(durataFase[0]))
    expect(result.current).toBe(1)
    act(() => fireEvent.pointerDown(window))
    expect(result.current).toBe(2)
  })

  it('dopo il salto non torna indietro', () => {
    simulaRiduciMovimento(false)
    const { result } = renderHook(() => useFaseCompilazione())
    act(() => fireEvent.pointerDown(window))
    act(() => vi.advanceTimersByTime(5000))
    expect(result.current).toBe(2)
  })

  it('parte una volta sola per sessione', () => {
    simulaRiduciMovimento(false)
    const primo = renderHook(() => useFaseCompilazione())
    expect(primo.result.current).toBe(0)
    expect(window.sessionStorage.getItem(chiaveCompilazione)).toBe('si')
    primo.unmount()

    const secondo = renderHook(() => useFaseCompilazione())
    expect(secondo.result.current).toBe(2)
  })

  it('con "riduci movimento" la pagina è subito finita e non parte nessun timer', () => {
    simulaRiduciMovimento(true)
    const { result } = renderHook(() => useFaseCompilazione())
    expect(result.current).toBe(2)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('se "riduci movimento" si accende a metà, la pagina finisce subito', () => {
    const media = simulaRiduciMovimento(false)
    const { result } = renderHook(() => useFaseCompilazione())
    expect(result.current).toBe(0)
    act(() => media.imposta(true))
    expect(result.current).toBe(2)
  })

  it('se "riduci movimento" si accende e si spegne, la pagina resta finita', () => {
    const media = simulaRiduciMovimento(false)
    const { result } = renderHook(() => useFaseCompilazione())
    act(() => vi.advanceTimersByTime(300))
    act(() => media.imposta(true))
    expect(result.current).toBe(2)
    act(() => vi.advanceTimersByTime(700))
    act(() => media.imposta(false))
    expect(result.current).toBe(2)
    act(() => vi.advanceTimersByTime(5000))
    expect(result.current).toBe(2)
  })

  it('funziona anche se sessionStorage non è disponibile', () => {
    simulaRiduciMovimento(false)
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloccato')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloccato')
    })
    const { result } = renderHook(() => useFaseCompilazione())
    expect(result.current).toBe(0)
    act(() => vi.advanceTimersByTime(durataFase[0]))
    act(() => vi.advanceTimersByTime(durataFase[1]))
    expect(result.current).toBe(2)
  })

  it('allo smontaggio toglie il timer e tutti gli ascoltatori', () => {
    simulaRiduciMovimento(false)
    const { unmount } = renderHook(() => useFaseCompilazione())
    expect(vi.getTimerCount()).toBe(1)
    const togli = vi.spyOn(window, 'removeEventListener')
    unmount()
    expect(vi.getTimerCount()).toBe(0)
    const tolti = togli.mock.calls.map(([evento]) => evento)
    for (const evento of eventiSalto) {
      expect(tolti).toContain(evento)
    }
  })
})
