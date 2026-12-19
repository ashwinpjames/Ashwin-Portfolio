import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { navigation, primaryNavigation } from '../../data/navigation.js'
import { useScroll } from '../../hooks/useScroll.js'
import { whatsappUrl } from '../../utils/contact.js'

const calendlyUrl = 'https://calendly.com/ashwinjames-marketing/30min'

// At the top of the page the bar shows three key links and Book a call. Once the visitor scrolls,
// they slide right one by one and fold into the hamburger. The hamburger opens a full-screen
// panel that drops from the top, with every page dropping in after it (same pattern as the Dear Us site).
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScroll(24)
  const { pathname } = useLocation()
  const buttonRef = useRef(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.documentElement.classList.toggle('hm-locked', menuOpen)
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => { document.removeEventListener('keydown', onKeyDown); document.documentElement.classList.remove('hm-locked') }
  }, [menuOpen])

  const headerClassName = ['site-header', 'hm-header', scrolled ? 'is-scrolled is-collapsed' : '', menuOpen ? 'has-menu-open' : ''].filter(Boolean).join(' ')
  const linkClassName = ({ isActive }) => isActive ? 'active' : undefined
  const close = () => setMenuOpen(false)
  const collapsed = scrolled || undefined

  return <header className={headerClassName}>
    <div className="nav-wrap">
      <NavLink className="brand" to="/" aria-label="Ashwin James home">ASHWIN<span>.</span></NavLink>
      <div className="hm-right">
        <nav className="hm-bar" aria-label="Primary navigation" inert={collapsed}>
          {primaryNavigation.map((item, index) => <NavLink key={item.path} className={linkClassName} to={item.path} style={{ '--i': primaryNavigation.length - index }}>{item.label}</NavLink>)}
          <a className="hm-book" href={calendlyUrl} target="_blank" rel="noreferrer" data-cta="header-book" style={{ '--i': 0 }}>Book a call</a>
        </nav>
        <button ref={buttonRef} className={`hm-btn${menuOpen ? ' open' : ''}`} type="button" aria-expanded={menuOpen} aria-controls="site-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((value) => !value)}><span /><span /><span /></button>
      </div>
    </div>
    <div id="site-menu" className={`hm-panel${menuOpen ? ' show' : ''}`} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!menuOpen} inert={!menuOpen}>
      <div className="hm-top">
        <NavLink className="brand" to="/" aria-label="Ashwin James home" onClick={close}>ASHWIN<span>.</span></NavLink>
      </div>
      <nav className="hm-links" aria-label="All pages">
        {navigation.map((item, index) => <NavLink key={item.path} className={linkClassName} to={item.path} end={item.path === '/' || item.path === '/resources'} style={{ '--i': index }} onClick={close}>{item.label}</NavLink>)}
      </nav>
      <div className="hm-foot">
        <a className="hm-cta" href={calendlyUrl} target="_blank" rel="noreferrer" data-cta="menu-book">Book a 30 minute call</a>
        <div className="hm-contact">
          <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href="mailto:ashwinjames2720@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/ashwin-james" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </div>
  </header>
}
