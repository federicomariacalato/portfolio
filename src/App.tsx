import Footer from './components/Footer.tsx'
import Nav from './components/Nav.tsx'

const sezioneVuota = 'mx-auto min-h-[60vh] max-w-pagina border-t border-linea px-5 sm:px-7'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <section
          id="top"
          aria-label="Presentazione"
          className="flex min-h-[560px] items-center justify-center px-6 text-center sm:min-h-[720px]"
        >
          <h1 className="font-poster text-[clamp(56px,9vw,120px)] leading-[0.92] uppercase">
            Federico Maria Calato
          </h1>
        </section>
        <section id="stack" aria-label="Stack tecnologico" className="min-h-40 border-y border-linea" />
        <section id="progetti" aria-label="Progetti" className={sezioneVuota} />
        <section id="percorso" aria-label="Percorso" className={sezioneVuota} />
        <section id="contatti" aria-label="Contatti" className={sezioneVuota} />
      </main>
      <Footer />
    </>
  )
}
