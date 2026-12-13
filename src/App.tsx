import { Analytics } from '@vercel/analytics/react'
import BarraStack from './components/BarraStack.tsx'
import Contatti from './components/Contatti.tsx'
import Footer from './components/Footer.tsx'
import Hero from './components/Hero.tsx'
import Lavori from './components/Lavori.tsx'
import Nav from './components/Nav.tsx'
import Percorso from './components/Percorso.tsx'
import { useFaseCompilazione } from './hooks/useFaseCompilazione.ts'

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
        <Contatti />
      </main>
      <Footer />
      <Analytics />
    </div>
  )
}
