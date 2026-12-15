import { trackEnquiryEvent } from '../../utils/analytics.js'
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { emailjsConfig } from '../../config/emailjs.js'
import useInlineValidation from '../../hooks/useInlineValidation.jsx'

const initial = { name: '', email: '', phone: '', company: '', service: '', message: '' }
const messages = { name: { missing: 'Please add your name.' }, email: { missing: 'Please add your email.' }, phone: { missing: 'Please add a phone or WhatsApp number.' }, service: { missing: 'Please choose a service.' } }

export default function ContactForm() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState('idle')
  const pending = useRef(false)
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const { formProps, fieldProps, errorFor, validateForm, reset } = useInlineValidation(messages)

  const submit = async (event) => {
    event.preventDefault()
    if (pending.current) return
    if (!validateForm(event.currentTarget)) return
    pending.current = true
    setStatus('sending')

    try {
      await emailjs.send(emailjsConfig.serviceId, emailjsConfig.templateId, form, {
        publicKey: emailjsConfig.publicKey,
      })
      trackEnquiryEvent('generate_lead', 'contact')
      setStatus('success')
      setForm(initial)
      reset()
    } catch (error) {
      console.error('EmailJS enquiry failed:', error)
      setStatus('error')
    } finally {
      pending.current = false
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} {...formProps}>
      <div className="contact-form-heading">
        <p>Quick enquiry</p>
        <h2>Tell me what you need.</h2>
        <span>Usually takes less than a minute.</span>
      </div>

      <div className="contact-form-grid">
        <label>
          <span>Name</span>
          <input required value={form.name} {...fieldProps('name')} onChange={(event) => update('name', event.target.value)} placeholder="Your name" autoComplete="name" />
          {errorFor('name')}
        </label>
        <label>
          <span>Email</span>
          <input required type="email" value={form.email} {...fieldProps('email')} onChange={(event) => update('email', event.target.value)} placeholder="you@company.com" autoComplete="email" />
          {errorFor('email')}
        </label>
      </div>

      <div className="contact-form-grid">
        <label>
          <span>Phone / WhatsApp</span>
          <input required type="tel" value={form.phone} {...fieldProps('phone')} onChange={(event) => update('phone', event.target.value)} placeholder="+971 50 000 0000" autoComplete="tel" />
          {errorFor('phone')}
        </label>
        <label>
          <span>Company</span>
          <input value={form.company} onChange={(event) => update('company', event.target.value)} placeholder="Company name" autoComplete="organization" />
        </label>
      </div>

      <label>
        <span>What do you need?</span>
        <select required value={form.service} {...fieldProps('service')} onChange={(event) => update('service', event.target.value)}>
          <option value="">Select a service</option>
          <option>Meta Ads</option>
          <option>Google Ads</option>
          <option>Lead generation</option>
          <option>Landing page / CRO</option>
          <option>Analytics & tracking</option>
          <option>Website development</option>
          <option>Not sure yet</option>
        </select>
          {errorFor('service')}
      </label>

      <label>
        <span>Briefly tell me about the goal</span>
        <textarea rows="4" value={form.message} onChange={(event) => update('message', event.target.value)} placeholder="Share your website, the service you need and your main growth challenge. If you run ads, you can include your approximate monthly ad spend." />
      </label>

      <button type="submit" className="contact-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending enquiry…' : 'Send enquiry'} <span>↗</span>
      </button>

      <div aria-live="polite">
        {status === 'success' && <p className="contact-form-note">Thanks. Your enquiry has been sent successfully. I’ll get back to you soon.</p>}
        {status === 'error' && <p className="contact-form-note contact-form-note-error">Something went wrong while sending the enquiry. Please try again or contact me directly by WhatsApp or email.</p>}
      </div>
      <p className="contact-privacy">Your details are only used to respond to this enquiry.</p>
    </form>
  )
}
