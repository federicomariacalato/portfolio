import { contatti } from '../data/contatti.ts'

const collegamento =
  'inline-block py-2.5 transition-colors hover:text-accento motion-reduce:transition-none'

export default function Contatti() {
  return (
    <section
      id="contatti"
      aria-labelledby="titolo-contatti"
      className="mx-auto flex max-w-pagina flex-col items-start gap-6 border-t border-linea px-5 pt-[72px] pb-14 sm:px-7"
    >
      <h2 id="titolo-contatti" className="sr-only">
        Contatti
      </h2>
      <p className="font-mono text-[15px] text-tenue">Hai una posizione aperta o un progetto?</p>
      <a
        href={`mailto:${contatti.email}`}
        data-i="a.cta · 180px"
        className="grande font-poster text-[clamp(56px,17vw,80px)] leading-[0.9] whitespace-nowrap text-accento uppercase sm:text-[clamp(80px,14vw,180px)]"
      >
        Scrivimi <span aria-hidden="true">→</span>
      </a>
      <p className="-mt-3 font-mono text-sm break-all text-tenue select-all">{contatti.email}</p>
      <ul className="flex flex-wrap gap-x-7 font-mono text-[15px]">
        <li>
          <a href={contatti.linkedin} className={collegamento}>
            linkedin <span aria-hidden="true">↗</span>
          </a>
        </li>
        <li>
          <a href={contatti.github} className={collegamento}>
            github <span aria-hidden="true">↗</span>
          </a>
        </li>
        <li>
          <a href={contatti.cv} download className={collegamento}>
            cv.pdf <span aria-hidden="true">↓</span>
          </a>
        </li>
      </ul>
    </section>
  )
}
