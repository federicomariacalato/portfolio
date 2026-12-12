import { useMotionValue } from 'motion/react'
import { lazy, Suspense, useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react'
import { progetti, type Progetto } from '../data/progetti.ts'
import { useAnteprimaAttiva } from '../hooks/useAnteprimaAttiva.ts'
import { posizioneAccanto } from '../lib/posizioneAccanto.ts'

const caricaAnteprima = () =>
  import('./AnteprimaCursore.tsx').catch(() => ({ default: () => <></> }))
const AnteprimaCursore = lazy(caricaAnteprima)

export default function Lavori() {
  const anteprima = useAnteprimaAttiva()
  const [attivo, setAttivo] = useState<Progetto | null>(null)
  const sezione = useRef<HTMLElement>(null)
  const cursore = useRef<{ x: number; y: number } | null>(null)
  const daTastiera = useRef(false)
  const attesa = useRef(0)
  const rigaAttiva = useRef<HTMLElement | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  function porta(clientX: number, clientY: number) {
    const riquadro = sezione.current!.getBoundingClientRect()
    x.set(clientX - riquadro.left)
    y.set(clientY - riquadro.top)
  }

  function accosta(riga: HTMLElement) {
    const punto = posizioneAccanto(
      riga.getBoundingClientRect(),
      sezione.current!.getBoundingClientRect(),
      window.innerHeight,
    )
    x.set(punto.x)
    y.set(punto.y)
  }

  function segui(evento: PointerEvent) {
    if (evento.pointerType !== 'mouse') return false
    rigaAttiva.current = null
    cursore.current = { x: evento.clientX, y: evento.clientY }
    porta(evento.clientX, evento.clientY)
    return true
  }

  function lascia() {
    cancelAnimationFrame(attesa.current)
    cursore.current = null
    rigaAttiva.current = null
    setAttivo(null)
  }

  function punta(evento: PointerEvent, progetto: Progetto) {
    if (segui(evento)) setAttivo(progetto)
  }

  function muovi(evento: PointerEvent, progetto: Progetto) {
    daTastiera.current = false
    cancelAnimationFrame(attesa.current)
    punta(evento, progetto)
  }

  function affianca(evento: FocusEvent<HTMLLIElement>, progetto: Progetto) {
    if (!evento.target.matches(':focus-visible')) return
    const riga = evento.currentTarget
    daTastiera.current = true
    cursore.current = null
    cancelAnimationFrame(attesa.current)
    rigaAttiva.current = riga
    attesa.current = requestAnimationFrame(() => {
      accosta(riga)
      setAttivo(progetto)
    })
  }

  function esce(evento: FocusEvent) {
    if (!evento.currentTarget.contains(evento.relatedTarget)) lascia()
  }

  useEffect(() => () => cancelAnimationFrame(attesa.current), [])

  useEffect(() => {
    if (!anteprima) return
    const precarica = () => {
      void caricaAnteprima()
      for (const progetto of progetti) {
        new Image().src = progetto.screenshot
      }
    }
    if (typeof IntersectionObserver === 'undefined') {
      precarica()
      return
    }
    const osservatore = new IntersectionObserver((voci) => {
      if (!voci.some((voce) => voce.isIntersecting)) return
      precarica()
      osservatore.disconnect()
    })
    osservatore.observe(sezione.current!)
    return () => osservatore.disconnect()
  }, [anteprima])

  useEffect(() => {
    if (!attivo) return
    const scorri = () => {
      if (cursore.current) porta(cursore.current.x, cursore.current.y)
      else if (rigaAttiva.current) accosta(rigaAttiva.current)
    }
    const premi = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') lascia()
    }
    window.addEventListener('scroll', scorri, { passive: true })
    window.addEventListener('keydown', premi)
    return () => {
      window.removeEventListener('scroll', scorri)
      window.removeEventListener('keydown', premi)
    }
  })

  return (
    <section
      ref={sezione}
      id="progetti"
      aria-labelledby="titolo-lavori"
      onPointerMove={(evento) => {
        daTastiera.current = false
        segui(evento)
      }}
      onPointerLeave={lascia}
      onBlur={esce}
      className="relative overflow-x-clip"
    >
      <div className="mx-auto max-w-pagina px-5 pt-10 pb-20 sm:px-7">
        <div className="flex items-baseline justify-between gap-4 pb-5">
          <h2 id="titolo-lavori" data-i="h2" className="grande font-poster text-[64px] uppercase">
            Lavori
          </h2>
          {anteprima && (
            <p aria-hidden="true" className="font-mono text-sm text-tenue">
              passa sopra un nome
            </p>
          )}
        </div>
        <ul>
          {progetti.map((progetto) => (
            <li
              key={progetto.id}
              data-i={`a.progetto · ${progetto.id}`}
              onPointerEnter={(evento) => {
                if (!daTastiera.current) punta(evento, progetto)
              }}
              onPointerMove={(evento) => muovi(evento, progetto)}
              onFocus={(evento) => affianca(evento, progetto)}
              className="group relative flex flex-wrap items-baseline gap-x-6 gap-y-3 border-t border-linea py-7"
            >
              <span aria-hidden="true" className="inline-block font-mono text-base text-accento transition-[translate] duration-300 group-focus-within:translate-x-4 group-hover:translate-x-4 motion-reduce:transition-none">
                {progetto.numero}
              </span>
              <h3 className="grande flex-[1_1_400px] font-poster text-[clamp(48px,8vw,104px)] leading-[0.95] uppercase">
                <span className="inline-block transition-[color,translate] duration-200 group-focus-within:translate-x-4 group-focus-within:text-accento group-hover:translate-x-4 group-hover:text-accento motion-reduce:transition-none">
                  {progetto.nome}
                </span>
              </h3>
              <div className="flex-[0_1_300px]">
                <p className="text-[15px] leading-normal text-tenue">{progetto.descrizione}</p>
                <p className="mt-2 -ml-2 flex gap-2 font-mono text-sm">
                  <a href={progetto.demo} aria-label={`Demo di ${progetto.nome}`} className="after:absolute after:inset-0">
                    <span className="relative inline-block px-2 py-2.5 group-focus-within:z-20 group-hover:z-20 group-focus-within:bg-fondo group-hover:bg-fondo">
                      Demo <span aria-hidden="true">↗</span>
                    </span>
                  </a>
                  <a
                    href={progetto.codice}
                    aria-label={`Codice di ${progetto.nome}`}
                    className="relative inline-block px-2 py-2.5 transition-colors group-focus-within:z-20 group-focus-within:bg-fondo group-hover:z-20 group-hover:bg-fondo hover:text-accento motion-reduce:transition-none"
                  >
                    Codice <span aria-hidden="true">↗</span>
                  </a>
                </p>
              </div>
              {!anteprima && (
                <img
                  src={progetto.screenshot}
                  srcSet={`${progetto.screenshotPiccolo} 700w, ${progetto.screenshot} 1400w`}
                  sizes="(min-width: 616px) 560px, calc(100vw - 40px)"
                  alt={progetto.alt}
                  width={1400}
                  height={875}
                  loading="lazy"
                  decoding="async"
                  className="deco aspect-[16/10] h-auto w-full max-w-[560px] border border-linea object-cover object-top"
                />
              )}
            </li>
          ))}
        </ul>
      </div>
      {anteprima && attivo && (
        <Suspense>
          <AnteprimaCursore x={x} y={y} immagine={attivo.screenshot} />
        </Suspense>
      )}
    </section>
  )
}
