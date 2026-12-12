import { useMotionValue } from 'motion/react'
import { lazy, Suspense, useEffect, useRef, useState, type PointerEvent } from 'react'
import { progetti, type Progetto } from '../data/progetti.ts'
import { useAnteprimaAttiva } from '../hooks/useAnteprimaAttiva.ts'

const caricaAnteprima = () => import('./AnteprimaCursore.tsx')
const AnteprimaCursore = lazy(caricaAnteprima)

export default function Lavori() {
  const anteprima = useAnteprimaAttiva()
  const [attivo, setAttivo] = useState<Progetto | null>(null)
  const sezione = useRef<HTMLElement>(null)
  const cursore = useRef<{ x: number; y: number } | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  function porta(clientX: number, clientY: number) {
    const riquadro = sezione.current!.getBoundingClientRect()
    x.set(clientX - riquadro.left)
    y.set(clientY - riquadro.top)
  }

  function segui(evento: PointerEvent) {
    if (evento.pointerType !== 'mouse') return false
    cursore.current = { x: evento.clientX, y: evento.clientY }
    porta(evento.clientX, evento.clientY)
    return true
  }

  function lascia() {
    cursore.current = null
    setAttivo(null)
  }

  useEffect(() => {
    if (!anteprima) return
    void caricaAnteprima()
    for (const progetto of progetti) {
      new Image().src = progetto.screenshot
    }
  }, [anteprima])

  useEffect(() => {
    if (!attivo) return
    const scorri = () => {
      if (cursore.current) porta(cursore.current.x, cursore.current.y)
    }
    window.addEventListener('scroll', scorri, { passive: true })
    return () => window.removeEventListener('scroll', scorri)
  })

  return (
    <section
      ref={sezione}
      id="progetti"
      aria-labelledby="titolo-lavori"
      onPointerMove={segui}
      onPointerLeave={lascia}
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
                if (segui(evento)) setAttivo(progetto)
              }}
              className="relative flex flex-wrap items-baseline gap-x-6 gap-y-3 border-t border-linea py-7"
            >
              <span aria-hidden="true" className="font-mono text-base text-accento">
                {progetto.numero}
              </span>
              <h3 className="grande flex-[1_1_400px] font-poster text-[clamp(48px,8vw,104px)] leading-[0.95] uppercase">
                {progetto.nome}
              </h3>
              <div className="flex-[0_1_300px]">
                <p className="text-[15px] leading-normal text-tenue">{progetto.descrizione}</p>
                <p className="mt-3 flex gap-5 font-mono text-sm">
                  <a href={progetto.demo} aria-label={`Demo di ${progetto.nome}`} className="after:absolute after:inset-0">
                    Demo <span aria-hidden="true">↗</span>
                  </a>
                  <a href={progetto.codice} aria-label={`Codice di ${progetto.nome}`} className="relative">
                    Codice <span aria-hidden="true">↗</span>
                  </a>
                </p>
              </div>
              {!anteprima && (
                <img
                  src={progetto.screenshot}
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
