import contactPhoto from '../../assets/ashwin-contact-photo.js'
import PlatformMarquee from './PlatformMarquee.jsx'
import '../../styles/home-hero.css'

const calendlyUrl = 'https://calendly.com/ashwinjames-marketing/30min'
const proof = ['Meta Ads & Google Ads', 'Tracking & CRM', 'UAE businesses']

// One clear message, one action. Colours come from the --hh-* tokens in home-hero.css,
// so a new palette only changes those variables.
export default function Hero() {
  return <section className="hh" id="top" aria-labelledby="hh-title">
    <div className="hh-backdrop" aria-hidden="true" />
    <div className="container hh-inner">
      <div className="hh-copy">
        <p className="hh-kicker"><span className="hh-kicker-dot" aria-hidden="true" />Ashwin James · Dubai, UAE</p>
        <h1 className="hh-title" id="hh-title">Performance marketing consultant in Dubai<span className="hh-title-accent"> for qualified leads, not just clicks.</span></h1>
        <p className="hh-lede">I connect Meta Ads, Google Ads, landing pages and your CRM so UAE businesses get better leads and spend their budget with confidence. You work with me directly, not with an agency account manager.</p>
        <div className="hh-actions">
          <a className="hh-cta" href={calendlyUrl} target="_blank" rel="noreferrer">Book a call <span aria-hidden="true">↗</span></a>
          <a className="hh-link" href="#services">See how I work <span aria-hidden="true">↓</span></a>
        </div>
        <ul className="hh-proof" aria-label="What I work on">{proof.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <figure className="hh-portrait">
        <div className="hh-portrait-frame">
          <img src={contactPhoto} alt="Ashwin James, performance marketing consultant in Dubai" width="400" height="400" fetchPriority="high" />
          <span className="hh-availability"><i aria-hidden="true" />Taking new projects</span>
        </div>
        <figcaption><strong>Ashwin James</strong><span>Free 30 minute call · No obligation</span></figcaption>
      </figure>
    </div>
    <div className="hero-platform-marquee"><PlatformMarquee /></div>
  </section>
}
