import { useEffect, useRef, useState } from 'react'
import { Brand } from './Brand'

const LINKS = [
  { href: '#inicio', label: 'Início' },
  { href: '#equipamentos', label: 'Equipamentos' },
  { href: '#como-alugar', label: 'Como alugar' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 900px)')
    const onMq = () => mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    document.body.classList.add('no-scroll')
    return () => {
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
      document.body.classList.remove('no-scroll')
    }
  }, [open])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="demo-strip" role="note">
        <span className="demo-strip__dot" aria-hidden="true" />
        Prévia de demonstração CAVAX · não é o site oficial da Fort Rental
      </div>
      <div className="site-header__bar container">
        <a href="#inicio" className="site-header__brand" aria-label="Fort Rental Goiânia — início">
          <Brand />
        </a>
        <nav aria-label="Principal" className="site-nav">
          <button
            ref={toggleRef}
            type="button"
            className="site-nav__toggle"
            aria-expanded={open}
            aria-controls="menu-principal"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
            <span className="burger" aria-hidden="true"><span /><span /></span>
          </button>
          <ul id="menu-principal" className="site-nav__list">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
            <li className="site-nav__cta">
              <a className="btn btn--primary btn--sm" href="#contato" onClick={() => setOpen(false)}>
                Solicitar orçamento
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
