import { domMin, LazyMotion, useSpring, useTransform, useVelocity, type MotionValue } from 'motion/react'
import * as m from 'motion/react-m'
import { inclinazione } from '../lib/inclinazione.ts'

const mollaPosizione = { stiffness: 350, damping: 35, mass: 0.6 }
const mollaRotazione = { stiffness: 250, damping: 25 }

interface Props {
  x: MotionValue<number>
  y: MotionValue<number>
  immagine: string
}

export default function AnteprimaCursore({ x, y, immagine }: Props) {
  const morbidaX = useSpring(x, mollaPosizione)
  const morbidaY = useSpring(y, mollaPosizione)
  const rotazione = useSpring(useTransform(useVelocity(morbidaX), inclinazione), mollaRotazione)

  return (
    <LazyMotion features={domMin} strict>
      <m.img
        src={immagine}
        alt=""
        aria-hidden="true"
        style={{ x: morbidaX, y: morbidaY, rotate: rotazione }}
        className="anteprima-cursore pointer-events-none absolute top-0 left-0 z-10 -mt-[137.5px] -ml-[220px] h-[275px] w-[440px] object-cover object-top shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
      />
    </LazyMotion>
  )
}
