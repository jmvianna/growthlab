import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Início',        href: '#inicio' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Simulador',     href: '#simulador' },
  { label: 'Resultado',     href: '#resultado' },
  { label: 'Canais',        href: '#canais' },
  { label: 'Parâmetros',    href: '#parametros' },
]


function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="7.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M9 5v4l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export default function Navbar({ onOpenHistory }) {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setDrawerOpen(false)
    const target = document.querySelector(href)
    if (target) {
      const offset = 80
      const top = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="navigation" aria-label="Navegação principal">
        <div className="navbar__inner">
          <a href="#inicio" className="navbar__logo" onClick={(e) => handleNavClick(e, '#inicio')}>
            <img src="/logo.png" alt="GrowthLab" className="navbar__logo-icon" />
            <div className="navbar__logo-text">
              <span className="navbar__logo-name">GrowthLab</span>
              <span className="navbar__logo-tagline">A calculadora de tráfego paga aplicada aos seus objetivos</span>
            </div>
          </a>

          <div className="navbar__links" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="navbar__link"
                onClick={(e) => handleNavClick(e, href)}
                role="listitem"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="navbar__actions">
            <button
              className="navbar__history-btn"
              aria-label="Ver histórico de simulações"
              onClick={onOpenHistory}
            >
              <ClockIcon />
            </button>
            <button
              className="btn-nav"
              onClick={(e) => handleNavClick(e, '#simulador')}
            >
              Simular agora →
            </button>
            <button
              className="navbar__hamburger"
              aria-label="Abrir menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`navbar__overlay${drawerOpen ? ' navbar__overlay--open' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <div
        className={`navbar__drawer${drawerOpen ? ' navbar__drawer--open' : ''}`}
        role="dialog"
        aria-label="Menu mobile"
        aria-modal="true"
      >
        <button
          className="navbar__drawer-close"
          aria-label="Fechar menu"
          onClick={() => setDrawerOpen(false)}
        >
          ×
        </button>
        <nav className="navbar__drawer-links">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="navbar__drawer-link"
              onClick={(e) => handleNavClick(e, href)}
            >
              {label}
            </a>
          ))}
          <button
            className="btn-nav"
            style={{ marginTop: 8, textAlign: 'center' }}
            onClick={(e) => handleNavClick(e, '#simulador')}
          >
            Simular agora →
          </button>
        </nav>
      </div>
    </>
  )
}
