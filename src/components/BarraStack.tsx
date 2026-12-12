import { stack } from '../data/stack.ts'

function Lista({ copia = false }: { copia?: boolean }) {
  return (
    <ul
      aria-labelledby={copia ? undefined : 'didascalia-stack'}
      aria-hidden={copia || undefined}
      className="flex shrink-0 items-center"
    >
      {stack.map((tecnologia) => (
        <li key={tecnologia.nome} className="flex shrink-0 items-center">
          <span className="flex flex-col items-center gap-2.5 px-9">
            <svg viewBox="0 0 24 24" width="52" height="52" aria-hidden="true" className="text-tenue">
              <path d={tecnologia.path} fill="none" stroke="currentColor" strokeWidth="0.6" strokeLinejoin="round" />
            </svg>
            <span className="font-mono text-xs text-tenue">{tecnologia.nome}</span>
          </span>
          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accento" />
        </li>
      ))}
    </ul>
  )
}

export default function BarraStack() {
  return (
    <section id="stack" aria-label="Stack tecnologico" className="border-y border-linea pt-7 pb-8">
      <p
        id="didascalia-stack"
        data-i="p.didascalia"
        className="mx-auto mb-[22px] max-w-pagina px-5 font-mono text-[13px] text-tenue sm:px-7"
      >
        <span aria-hidden="true">// </span>
        stack · quello che uso ogni giorno
      </p>
      <div className="deco overflow-hidden">
        <div className="flex w-max">
          <Lista />
          <Lista copia />
        </div>
      </div>
    </section>
  )
}
