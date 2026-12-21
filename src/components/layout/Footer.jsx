import '../../styles/footer-bento.css'
import { Link } from 'react-router-dom'
import { FaLinkedinIn, FaWhatsapp, FaGithub } from 'react-icons/fa6'
import { HiOutlineEnvelope } from 'react-icons/hi2'
import signature from '../../../assets/ashwin-signature.png'
import { emailAddress, whatsappUrl } from '../../utils/contact.js'

const linkedinUrl = 'https://www.linkedin.com/in/ashwin-james'
const githubUrl = 'https://github.com/ashwinpjames'
const googleReviewUrl = 'https://g.page/r/CSpjjkjlaBCPEBI/review'

const mainLinks = [
  ['Services', '/services'],
  ['Frameworks', '/case-studies'],
  ['Insights', '/blog'],
  ['About', '/about'],
  ['Testimonials', '/#testimonials'],
  ['Contact', '/contact']
]

const serviceLinks = [
  ['Performance marketing', '/services/performance-marketing-services'],
  ['Google Ads', '/services/google-ads'],
  ['Meta Ads', '/services/meta-ads'],
  ['SEO', '/services/seo'],
  ['Lead generation', '/services/lead-generation'],
  ['Landing pages & CRO', '/services/cro'],
  ['WhatsApp marketing', '/services/whatsapp-marketing'],
  ['HubSpot CRM', '/services/hubspot-crm-integration'],
  ['Website development', '/services/website-development'],
  ['WordPress', '/services/wordpress']
]

const socialTiles = [
  { label: 'LinkedIn', href: linkedinUrl, Icon: FaLinkedinIn },
  { label: 'WhatsApp', href: whatsappUrl, Icon: FaWhatsapp },
  { label: 'Email', href: `mailto:${emailAddress}`, Icon: HiOutlineEnvelope, internal: true },
  { label: 'GitHub', href: githubUrl, Icon: FaGithub }
]

function CalendarIcon() {
  return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M8 3v4M16 3v4M3.5 10h17" /></svg>
}

export default function Footer() {
  return <footer className="site-footer bento-footer">
    <div className="container bf-grid">
      <div className="bf-card bf-cta">
        <p className="bf-cta-line">Ready for a steadier pipeline? <span>Let’s build it.</span></p>
        <Link to="/contact" className="bf-cta-button">Book a call <CalendarIcon /></Link>
      </div>

      <Link to="/" className="bf-card bf-brand" aria-label="Ashwin James, home">
        <span className="bf-wordmark">ashwin<span>.</span></span>
        <span className="bf-wordmark bf-wordmark-soft">james</span>
        <img className="bf-signature" src={signature} alt="" loading="lazy" decoding="async" width="240" height="96" />
        <span className="bf-role">Performance marketing consultant · Dubai</span>
      </Link>

      <div className="bf-card bf-nav">
        <a className="bf-badge" href={googleReviewUrl} target="_blank" rel="noreferrer">
          <span className="bf-badge-stars" aria-hidden="true">★★★★★</span>
          Review me on Google
        </a>

        <nav className="bf-links" aria-label="Footer">
          <div className="bf-main-links">
            {mainLinks.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
          </div>
          <div className="bf-service-links">
            <h3>What I do</h3>
            {serviceLinks.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
          </div>
        </nav>

        <div className="bf-legal">
          <span>© {new Date().getFullYear()} Ashwin James · Dubai, UAE</span>
          <span className="bf-legal-links"><Link to="/privacy">Privacy</Link><a href="/sitemap.xml">Sitemap</a></span>
        </div>
      </div>

      <ul className="bf-socials" aria-label="Contact and social links">
        {socialTiles.map(({ label, href, Icon, internal }) => <li key={label}>
          <a className="bf-card bf-social" href={href} {...(internal ? {} : { target: '_blank', rel: 'noreferrer' })} aria-label={label}>
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </a>
        </li>)}
      </ul>
    </div>
  </footer>
}
