import { contatti } from '../data/contatti.ts'

export default function Contatti() {
  return (
    <section id="contatti" aria-labelledby="titolo-contatti">
      <h2 id="titolo-contatti" className="sr-only">
        Contatti
      </h2>
      <p>Hai una posizione aperta o un progetto?</p>
      <a href={`mailto:${contatti.email}`} data-i="a.cta · 180px" className="grande">
        Scrivimi <span aria-hidden="true">→</span>
      </a>
      <p>{contatti.email}</p>
      <ul>
        <li>
          <a href={contatti.linkedin}>
            linkedin <span aria-hidden="true">↗</span>
          </a>
        </li>
        <li>
          <a href={contatti.github}>
            github <span aria-hidden="true">↗</span>
          </a>
        </li>
        <li>
          <a href={contatti.cv} download>
            cv.pdf <span aria-hidden="true">↓</span>
          </a>
        </li>
      </ul>
    </section>
  )
}
