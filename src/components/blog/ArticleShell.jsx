import { Link } from 'react-router-dom'
import contactPhoto from '../../assets/ashwin-contact-photo.js'
import { calendlyUrl, whatsappUrl } from '../../utils/contact.js'
import useInlineValidation from '../../hooks/useInlineValidation.jsx'
import usePdfLead from '../../hooks/usePdfLead.js'
import './article-shell.css'

// One frame for every blog post: breadcrumbs, hero with byline and dates, contents,
// body with a mid-article call to action and a matched PDF offer, FAQ, author box
// and a closing call to action. Posts pass their own content; the frame stays the same.

const leadMagnets = {
  meta: { resource: 'Meta Ads Launch Checklist', formId: 'meta_checklist_pdf', pdf: '/downloads/meta-ads-launch-checklist.pdf', page: '/resources/meta-ads-launch-checklist', eyebrow: 'Free checklist', title: 'Launch your next Meta campaign without the usual mistakes.', text: 'The Meta Ads Launch Checklist covers tracking, structure, creative and lead handling, as a printable PDF.', button: 'Get the checklist' },
  leadQuality: { resource: 'Lead Quality Framework', formId: 'lead_quality_pdf', pdf: '/downloads/lead-quality-framework.pdf', page: '/resources/lead-quality-framework', eyebrow: 'Free framework', title: 'Measure the leads that become revenue, not just the cheap ones.', text: 'The 9 page Lead Quality Framework shows how to connect ad data to qualification and sales, as a printable PDF.', button: 'Get the framework' },
}

const emailMessages = { email: { missing: 'Please add your work email.' } }

export function formatArticleDate(iso) {
  if (!iso) return ''
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

export function pickLeadMagnet(text = '') {
  return /\bmeta\b|facebook|instagram|andromeda|creative/i.test(text) ? 'meta' : 'leadQuality'
}

export function ArticleCta({ variant = 'mid', title, text }) {
  return <aside className={`article-cta article-cta-${variant}`} aria-label="Book a consultation">
    <div>
      <p className="article-kicker">{variant === 'mid' ? 'Working on this now?' : 'Next step'}</p>
      <h2>{title || 'Get a second pair of eyes on your account.'}</h2>
      <p>{text || 'Book a free 30 minute call. I will look at your campaigns, tracking and lead flow and tell you what I would fix first.'}</p>
    </div>
    <div className="article-cta-actions">
      <a className="article-button primary" href={calendlyUrl} target="_blank" rel="noreferrer" data-cta="article-book">Book a free consultation</a>
      <a className="article-button secondary" href={whatsappUrl} target="_blank" rel="noreferrer" data-cta="article-whatsapp">Chat on WhatsApp</a>
    </div>
  </aside>
}

export function LeadMagnetCard({ type = 'leadQuality' }) {
  const magnet = leadMagnets[type] || leadMagnets.leadQuality
  const lead = usePdfLead({ resource: magnet.resource, formId: magnet.formId })
  const { formProps, fieldProps, errorFor, validateForm } = useInlineValidation(emailMessages)
  const inputId = `article-lead-${type}`
  return <aside className="article-lead" aria-label={magnet.resource}>
    <div>
      <p className="article-kicker">{magnet.eyebrow}</p>
      <h2>{magnet.title}</h2>
      <p>{magnet.text} <Link to={magnet.page}>Preview it online</Link>.</p>
    </div>
    {lead.status === 'ready'
      ? <div className="article-lead-ready" role="status"><strong>Your PDF is ready.</strong><a className="article-button primary" href={magnet.pdf} download>Download the PDF</a></div>
      : <form onSubmit={(event) => { event.preventDefault(); if (validateForm(event.currentTarget)) lead.submit() }} {...formProps}>
        <label htmlFor={inputId}>Work email</label>
        <div className="article-lead-row">
          <input id={inputId} type="email" required value={lead.email} {...fieldProps('email')} onChange={(event) => lead.setEmail(event.target.value)} placeholder="you@company.com" autoComplete="email" />
          <button className="article-button primary" type="submit" disabled={lead.status === 'sending'}>{lead.status === 'sending' ? 'Preparing…' : magnet.button}</button>
        </div>
        {errorFor('email')}
        <small>No spam. Just the PDF.</small>
      </form>}
  </aside>
}

const plain = (value) => value.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim()
const slugify = (value) => plain(value).toLowerCase().replace(/[^a-z0-9 ]/g, '').trim().replace(/\s+/g, '-')

// Gives every second-level heading in article HTML an id, so the contents list can link to it.
export function withHeadingIds(html = '') {
  return html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, label) => `<h2 id="${slugify(label)}">${label}</h2>`)
}

