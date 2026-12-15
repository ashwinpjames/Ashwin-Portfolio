import { useCallback, useId, useState } from 'react'

// Checks each field as the visitor leaves it and shows the message under the
// field, instead of waiting for the browser's pop-up on submit.
const phoneDigits = (value) => value.replace(/\D/g, '').length

function messageFor(field, messages = {}) {
  const value = field.value.trim()
  const custom = messages[field.name] || {}
  if (field.required && !value) return custom.missing || 'Please fill in this field.'
  if (!value) return ''
  if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return custom.invalid || 'Enter an email like you@company.com.'
  if (field.type === 'tel' && (phoneDigits(value) < 7 || phoneDigits(value) > 15)) return custom.invalid || 'Enter a full number, like +971 50 000 0000.'
  return ''
}

export default function useInlineValidation(messages) {
  const id = useId()
  const [errors, setErrors] = useState({})

  const check = useCallback((field) => {
    if (!field?.name) return ''
    const message = messageFor(field, messages)
    setErrors((current) => (current[field.name] === message ? current : { ...current, [field.name]: message }))
    return message
  }, [messages])

  // On blur, only flag a field that has something in it; empty required
  // fields are flagged on submit, so tabbing through the form stays quiet.
  const onBlur = useCallback((event) => {
    if (!event.target.name) return
    if (event.target.value.trim() || errors[event.target.name]) check(event.target)
  }, [check, errors])

  // Once a field shows an error, re-check it as the visitor types so the
  // message clears the moment the value becomes valid.
  const onInput = useCallback((event) => {
    if (errors[event.target.name]) check(event.target)
  }, [check, errors])

  const validateForm = useCallback((form) => {
    let firstInvalid = null
    for (const field of form.elements) {
      if (!field.name || field.disabled || !['INPUT', 'SELECT', 'TEXTAREA'].includes(field.tagName)) continue
      if (check(field) && !firstInvalid) firstInvalid = field
    }
    firstInvalid?.focus()
    return !firstInvalid
  }, [check])

  const reset = useCallback(() => setErrors({}), [])

  const fieldProps = (name) => ({
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  })

  const errorFor = (name) => errors[name]
    ? <small className="field-error" id={`${id}-${name}-error`}>{errors[name]}</small>
    : null

  // Spread on the <form>: blur and input events bubble up from every field.
  const formProps = { noValidate: true, onBlur, onInput }

  return { formProps, fieldProps, errorFor, validateForm, reset }
}
