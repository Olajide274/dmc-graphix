'use client'

import type { FormEvent } from 'react'
import { services, site } from '@/lib/content'

function readField(data: FormData, key: string) {
  const value = data.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    const lines = [
      'Hello DMC, I would like to start a project.',
      '',
      `Name: ${readField(data, 'name')}`,
      `Service: ${readField(data, 'service')}`,
      `Brief: ${readField(data, 'brief')}`,
    ]
    const deadline = readField(data, 'deadline')
    if (deadline) lines.push(`Deadline: ${deadline}`)

    const url = `${site.whatsappChatUrl}?text=${encodeURIComponent(lines.join('\n'))}`
    const opened = window.open(url, '_blank')
    if (opened) {
      opened.opener = null
    } else {
      window.location.href = url
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium text-foreground/80">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="w-full border border-gold/20 bg-surface px-3.5 py-3 text-base text-foreground focus:border-gold"
        />
      </div>

      <fieldset className="flex flex-col gap-1.5">
        <legend className="text-sm font-medium text-foreground/80">What do you need?</legend>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {services.map((service) => (
            <label
              key={service.name}
              className="relative flex cursor-pointer items-center gap-2.5 border border-gold/20 px-3.5 py-3 text-sm leading-snug text-foreground/80 transition-colors hover:border-gold/50 has-[:checked]:border-gold has-[:checked]:bg-surface has-[:checked]:text-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold-highlight"
            >
              <input
                type="radio"
                name="service"
                value={service.name}
                required
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rotate-45 border border-gold/60 peer-checked:bg-gold"
              />
              {service.name}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="brief" className="text-sm font-medium text-foreground/80">
          Brief
        </label>
        <textarea
          id="brief"
          name="brief"
          required
          rows={5}
          placeholder="What are you promoting, and what should it say or show?"
          className="w-full resize-y border border-gold/20 bg-surface px-3.5 py-3 text-base leading-relaxed text-foreground placeholder:text-foreground/35 focus:border-gold"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="deadline" className="text-sm font-medium text-foreground/80">
          Deadline <span className="font-normal text-foreground/50">(optional)</span>
        </label>
        <input
          id="deadline"
          name="deadline"
          type="text"
          placeholder="e.g. before 20 January"
          className="w-full border border-gold/20 bg-surface px-3.5 py-3 text-base text-foreground placeholder:text-foreground/35 focus:border-gold"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <button
          type="submit"
          className="gold-fill inline-flex min-h-11 shrink-0 items-center justify-center px-5 py-2.5 text-sm font-semibold tracking-tight text-background transition-[filter] hover:brightness-110 active:translate-y-px"
        >
          Send on WhatsApp
        </button>
        <p className="text-sm leading-relaxed text-foreground/60">
          Opens WhatsApp with these answers in a message. Nothing is sent from this page.
        </p>
      </div>
    </form>
  )
}
