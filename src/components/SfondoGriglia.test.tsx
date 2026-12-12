import { fireEvent, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { simulaRiduciMovimento } from '../test/matchMedia.ts'
import SfondoGriglia from './SfondoGriglia.tsx'

function disegna() {
  const { container } = render(
    <div data-testid="zona">
      <SfondoGriglia />
    </div>,
  )
  const zona = container.firstElementChild as HTMLElement
  const luce = container.querySelector<HTMLElement>('.griglia-luce')!
  return { zona, luce }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('SfondoGriglia', () => {
  it('è solo decorazione', () => {
    simulaRiduciMovimento(false)
    const { zona } = disegna()
    expect(zona.firstElementChild).toHaveAttribute('aria-hidden', 'true')
  })

  it('accende la luce dove passa il mouse', () => {
    simulaRiduciMovimento(false)
    const { zona, luce } = disegna()
    fireEvent.pointerMove(zona, { pointerType: 'mouse', clientX: 120, clientY: 80 })
    expect(luce.style.getPropertyValue('--x')).toBe('120px')
    expect(luce.style.getPropertyValue('--y')).toBe('80px')
    expect(luce).toHaveAttribute('data-accesa')
  })

  it('spegne la luce quando il mouse esce', () => {
    simulaRiduciMovimento(false)
    const { zona, luce } = disegna()
    fireEvent.pointerMove(zona, { pointerType: 'mouse', clientX: 10, clientY: 10 })
    fireEvent.pointerLeave(zona)
    expect(luce).not.toHaveAttribute('data-accesa')
  })

  it('su touch la luce resta spenta', () => {
    simulaRiduciMovimento(false)
    const { zona, luce } = disegna()
    fireEvent.pointerMove(zona, { pointerType: 'touch', clientX: 10, clientY: 10 })
    expect(luce).not.toHaveAttribute('data-accesa')
    expect(luce.style.getPropertyValue('--x')).toBe('')
  })

  it('con "riduci movimento" la luce non segue il cursore', () => {
    simulaRiduciMovimento(true)
    const { zona, luce } = disegna()
    fireEvent.pointerMove(zona, { pointerType: 'mouse', clientX: 10, clientY: 10 })
    expect(luce).not.toHaveAttribute('data-accesa')
    expect(luce.style.getPropertyValue('--x')).toBe('')
  })
})
