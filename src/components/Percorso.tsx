import { percorso } from '../data/percorso.ts'

export default function Percorso() {
  return (
    <section id="percorso" aria-labelledby="titolo-percorso" className="mx-auto max-w-pagina border-t border-linea px-5 py-14 sm:px-7">
      <h2 id="titolo-percorso" data-i="h2" className="grande mb-8 font-poster text-[64px] uppercase">
        Percorso
      </h2>
      <div data-i="pre.git-log" className="flex flex-col gap-3.5 font-mono text-sm leading-[1.6] text-log sm:text-[15px]">
        <p aria-hidden="true" className="text-tenue">$ git log --oneline federico</p>
        <ol className="flex flex-col gap-3.5">
          {percorso.map((tappa) => (
            <li key={tappa.data} className="flex gap-[1ch]">
              <time dateTime={tappa.data} className="shrink-0 text-accento">{tappa.data}</time>{' '}
              <span>
                {tappa.tipo}: {tappa.testo}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
