import { useEffect, useState } from 'react'
import { calendlyUrl, whatsappUrl } from '../../utils/contact.js'

export default function MobileActionBar() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.innerWidth <= 767 && window.scrollY > Math.max(90, window.innerHeight * 0.2))
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return <div className={`mobile-action-bar${visible ? ' is-visible' : ''}`} aria-hidden={!visible}><a className="is-primary" href={calendlyUrl} target="_blank" rel="noreferrer" data-cta="mobile-book">Book a call</a><a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" data-cta="mobile-whatsapp">WhatsApp</a></div>
}
