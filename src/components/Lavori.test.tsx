import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { progetti } from '../data/progetti.ts'
import { simulaMedia } from '../test/matchMedia.ts'
import Lavori from './Lavori.tsx'

describe('Lavori', () => {
  it('è la sezione "Lavori", con il nome preso dal titolo', () => {
    render(<Lavori />)
    expect(screen.getByRole('region', { name: 'Lavori' })).toHaveAttribute('id', 'progetti')
    expect(screen.getByRole('heading', { level: 2, name: 'Lavori' })).toHaveClass('grande')
  })

  it('ha una riga per progetto, con nome e descrizione', () => {
    render(<Lavori />)
    const righe = screen.getAllByRole('listitem')
    expect(righe).toHaveLength(progetti.length)
    progetti.forEach((progetto, i) => {
      expect(within(righe[i]).getByRole('heading', { level: 3, name: progetto.nome })).toBeInTheDocument()
      expect(within(righe[i]).getByText(progetto.descrizione)).toBeInTheDocument()
    })
  })

  it.each(progetti)('$nome porta alla demo e al codice', (progetto) => {
    render(<Lavori />)
    expect(screen.getByRole('link', { name: `Demo di ${progetto.nome}` })).toHaveAttribute('href', progetto.demo)
    expect(screen.getByRole('link', { name: `Codice di ${progetto.nome}` })).toHaveAttribute('href', progetto.codice)
  })

  it('al passaggio sposta numero e nome senza cambiare l\'impaginazione della riga', () => {
    render(<Lavori />)
    for (const riga of screen.getAllByRole('listitem')) {
      expect(riga.className).not.toMatch(/(hover|focus-within):p/)
      const nome = within(riga).getByRole('heading', { level: 3 })
      expect(nome.className).not.toContain('translate')
      for (const spostato of [nome.firstElementChild, riga.firstElementChild]) {
        expect(spostato).toHaveClass('inline-block', 'group-hover:translate-x-4', 'group-focus-within:translate-x-4')
      }
    }
  })

  it('rende cliccabile tutta la riga senza annidare un link nell\'altro', () => {
    const { container } = render(<Lavori />)
    expect(container.querySelector('a a')).toBeNull()
    for (const progetto of progetti) {
      expect(screen.getByRole('link', { name: `Demo di ${progetto.nome}` })).toHaveClass('after:absolute', 'after:inset-0')
    }
  })
})

