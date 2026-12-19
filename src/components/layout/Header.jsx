import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navigation, primaryNavigation } from '../../data/navigation.js'
import { useScroll } from '../../hooks/useScroll.js'
import { whatsappUrl } from '../../utils/contact.js'

const calendlyUrl = 'https://calendly.com/ashwinjames-marketing/30min'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScroll(24)
  const { pathname } = useLocation()
  const headerRef = useRef(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') setMenuOpen(false) }
    const onPointerDown = (event) => { if (menuOpen && headerRef.current && !headerRef.current.contains(event.target)) setMenuOpen(false) }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    document.body.classList.toggle('menu-open', menuOpen)
    return () => { document.removeEventListener('keydown', onKeyDown); document.removeEventListener('pointerdown', onPointerDown); document.body.classList.remove('menu-open') }
  }, [menuOpen])

  const headerClassName = ['site-header', scrolled ? 'is-scrolled' : '', menuOpen ? 'has-menu-open' : ''].filter(Boolean).join(' ')
  const linkClassName = ({ isActive }) => isActive ? 'active' : undefined

  return <header ref={headerRef} className={headerClassName}>
    <div className="nav-wrap">
      <NavLink className="brand" to="/" aria-label="Ashwin James home">ASHWIN<span>.</span></NavLink>
      <nav className="desktop-nav" aria-label="Primary navigation">{primaryNavigation.map((item) => <NavLink key={item.path} className={linkClassName} to={item.path}>{item.label}</NavLink>)}</nav>
      <div className="nav-actions">
        <a className="consultation-link" href={calendlyUrl} target="_blank" rel="noreferrer" data-cta="header-book">Book a call <span className="consultation-icon" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none"><path d="M4 12L12 4M6 4H12V10" /></svg></span></a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="mobile-menu site-menu-panel" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((value) => !value)}><span className="menu-button-label" aria-hidden="true">Menu</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">{menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg></button>
      </div>
    </div>
    <div id="site-menu-panel" className={`site-menu-panel${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen} inert={!menuOpen}>
      <nav className="site-menu-links" aria-label="Site menu">
        <p className="site-menu-eyebrow">Pages</p>
        {navigation.map((item) => <NavLink key={item.path} className={linkClassName} to={item.path} end={item.path === '/' || item.path === '/resources'}>{item.label}</NavLink>)}
      </nav>
      <div className="site-menu-contact">
        <p className="site-menu-eyebrow">Get in touch</p>
        <a className="site-menu-cta" href={calendlyUrl} target="_blank" rel="noreferrer">Book a 30 minute call</a>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">Message on WhatsApp</a>
        <a href="mailto:ashwinjames2720@gmail.com">ashwinjames2720@gmail.com</a>
        <a href="https://www.linkedin.com/in/ashwin-james" target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </div>
    <div id="mobile-menu" className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
      <div className="mobile-menu-header">
        <NavLink className="brand mobile-menu-brand" to="/" aria-label="Ashwin James home">ASHWIN<span>.</span></NavLink>
        <button className="mobile-menu-close" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button>
      </div>
      <nav className="mobile-menu-links" aria-label="Mobile navigation">
        {navigation.map((item) => <NavLink key={item.path} className={linkClassName} to={item.path} end={item.path === '/'}>{item.label}</NavLink>)}
      </nav>
      <div className="mobile-menu-footer">
        <a className="mobile-menu-email" href="mailto:ashwinjames2720@gmail.com">ASHWINJAMES2720@GMAIL.COM</a>
        <a className="mobile-menu-cta" href={whatsappUrl} target="_blank" rel="noreferrer">↗ MESSAGE ON WHATSAPP</a>
        <div className="mobile-menu-socials">
          <a href="https://www.linkedin.com/in/ashwin-james" target="_blank" rel="noreferrer">↗ LINKEDIN</a>
          <a href="mailto:ashwinjames2720@gmail.com">↗ EMAIL</a>
        </div>
      </div>
    </div>
  </header>
}