// Headings in rendered article HTML, for the contents list.
export function tocFromHtml(html = '') {
  return [...withHeadingIds(html).matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(([, id, label]) => ({ id, label: plain(label) }))
}

// Splits article HTML at the second-level heading nearest 40% of the way through.
export function splitHtmlForCta(html = '') {
  const starts = [...html.matchAll(/<h2[\s>]/g)].map((match) => match.index).filter((index) => index > 0)
  if (!starts.length) return [html, '']
  const target = html.length * 0.4
  const cut = starts.reduce((best, index) => Math.abs(index - target) < Math.abs(best - target) ? index : best, starts[0])
  return [html.slice(0, cut), html.slice(cut)]
}

// Article body from HTML, with the mid-article call to action placed between sections.
export function ArticleHtml({ html, className }) {
  const [first, rest] = splitHtmlForCta(withHeadingIds(html))
  return <>
    <div className={className} dangerouslySetInnerHTML={{ __html: first }} />
    {rest && <ArticleCta variant="mid" />}
    {rest && <div className={className} dangerouslySetInnerHTML={{ __html: rest }} />}
  </>
}

function Toc({ items }) {
  if (!items?.length) return null
  const links = items.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)
  return <>
    <nav className="article-toc article-toc-desktop" aria-label="On this page"><p>On this page</p><ol>{links}</ol></nav>
    <details className="article-toc article-toc-mobile"><summary>In this guide</summary><nav aria-label="In this guide"><ol>{links}</ol></nav></details>
  </>
}

function Faq({ items }) {
  if (!items?.length) return null
  return <section className="article-faq" id="faq" aria-labelledby="article-faq-heading">
    <p className="article-kicker">FAQ</p>
    <h2 id="article-faq-heading">Frequently asked questions</h2>
    <div>{items.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
  </section>
}

function AuthorBox() {
  return <section className="article-author" aria-label="About the author">
    <img src={contactPhoto} alt="Ashwin James" width="96" height="96" loading="lazy" />
    <div>
      <p className="article-kicker">About the author</p>
      <h2><Link to="/about">Ashwin James</Link></h2>
      <p>Performance marketing consultant in Dubai. I run Meta Ads and Google Ads for UAE businesses and connect them to tracking and CRM, so campaigns are judged on qualified leads and sales, not clicks.</p>
      <div className="article-author-links"><Link to="/about">More about me</Link><Link to="/case-studies">Case studies</Link><a href="https://www.linkedin.com/in/ashwin-james" target="_blank" rel="noopener noreferrer">LinkedIn</a></div>
    </div>
  </section>
}

export default function ArticleShell({ category, title, lede, published, updated, readTime, toc, faq, service, leadMagnet, sources, cta, topics, crumb, before, after, children }) {
  const magnet = leadMagnet || pickLeadMagnet(`${category} ${title}`)
  const showUpdated = updated && updated !== published
  return <main className="pms-blog-page article-page">
    <article className="article-shell">
      <nav className="article-breadcrumbs" aria-label="Breadcrumb"><ol><li><Link to="/">Home</Link></li><li><Link to="/blog">Blog</Link></li><li aria-current="page">{crumb || title}</li></ol></nav>
      <header className="article-hero">
        {category && <p className="article-kicker">{category}</p>}
        <h1>{title}</h1>
        {lede && <p className="article-lede">{lede}</p>}
        <div className="article-byline">
          <img src={contactPhoto} alt="" width="44" height="44" />
          <div>
            <p className="article-byline-name">By <Link to="/about">Ashwin James</Link><span> · Performance marketing consultant, Dubai</span></p>
            <p className="article-byline-meta">{published && <>Published <time dateTime={published}>{formatArticleDate(published)}</time></>}{showUpdated && <> · Updated <time dateTime={updated}>{formatArticleDate(updated)}</time></>}{readTime && <> · {readTime}</>}</p>
          </div>
        </div>
        {topics && <div className="article-topics">{topics}</div>}
      </header>
      {before}
      <div className={`article-grid${toc?.length ? '' : ' no-toc'}`}>
        <Toc items={toc} />
        <div className="article-body">
          {children}
          <LeadMagnetCard type={magnet} />
          {sources?.length > 0 && <section className="article-sources"><h2>Official references</h2><ul>{sources.map((source) => <li key={source.url}><a href={source.url}>{source.label}</a></li>)}</ul></section>}
          <Faq items={faq} />
          {service && <p className="article-service-link">Want this done for you? See <Link to={service.path}>{service.label}</Link>.</p>}
        </div>
      </div>
      {after}
      <AuthorBox />
      <ArticleCta variant="end" title={cta?.title || 'Want more qualified leads, not just more leads?'} text={cta?.text} />
    </article>
  </main>
}