describe('anteprima che segue il cursore', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  const anteprima = (container: HTMLElement) => container.querySelector('img.anteprima-cursore')
  const mouse = { pointerType: 'mouse', clientX: 300, clientY: 200 }
  const caricata = () => act(async () => void (await vi.dynamicImportSettled()))

  it('compare passando sopra una riga e cambia con la riga', async () => {
    simulaMedia({ cursore: true })
    const { container } = render(<Lavori />)
    const righe = screen.getAllByRole('listitem')
    expect(anteprima(container)).toBeNull()

    fireEvent.pointerEnter(righe[0], mouse)
    await caricata()
    expect(anteprima(container)).toHaveAttribute('src', progetti[0].screenshot)
    expect(anteprima(container)).toHaveAttribute('aria-hidden', 'true')

    fireEvent.pointerEnter(righe[2], mouse)
    expect(anteprima(container)).toHaveAttribute('src', progetti[2].screenshot)
  })

  it('sparisce uscendo dalla sezione', async () => {
    simulaMedia({ cursore: true })
    const { container } = render(<Lavori />)
    fireEvent.pointerEnter(screen.getAllByRole('listitem')[0], mouse)
    await caricata()
    expect(anteprima(container)).not.toBeNull()
    fireEvent.pointerLeave(screen.getByRole('region', { name: 'Lavori' }), mouse)
    expect(anteprima(container)).toBeNull()
  })

  it('si chiude con Esc anche se l\'ha aperta il mouse', async () => {
    simulaMedia({ cursore: true })
    const { container } = render(<Lavori />)
    fireEvent.pointerEnter(screen.getAllByRole('listitem')[0], mouse)
    await caricata()
    expect(anteprima(container)).not.toBeNull()
    fireEvent.keyDown(document.body, { key: 'Escape' })
    expect(anteprima(container)).toBeNull()
  })

  it.each([
    { caso: 'un tocco', media: { cursore: true }, pointerType: 'touch' },
    { caso: 'uno schermo senza cursore', media: { cursore: false }, pointerType: 'mouse' },
    { caso: '"riduci movimento"', media: { cursore: true, riduci: true }, pointerType: 'mouse' },
  ])('non compare con $caso', async ({ media, pointerType }) => {
    simulaMedia(media)
    const { container } = render(<Lavori />)
    fireEvent.pointerEnter(screen.getAllByRole('listitem')[0], { ...mouse, pointerType })
    await caricata()
    expect(anteprima(container)).toBeNull()
  })

  it('precarica solo quando la sezione entra nello schermo', () => {
    simulaMedia({ cursore: true })
    const caricate: string[] = []
    vi.stubGlobal(
      'Image',
      class {
        set src(indirizzo: string) {
          caricate.push(indirizzo)
        }
      },
    )
    let avvisa: (visibile: boolean) => void = () => {}
    const stacca = vi.fn()
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(richiamo: (voci: { isIntersecting: boolean }[]) => void) {
          avvisa = (visibile) => richiamo([{ isIntersecting: visibile }])
        }
        observe() {}
        disconnect = stacca
      },
    )
    render(<Lavori />)
    avvisa(false)
    expect(caricate).toHaveLength(0)
    avvisa(true)
    expect(caricate).toHaveLength(progetti.length)
    expect(stacca).toHaveBeenCalled()
  })

  it.each([
    { cursore: true, quante: progetti.length },
    { cursore: false, quante: 0 },
  ])('con cursore=$cursore precarica $quante immagini', ({ cursore, quante }) => {
    simulaMedia({ cursore })
    const caricate: string[] = []
    vi.stubGlobal(
      'Image',
      class {
        set src(indirizzo: string) {
          caricate.push(indirizzo)
        }
      },
    )
    render(<Lavori />)
    expect(caricate).toEqual(progetti.slice(0, quante).map((progetto) => progetto.screenshot))
  })
})

describe('screenshot sotto le righe', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it.each([
    { caso: 'senza cursore (telefono e touch)', media: { cursore: false } },
    { caso: 'con "riduci movimento"', media: { cursore: true, riduci: true } },
  ])('ogni riga ha il suo $caso', ({ media }) => {
    simulaMedia(media)
    render(<Lavori />)
    const righe = screen.getAllByRole('listitem')
    progetti.forEach((progetto, i) => {
      const immagine = within(righe[i]).getByRole('img', { name: progetto.alt })
      expect(immagine).toHaveAttribute('src', progetto.screenshot)
      expect(immagine.getAttribute('srcset')).toContain(`${progetto.screenshotPiccolo} 700w`)
      expect(immagine).toHaveAttribute('loading', 'lazy')
      expect(immagine).toHaveClass('deco')
    })
    expect(screen.queryByText('passa sopra un nome')).toBeNull()
  })

  it('con il cursore non ci sono, e si invita a passare sopra un nome', () => {
    simulaMedia({ cursore: true })
    render(<Lavori />)
    expect(screen.queryAllByRole('img')).toHaveLength(0)
    expect(screen.getByText('passa sopra un nome')).toHaveAttribute('aria-hidden', 'true')
  })
})

