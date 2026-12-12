import {
  siFastapi,
  siGit,
  siJavascript,
  siNextdotjs,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
} from 'simple-icons'
import { describe, expect, it } from 'vitest'
import { stack } from './stack.ts'

const icone = {
  siReact,
  siTypescript,
  siJavascript,
  siVite,
  siTailwindcss,
  siNextdotjs,
  siPython,
  siFastapi,
  siPostgresql,
  siSupabase,
  siGit,
}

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

  it('usa le icone di simple-icons, senza toccarne il tracciato', () => {
    expect(stack.map((tecnologia) => tecnologia.path)).toEqual(Object.values(icone).map((icona) => icona.path))
  })

  it('solo Git e JavaScript hanno una licenza propria, citata nei Credits del README', () => {
    const conLicenza = Object.entries(icone)
      .filter(([, icona]) => icona.license !== undefined)
      .map(([nome, icona]) => [nome, icona.license?.type])
    expect(conLicenza).toEqual([
      ['siJavascript', 'MIT'],
      ['siGit', 'CC-BY-3.0'],
    ])
  })
})
