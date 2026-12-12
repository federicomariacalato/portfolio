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
        <p data-i="p.kicker" className="mb-[18px] font-mono text-sm text-accento">
          <span aria-hidden="true">&gt; </span>
          aperto a nuove opportunità
          <span aria-hidden="true" className="animate-lampeggia motion-reduce:animate-none">
            _
          </span>
        </p>
        <h1 id="titolo-hero" data-i="h1 · Anton · 120px" className="font-poster text-[clamp(56px,9vw,120px)] leading-[0.92] uppercase">
          Federico Maria Calato
        </h1>
        <p data-i="p.ruolo" className="mt-[22px] font-mono text-[15px] tracking-[0.3em] text-tenue uppercase">
          Junior developer · Palermo
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href="/cv-federico-calato.pdf"
            download
            data-i="a.btn"
            className="bg-accento px-6 py-[15px] font-medium text-fondo transition-colors hover:bg-testo motion-reduce:transition-none"
          >
            Scarica il CV
          </a>
          <a
            href="#progetti"
            data-i="a.btn"
            className="border border-bordo px-6 py-[15px] font-medium transition-colors hover:border-accento hover:text-accento motion-reduce:transition-none"
          >
            Guarda i progetti <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  )
}
