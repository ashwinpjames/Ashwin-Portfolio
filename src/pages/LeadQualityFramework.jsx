import { useState } from 'react'
import { Link } from 'react-router-dom'
import useInlineValidation from '../hooks/useInlineValidation.jsx'
import usePdfLead from '../hooks/usePdfLead.js'
import { stages, flow, practice } from '../data/leadQualityFramework.js'

const emailMessages = { email: { missing: 'Please add your work email.' } }
const leadQualityPdf = '/downloads/lead-quality-framework.pdf'


export default function LeadQualityFramework() {
  const [active, setActive] = useState(0)
  const lead = usePdfLead({ resource: 'Lead Quality Framework', formId: 'lead_quality_pdf' })
  const stage = stages[active]
  const { formProps, fieldProps, errorFor, validateForm } = useInlineValidation(emailMessages)

  const submit = (event) => {
    event.preventDefault()
    if (!validateForm(event.currentTarget)) return
    lead.submit()
  }

  return <main className="lead-quality-page">
    <section className="lq-hero"><div className="container lq-container"><p className="resources-eyebrow">Framework · Meta · Google · HubSpot</p><h1>Stop optimizing for cheap leads. <span>Measure what becomes revenue.</span></h1><p className="lq-hero-copy">A practical framework for connecting acquisition metrics with sales qualification and downstream commercial outcomes.</p><div className="lq-pills"><span>Acquisition</span><span>Qualification</span><span>Conversion</span><span>Attribution</span></div></div></section>

    <section className="lq-gap"><div className="container lq-container"><div className="lq-section-label">THE GAP</div><div className="lq-two-col"><div><h2>Most advertisers optimize the wrong end of the funnel.</h2></div><div><p>Campaigns are often judged on CPL, CTR and lead volume. Those numbers live inside Meta and Google. The harder question is what happens after the form fill.</p><p className="lq-callout">A $40 lead that closes at 25% can be cheaper than a $15 lead that closes at 2%.</p></div></div><div className="lq-contrast"><div><strong>✕ CPL alone</strong><p>Marketing sees cheap volume. Sales says the leads are bad. Neither side can prove what happened after submission.</p></div><div><strong>✓ Full thread</strong><p>Source and campaign data follow the lead into the CRM, qualification feeds back into acquisition, and revenue becomes the scaling signal.</p></div></div></div></section>

    <section className="lq-model"><div className="container lq-container"><div className="lq-section-label">THE MODEL</div><div className="lq-model-heading"><h2>Four stages. One connected thread.</h2><p>Each stage has its own metrics and system of record. The framework is the wiring between them.</p></div><div className="lq-stage-tabs">{stages.map((item, index) => <button type="button" key={item.number} className={active === index ? 'active' : ''} onClick={() => setActive(index)}><span>{item.number}</span><strong>{item.title}</strong><small>{item.system}</small></button>)}</div><article className="lq-stage-detail"><div className="lq-stage-top"><div><span className="lq-number">{stage.number}</span><p className="lq-system">{stage.system}</p><h3>{stage.title}</h3><p>{stage.summary}</p></div><div className="lq-metrics"><p>Key signals</p>{stage.metrics.map((metric) => <span key={metric}>✓ {metric}</span>)}</div></div><div className="lq-good-break"><div><span>WHAT GOOD LOOKS LIKE</span><p>{stage.good}</p></div><div><span>WHERE THIS BREAKS</span><p>{stage.breaks}</p></div></div></article></div></section>

    <section className="lq-thread"><div className="container lq-container"><div className="lq-section-label">PUTTING IT TOGETHER</div><h2>One thread. Four systems.</h2><p className="lq-intro">Every lead keeps its original source and campaign attached as it moves through qualification, conversion and attribution. Break that thread anywhere and the reports disconnect again.</p><div className="lq-table"><div className="lq-table-head"><span>Field</span><span>Captured in</span><span>Carries forward as</span></div>{flow.map((row) => <div className="lq-table-row" key={row[0]}><span>{row[0]}</span><strong>{row[1]}</strong><span>{row[2]}</span></div>)}</div><div className="lq-thread-note">The framework does not replace your ad dashboard or CRM reporting. It wires them together so a lead's source survives to its closed revenue outcome.</div></div></section>

    <section className="lq-practice"><div className="container lq-container"><div className="lq-section-label">IN PRACTICE</div><h2>Four stages. One thread.<br /><span>One number that actually matters.</span></h2><p>The goal is not to report more metrics. It is to make the original source survive far enough down the funnel to influence budget decisions.</p><div className="lq-practice-list">{stages.map((item, index) => <button type="button" key={item.number} onClick={() => { setActive(index); window.scrollTo({ top: document.querySelector('.lq-model')?.offsetTop - 80 || 0, behavior: 'smooth' }) }}><i>{item.number}</i><span><strong>{item.title}</strong> — {practice[index]}</span></button>)}</div></div></section>

    <section className="lq-download"><div className="container lq-container"><div><p className="lq-section-label">GET THE FRAMEWORK</p><h2>Want the full framework offline?</h2><p>Get the 9 page Lead Quality Framework as a printable PDF for your team.</p></div><div className="lq-form-wrap">{lead.status === 'ready' ? <div className="lq-success" role="status"><strong>Your framework is ready.</strong><span>Download the 9 page PDF below and share it with your team.</span><a className="pdf-download-link" href={leadQualityPdf} download>Download the PDF ↓</a></div> : <form onSubmit={submit} {...formProps}><label htmlFor="lq-email">Work email</label><div><input id="lq-email" type="email" value={lead.email} {...fieldProps('email')} onChange={(event) => lead.setEmail(event.target.value)} placeholder="you@company.com" autoComplete="email" required /><button type="submit" disabled={lead.status === 'sending'}>{lead.status === 'sending' ? 'Preparing…' : 'Get the framework'}</button></div>{errorFor('email')}</form>}</div></div></section>

    <section className="lq-related"><div className="container lq-container"><p className="lq-section-label">GO DEEPER</p><div className="lq-related-grid"><Link to="/resources/utm-builder"><span>UTM Builder</span><small>Make source data survive the handoff.</small><b>↗</b></Link><Link to="/services/hubspot-crm-integration"><span>HubSpot CRM & Automation</span><small>Fix what happens after lead capture.</small><b>↗</b></Link><Link to="/services/performance-marketing-services"><span>Performance & Growth Marketing</span><small>Connect acquisition to business KPIs.</small><b>↗</b></Link></div><Link className="lq-back" to="/resources">← Back to resources</Link></div></section>
  </main>
}
