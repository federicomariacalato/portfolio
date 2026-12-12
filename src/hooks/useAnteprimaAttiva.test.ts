import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { simulaMedia } from '../test/matchMedia.ts'
import { useAnteprimaAttiva } from './useAnteprimaAttiva.ts'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('useAnteprimaAttiva', () => {
  it.each([
    { cursore: true, riduci: false, attesa: true },
    { cursore: false, riduci: false, attesa: false },
    { cursore: true, riduci: true, attesa: false },
  ])('con cursore=$cursore e riduci=$riduci vale $attesa', ({ cursore, riduci, attesa }) => {
    simulaMedia({ cursore, riduci })
    const { result } = renderHook(() => useAnteprimaAttiva())
    expect(result.current).toBe(attesa)
  })

  it('si spegne se "riduci movimento" si accende', () => {
    const media = simulaMedia({ cursore: true })
    const { result } = renderHook(() => useAnteprimaAttiva())
    act(() => media.imposta(true))
    expect(result.current).toBe(false)
  })

  it('è falsa se il browser non conosce matchMedia', () => {
    vi.stubGlobal('matchMedia', undefined)
    const { result } = renderHook(() => useAnteprimaAttiva())
    expect(result.current).toBe(false)
  })
})
