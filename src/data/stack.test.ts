import { describe, expect, it } from 'vitest'
import { stack } from './stack.ts'

describe('stack', () => {
  it('ha le 11 tecnologie della scheda, nell\'ordine del mockup', () => {
    expect(stack.map((tecnologia) => tecnologia.nome)).toEqual([
      'React',
      'TypeScript',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'Next.js',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Supabase',
      'Git',
    ])
  })

  it('non ripete nomi', () => {
    expect(new Set(stack.map((tecnologia) => tecnologia.nome)).size).toBe(stack.length)
  })

  it('ogni icona ha un tracciato SVG', () => {
    for (const tecnologia of stack) {
      expect(tecnologia.path).toMatch(/^M/)
    }
  })
})
