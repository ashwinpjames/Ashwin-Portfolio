import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { emailjsConfig } from '../config/emailjs.js'
import { trackEnquiryEvent } from '../utils/analytics.js'

// Lead-magnet forms: send the email to Ashwin through the same EmailJS template as the
// contact form, then hand the visitor the PDF. The PDF is delivered even if the email
// notification fails, so a visitor is never left with nothing.
export default function usePdfLead({ resource, formId }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const pending = useRef(false)

  const submit = async () => {
    if (pending.current) return
    pending.current = true
    setStatus('sending')
    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          name: 'PDF download',
          email: email.trim(),
          phone: '',
          company: '',
          service: resource,
          message: `Downloaded the ${resource} PDF from ${typeof window === 'undefined' ? 'the website' : window.location.pathname}.`,
        },
        { publicKey: emailjsConfig.publicKey },
      )
      trackEnquiryEvent('resource_request', formId)
    } catch (error) {
      console.error('PDF lead request failed:', error)
    } finally {
      pending.current = false
      setStatus('ready')
    }
  }

  return { email, setEmail, status, submit }
}
