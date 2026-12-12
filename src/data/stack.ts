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

export interface Tecnologia {
  nome: string
  path: string
}

export const stack: Tecnologia[] = [
  { nome: 'React', path: siReact.path },
  { nome: 'TypeScript', path: siTypescript.path },
  { nome: 'JavaScript', path: siJavascript.path },
  { nome: 'Vite', path: siVite.path },
  { nome: 'Tailwind CSS', path: siTailwindcss.path },
  { nome: 'Next.js', path: siNextdotjs.path },
  { nome: 'Python', path: siPython.path },
  { nome: 'FastAPI', path: siFastapi.path },
  { nome: 'PostgreSQL', path: siPostgresql.path },
  { nome: 'Supabase', path: siSupabase.path },
  { nome: 'Git', path: siGit.path },
]
