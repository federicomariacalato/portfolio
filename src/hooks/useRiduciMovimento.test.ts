import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { simulaRiduciMovimento } from '../test/matchMedia.ts'
import { useRiduciMovimento } from './useRiduciMovimento.ts'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('useRiduciMovimento', () => {
  it('è falso quando il sistema non chiede di ridurre il movimento', () => {
    simulaRiduciMovimento(false)
    const { result } = renderHook(() => useRiduciMovimento())
    expect(result.current).toBe(false)
  })

  it('è vero quando il sistema chiede di ridurre il movimento', () => {
    simulaRiduciMovimento(true)
    const { result } = renderHook(() => useRiduciMovimento())
    expect(result.current).toBe(true)
  })

  it('si aggiorna quando l\'impostazione cambia', () => {
    const media = simulaRiduciMovimento(false)
    const { result } = renderHook(() => useRiduciMovimento())
    act(() => media.imposta(true))
    expect(result.current).toBe(true)
    act(() => media.imposta(false))
    expect(result.current).toBe(false)
  })

  it('è falso se il browser non conosce matchMedia', () => {
    vi.stubGlobal('matchMedia', undefined)
    const { result } = renderHook(() => useRiduciMovimento())
    expect(result.current).toBe(false)
  })
})
