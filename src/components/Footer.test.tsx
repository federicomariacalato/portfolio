import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Footer from './Footer.tsx'

describe('Footer', () => {
  it('mostra firma, città e stack', () => {
    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2026 Federico Maria Calato · Palermo')
    expect(screen.getByText('vite + react')).toBeInTheDocument()
  })
})
