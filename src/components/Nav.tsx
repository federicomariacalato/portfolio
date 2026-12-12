import { vociNavigazione } from '../data/navigazione.ts'

export default function Nav() {
  return (
    <header>
      <nav aria-label="Principale">
        <a href="#top" aria-label="Federico Maria Calato, torna all'inizio">
          FedericoMariaCalato<span aria-hidden="true">._</span>
        </a>
        <ul>
          {vociNavigazione.map((voce) => (
            <li key={voce.ancora}>
              <a href={voce.ancora}>
                <span aria-hidden="true">// {voce.numero} </span>
                {voce.etichetta}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
