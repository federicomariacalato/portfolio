import { useEffect, useRef } from 'react'
import { useRiduciMovimento } from '../hooks/useRiduciMovimento.ts'

export default function SfondoGriglia() {
  const riduci = useRiduciMovimento()
  const radice = useRef<HTMLDivElement>(null)
  const luce = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const zona = radice.current?.parentElement
    const strato = luce.current
    if (riduci || !zona || !strato) return

    const muovi = (evento: PointerEvent) => {
      if (evento.pointerType !== 'mouse') return
      const riquadro = strato.getBoundingClientRect()
      strato.style.setProperty('--x', `${evento.clientX - riquadro.left}px`)
      strato.style.setProperty('--y', `${evento.clientY - riquadro.top}px`)
      strato.dataset.accesa = ''
    }
    const spegni = () => {
      delete strato.dataset.accesa
    }

    zona.addEventListener('pointermove', muovi)
    zona.addEventListener('pointerleave', spegni)
    return () => {
      zona.removeEventListener('pointermove', muovi)
      zona.removeEventListener('pointerleave', spegni)
      spegni()
    }
  }, [riduci])

  return (
    <div ref={radice} aria-hidden="true" className="deco pointer-events-none absolute inset-0">
      <div className="griglia-punti absolute inset-0" />
      <div ref={luce} className="griglia-luce absolute inset-0" />
    </div>
  )
}
