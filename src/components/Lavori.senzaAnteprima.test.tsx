import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { simulaMedia } from '../test/matchMedia.ts'
import Lavori from './Lavori.tsx'

vi.mock('./AnteprimaCursore.tsx', () => {
  throw new TypeError('Failed to fetch dynamically imported module')
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Lavori se il file dell\'anteprima non si scarica', () => {
  it('resta in piedi, solo senza anteprima', async () => {
    simulaMedia({ cursore: true })
    render(<Lavori />)
    fireEvent.pointerEnter(screen.getAllByRole('listitem')[0], { pointerType: 'mouse' })
    await act(async () => void (await vi.dynamicImportSettled()))
    expect(screen.getByRole('heading', { level: 2, name: 'Lavori' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(4)
  })
})
