import { contatti } from '../data/contatti.ts'
import SfondoGriglia from './SfondoGriglia.tsx'

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="titolo-hero"
      className="relative flex min-h-[560px] scroll-mt-32 flex-col items-center justify-center overflow-hidden px-6 pt-10 pb-[120px] text-center sm:min-h-[720px]"
    >
      <SfondoGriglia />
      <div className="relative flex flex-col items-center">
        <p data-i="p.kicker" className="mb-7 font-mono text-sm text-accento sm:mb-[18px]">
          <span aria-hidden="true">&gt; </span>
          aperto a nuove opportunità
          <span aria-hidden="true" className="animate-lampeggia motion-reduce:animate-none">
            _
          </span>
        </p>
        <h1 id="titolo-hero" data-i="h1 · Anton · 120px" className="font-poster text-[clamp(56px,9vw,120px)] leading-[0.92] uppercase">
          Federico Maria Calato
        </h1>
        <p data-i="p.ruolo" className="mt-[22px] font-mono text-[13px] tracking-[0.2em] text-tenue uppercase sm:text-[15px] sm:tracking-[0.3em]">
          Junior developer · Palermo
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href={contatti.cv}
            download
            data-i="a.btn"
            className="bg-accento px-4 py-3.5 text-[15px] font-medium text-fondo transition-colors hover:bg-testo motion-reduce:transition-none sm:px-6 sm:py-[15px] sm:text-base"
          >
            Scarica il CV
          </a>
          <a
            href="#progetti"
            data-i="a.btn"
            className="border border-bordo px-4 py-3.5 text-[15px] font-medium transition-colors hover:border-accento hover:text-accento motion-reduce:transition-none sm:px-6 sm:py-[15px] sm:text-base"
          >
            Guarda i progetti <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  )
}
