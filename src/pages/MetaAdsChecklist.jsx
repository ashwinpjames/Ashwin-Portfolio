import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import useInlineValidation from '../hooks/useInlineValidation.jsx'
import usePdfLead from '../hooks/usePdfLead.js'
import { stages } from '../data/metaAdsChecklist.js'

const emailMessages = { email: { missing: 'Please add your work email.' } }
const metaChecklistPdf = '/downloads/meta-ads-launch-checklist.pdf'


export default function MetaAdsChecklist() {
  const [checked, setChecked] = useState({})
  const lead = usePdfLead({ resource: 'Meta Ads Launch Checklist', formId: 'meta_checklist_pdf' })
  const { formProps, fieldProps, errorFor, validateForm } = useInlineValidation(emailMessages)
  const total = stages.reduce((sum, stage) => sum + stage.items.length, 0)
  const completed = Object.values(checked).filter(Boolean).length
  const percent = Math.round((completed / total) * 100)
  const score = percent

  const findings = useMemo(() => {
    return stages.map((stage) => {
      const done = stage.items.filter((_, index) => checked[`${stages.indexOf(stage)}-${index}`]).length
      const rate = Math.round((done / stage.items.length) * 100)
      return { ...stage, done, rate }
    })
  }, [checked])

  const toggle = (stageIndex, itemIndex) => setChecked((current) => ({ ...current, [`${stageIndex}-${itemIndex}`]: !current[`${stageIndex}-${itemIndex}`] }))
  const reset = () => setChecked({})

  return <main className="meta-checklist-page">
    <section className="meta-checklist-hero"><div className="container"><p className="resources-eyebrow">Free resource · Meta Ads</p><h1>Is your Meta Ads campaign <span>actually ready?</span></h1><p>Work through the 10-stage checklist before launch, then use it to spot gaps after the campaign goes live.</p><div className="meta-checklist-stats"><span><strong>10</strong> stages</span><span><strong>{total}</strong> checks</span><span><strong>Free</strong> to use</span></div></div></section>
    <section className="meta-checklist-workspace"><div className="container meta-checklist-layout">
      <div className="meta-checklist-main"><div className="meta-progress-card"><div><span>Campaign readiness</span><strong>{percent}%</strong></div><div className="meta-progress-track"><i style={{ width: `${percent}%` }} /></div><p>{completed === 0 ? 'Start with the first stage and work through the checklist.' : completed === total ? 'Everything is checked. Your checklist is complete.' : `${completed} of ${total} checks completed.`}</p></div>
      {stages.map((stage, stageIndex) => <section className="meta-stage" key={stage.title}><div className="meta-stage-heading"><span>{String(stageIndex + 1).padStart(2, '0')}</span><div><h2>{stage.title}</h2><p>{stage.items.length} checks</p></div><b>{findings[stageIndex].rate}%</b></div><div className="meta-checks">{stage.items.map((item, itemIndex) => { const id = `${stageIndex}-${itemIndex}`; return <label className={checked[id] ? 'checked' : ''} key={id}><input type="checkbox" checked={Boolean(checked[id])} onChange={() => toggle(stageIndex, itemIndex)} /><span>{item}</span></label> })}</div></section>)}
      </div>
      <aside className="meta-checklist-side"><div className="meta-score-card"><p>Your readiness score</p><strong>{score}</strong><span>/ 100</span><div className="meta-score-bar"><i style={{ width: `${score}%` }} /></div><small>{score >= 80 ? 'Strong foundation' : score >= 50 ? 'Some gaps to fix' : 'Start with the basics'}</small></div><div className="meta-findings-card"><p>Stage breakdown</p>{findings.map((stage) => <div key={stage.title}><span>{stage.title}</span><b>{stage.rate}%</b></div>)}</div><button className="meta-reset" type="button" onClick={reset}>Reset checklist</button></aside>
    </div></section>
    <section className="meta-download"><div className="container"><div><p className="resources-eyebrow">Take it with you</p><h2>Want the printable checklist?</h2><p>Get the full Meta Ads Launch Checklist as a PDF so you can use it before every campaign launch.</p></div><div className="meta-lead-form">{lead.status === 'ready' ? <div className="meta-form-success" role="status"><strong>Your checklist is ready.</strong><span>Download the PDF below. Keep it open before every launch.</span><a className="pdf-download-link" href={metaChecklistPdf} download>Download the PDF ↓</a></div> : <form onSubmit={(event) => { event.preventDefault(); if (validateForm(event.currentTarget)) lead.submit() }} {...formProps}><label htmlFor="meta-checklist-email">Work email</label><div><input id="meta-checklist-email" type="email" required value={lead.email} {...fieldProps('email')} onChange={(event) => lead.setEmail(event.target.value)} placeholder="you@company.com" autoComplete="email" /><button type="submit" disabled={lead.status === 'sending'}>{lead.status === 'sending' ? 'Preparing…' : 'Get the PDF →'}</button></div>{errorFor('email')}<small>No spam. Just the checklist.</small></form>}</div></div></section>
    <section className="meta-service-cta"><div className="container"><p className="resources-eyebrow">Need help with the gaps?</p><h2>Turn the checklist into a campaign that can actually perform.</h2><p>If the audit exposes issues with tracking, creative, targeting or lead quality, we can work through them together.</p><Link to="/services/meta-ads">Explore Meta Ads Management →</Link></div></section>
    <div className="container meta-bottom-nav"><Link to="/resources">← Back to resources</Link></div>
  </main>
}
