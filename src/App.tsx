import BarraStack from './components/BarraStack.tsx'
import Footer from './components/Footer.tsx'
import Hero from './components/Hero.tsx'
import Lavori from './components/Lavori.tsx'
import Nav from './components/Nav.tsx'
import Percorso from './components/Percorso.tsx'
import { useFaseCompilazione } from './hooks/useFaseCompilazione.ts'

const sezioneVuota = 'mx-auto min-h-[60vh] max-w-pagina border-t border-linea px-5 sm:px-7'

export default function App() {
  const fase = useFaseCompilazione()

  return (
    <div className={`pagina min-h-screen fase-${fase}`}>
      <Nav />
      <main>
        <Hero />
        <BarraStack />
        <Lavori />
        <Percorso />
        <section id="contatti" aria-label="Contatti" className={sezioneVuota} />
      </main>
      <Footer />
    </div>
  )
}
