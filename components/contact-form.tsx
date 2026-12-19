'use client'

import { Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const fieldClass =
  'w-full rounded-xl border border-input bg-background/50 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none aria-invalid:border-destructive'

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'opened'>('idle')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const subject = String(data.get('subject') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    const next: Errors = {}
    if (name.length < 2) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email address.'
    if (message.length < 10) next.message = 'Please write at least 10 characters.'
    setErrors(next)
    if (Object.keys(next).length) return

    const body = `${message}\n\n— ${name} (${email})`
    const href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject || `Portfolio enquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setStatus('opened')
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4" aria-describedby="form-note">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name}>
          <input id="name" name="name" autoComplete="name" maxLength={80} placeholder="Your name" className={fieldClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={120} placeholder="you@company.com" className={fieldClass} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
        </Field>
      </div>
      <Field label="Subject" name="subject" optional>
        <input id="subject" name="subject" maxLength={120} placeholder="Internship, project, collaboration…" className={fieldClass} />
      </Field>
      <Field label="Message" name="message" error={errors.message}>
        <textarea id="message" name="message" rows={5} maxLength={2000} placeholder="Tell me a bit about what you have in mind" className={cn(fieldClass, 'resize-y')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} />
      </Field>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-xs leading-relaxed text-muted-foreground" aria-live="polite">
          {status === 'opened'
            ? 'Your email app should open with the message ready to send.'
            : 'Submitting opens your email app with this message pre-filled.'}
        </p>
        <button
          type="submit"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-violet px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          Send message
          <Send className="size-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}

function Field({
  label,
  name,
  error,
  optional,
  children,
}: {
  label: string
  name: string
  error?: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
        {optional ? <span className="font-normal text-muted-foreground"> (optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
