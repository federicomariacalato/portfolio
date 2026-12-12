import Footer from './components/Footer.tsx'
import Hero from './components/Hero.tsx'
import Nav from './components/Nav.tsx'

const sezioneVuota = 'mx-auto min-h-[60vh] max-w-pagina border-t border-linea px-5 sm:px-7'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <section id="stack" aria-label="Stack tecnologico" className="min-h-40 border-y border-linea" />
        <section id="progetti" aria-label="Progetti" className={sezioneVuota} />
        <section id="percorso" aria-label="Percorso" className={sezioneVuota} />
        <section id="contatti" aria-label="Contatti" className={sezioneVuota} />
      </main>
      <Footer />
    </>
  )
}
