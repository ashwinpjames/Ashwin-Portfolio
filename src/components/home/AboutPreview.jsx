import { useEffect, useRef, useState } from 'react'
import signature from '../../../assets/ashwin-signature.png'
import './AvailabilityIndicator.css'
// Same photo with the dark navy studio background removed, so the ivory card shows through.
import portraitUrl from '../../assets/ashwin-portrait-ivory.webp'

const linkedinUrl = 'https://www.linkedin.com/in/ashwin-james'

export default function AboutPreview() {
  const signatureRef = useRef(null)
  const [signatureVisible, setSignatureVisible] = useState(false)
  useEffect(() => {
    const element = signatureRef.current
    if (!element) return undefined
    if (!('IntersectionObserver' in window)) {
      setSignatureVisible(true)
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSignatureVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.45 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <section id="about" className="home-section about-preview"><div className="container about-preview-grid"><div className="portrait-frame reveal-home"><div className="portrait-glow" /><div className="portrait-inner"><img className="portrait-image" loading="lazy" width="640" height="640" decoding="async" src={portraitUrl} alt="Professional portrait of Ashwin James, Performance Marketing Specialist in UAE" /><div className="portrait-overlay" /><span className="availability"><span className="availability-dot" aria-hidden="true" />Available to work</span><div className="portrait-info"><div className="portrait-quote">“Build the system, not just the campaign.”</div><div className="portrait-divider" /><div className="portrait-bottom"><div className="portrait-caption"><strong>Ashwin James</strong><span>Performance Marketing Specialist</span></div><a className="linkedin-button" href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="View Ashwin James on LinkedIn"><span>in</span></a></div></div></div></div><div className="about-preview-copy reveal-home"><p className="home-eyebrow">A practical growth partner</p><h2>A disciplined way to turn marketing spend into commercial momentum.</h2><div className="about-copy"><p>Good growth work starts by understanding the business behind the brief: your market, the buying decision, your sales reality, and where revenue is currently leaking.</p><p>I bring the strategic view and hands on execution together. The aim is straightforward: fewer assumptions, better conversations with potential customers, and a marketing engine your business can confidently invest in.</p></div><div className="about-actions"><a ref={signatureRef} className={'about-signature-link signature-draw-reveal' + (signatureVisible ? ' is-visible' : '')} href="/about" aria-label="Learn more about Ashwin"><img src={signature} alt="" loading="lazy" /></a></div></div></div></section>
}
