'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export function EditableContactLeadForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('submitting')
    setMessage('')
    const form = event.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data?.message || 'Unable to send your message.')
      setStatus('success')
      setMessage(data?.message || 'Thanks. Your message has been received.')
      form.reset()
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'Unable to send your message.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Full name" autoComplete="name" required />
        <Field name="email" type="email" label="Email address" autoComplete="email" required />
        <Field name="phone" type="tel" label="Phone number (optional)" autoComplete="tel" />
        <Field name="subject" label="Subject (optional)" />
      </div>
      <label className="grid gap-1.5 text-sm">
        Message
        <textarea name="message" required rows={7} className="editable-field" />
      </label>
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div role="status">
        {message ? <p className={`border-l-2 px-4 py-3 text-sm ${status === 'success' ? 'border-[var(--slot4-accent)] bg-[var(--slot4-accent-soft)]' : 'border-[#9b2c1a] bg-[#f6e3dd] text-[#7a2114]'}`}>{message}</p> : null}
      </div>
      <button type="submit" disabled={status === 'submitting'} className="editable-btn w-full sm:w-fit">
        {status === 'submitting' ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
        {status === 'submitting' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}

function Field({ name, label, type = 'text', autoComplete, required = false }: { name: string; label: string; type?: string; autoComplete?: string; required?: boolean }) {
  return (
    <label className="grid gap-1.5 text-sm">
      {label}
      <input name={name} type={type} autoComplete={autoComplete} required={required} className="editable-field" />
    </label>
  )
}