describe('anteprima con la tastiera', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  const anteprima = (container: HTMLElement) => container.querySelector('img.anteprima-cursore')
  const caricata = () =>
    act(async () => {
      await new Promise((fatto) => requestAnimationFrame(fatto))
      await vi.dynamicImportSettled()
    })
  const porta = (nome: string) => act(() => screen.getByRole('link', { name: nome }).focus())

  it('compare quando il focus entra in una riga e la segue', async () => {
    simulaMedia({ cursore: true })
    const { container } = render(<Lavori />)
    porta('Demo di PITWALL')
    await caricata()
    expect(anteprima(container)).toHaveAttribute('src', progetti[0].screenshot)
    porta('Codice di DejaBug')
    await caricata()
    expect(anteprima(container)).toHaveAttribute('src', progetti[1].screenshot)
  })

  it('ricalcola la posizione mentre la pagina scorre verso la riga', async () => {
    simulaMedia({ cursore: true })
    render(<Lavori />)
    porta('Demo di PITWALL')
    await caricata()
    const misura = vi.spyOn(screen.getAllByRole('listitem')[0], 'getBoundingClientRect')
    fireEvent.scroll(window)
    expect(misura).toHaveBeenCalled()
  })

  it('sparisce quando il focus esce dalla sezione', async () => {
    simulaMedia({ cursore: true })
    const { container } = render(
      <>
        <Lavori />
        <button type="button">fuori</button>
      </>,
    )
    porta('Demo di PITWALL')
    await caricata()
    expect(anteprima(container)).not.toBeNull()
    act(() => screen.getByRole('button', { name: 'fuori' }).focus())
    expect(anteprima(container)).toBeNull()
  })

  it('si chiude con Esc', async () => {
    simulaMedia({ cursore: true })
    const { container } = render(<Lavori />)
    porta('Demo di PITWALL')
    await caricata()
    expect(anteprima(container)).not.toBeNull()
    fireEvent.keyDown(screen.getByRole('link', { name: 'Demo di PITWALL' }), { key: 'Escape' })
    expect(anteprima(container)).toBeNull()
  })

  it('non compare senza cursore', async () => {
    simulaMedia({ cursore: false })
    const { container } = render(<Lavori />)
    porta('Demo di PITWALL')
    await caricata()
    expect(anteprima(container)).toBeNull()
  })

  it('porta sopra l\'anteprima solo i link della riga attiva', () => {
    render(<Lavori />)
    const attivi = ['relative', 'group-hover:z-20', 'group-focus-within:z-20']
    expect(screen.getByRole('link', { name: 'Codice di PITWALL' })).toHaveClass(...attivi)
    expect(screen.getByRole('link', { name: 'Demo di PITWALL' }).firstElementChild).toHaveClass(...attivi)
  })

  it('lo scroll sotto un mouse fermo non le toglie l\'anteprima', async () => {
    simulaMedia({ cursore: true })
    const { container } = render(<Lavori />)
    const righe = screen.getAllByRole('listitem')
    const mouse = { pointerType: 'mouse', clientX: 300, clientY: 200 }
    porta('Demo di PITWALL')
    await caricata()

    fireEvent.pointerEnter(righe[2], mouse)
    expect(anteprima(container)).toHaveAttribute('src', progetti[0].screenshot)

    fireEvent.pointerMove(righe[2], mouse)
    expect(anteprima(container)).toHaveAttribute('src', progetti[2].screenshot)
  })
})

describe('anteprima durante lo scroll', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  const mouse = { pointerType: 'mouse', clientX: 300, clientY: 200 }
  const diScroll = (chiamate: unknown[][]) => chiamate.filter(([evento]) => evento === 'scroll').map(([, funzione]) => funzione)

  function disegna() {
    simulaMedia({ cursore: true })
    const aggiunti = vi.spyOn(window, 'addEventListener')
    const tolti = vi.spyOn(window, 'removeEventListener')
    const { unmount } = render(<Lavori />)
    fireEvent.pointerEnter(screen.getAllByRole('listitem')[0], mouse)
    const ascoltatore = diScroll(aggiunti.mock.calls).at(-1)
    return { ascoltatore, tolti: () => diScroll(tolti.mock.calls), unmount }
  }

  it('ascolta lo scroll su una riga e smette uscendo dalla sezione', () => {
    const { ascoltatore, tolti } = disegna()
    expect(ascoltatore).toBeTypeOf('function')
    fireEvent.pointerLeave(screen.getByRole('region', { name: 'Lavori' }), mouse)
    expect(tolti()).toContain(ascoltatore)
  })

  it('smette di ascoltare quando il componente viene smontato', () => {
    const { ascoltatore, tolti, unmount } = disegna()
    expect(ascoltatore).toBeTypeOf('function')
    unmount()
    expect(tolti()).toContain(ascoltatore)
  })
})
