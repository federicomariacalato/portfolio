import { vociNavigazione } from '../data/navigazione.ts'

export default function Nav() {
  return (
    <header>
      <nav
        aria-label="Principale"
        className="mx-auto flex max-w-pagina flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-5 font-mono text-sm sm:px-7 sm:py-[22px]"
      >
        <a
          href="#top"
          aria-label="Federico Maria Calato, torna all'inizio"
          data-i="a.logo"
          className="-my-1.5 inline-block py-1.5 text-[17px] font-medium transition-colors hover:text-accento motion-reduce:transition-none sm:text-lg"
        >
          FedericoMariaCalato<span aria-hidden="true" className="text-accento">._</span>
        </a>
        <ul className="flex w-full justify-between gap-x-[22px] sm:w-auto sm:justify-start">
          {vociNavigazione.map((voce) => (
            <li key={voce.ancora}>
              <a
                href={voce.ancora}
                className="-my-1.5 inline-block py-1.5 transition-colors hover:text-accento motion-reduce:transition-none"
              >
                <span aria-hidden="true" className="text-tenue">
                  <span className="hidden sm:inline">// </span>
                  {voce.numero}{' '}
                </span>
                {voce.etichetta}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
