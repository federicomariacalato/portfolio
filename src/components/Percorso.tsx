import { percorso } from '../data/percorso.ts'

export default function Percorso() {
  return (
    <section id="percorso" aria-labelledby="titolo-percorso">
      <h2 id="titolo-percorso" data-i="h2" className="grande">
        Percorso
      </h2>
      <div data-i="pre.git-log">
        <p aria-hidden="true">$ git log --oneline federico</p>
        <ol>
          {percorso.map((tappa) => (
            <li key={tappa.data}>
              <time dateTime={tappa.data}>{tappa.data}</time>{' '}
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
