import Footer from './components/Footer.tsx'
import Nav from './components/Nav.tsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <section id="top" aria-label="Presentazione">
          <h1>Federico Maria Calato</h1>
        </section>
        <section id="stack" aria-label="Stack tecnologico" />
        <section id="progetti" aria-label="Progetti" />
        <section id="percorso" aria-label="Percorso" />
        <section id="contatti" aria-label="Contatti" />
      </main>
      <Footer />
    </>
  )
}
