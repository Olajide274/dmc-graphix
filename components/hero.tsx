'use client'

import Image from 'next/image'
import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { ButtonLink } from '@/components/button-link'
import { site, type Work } from '@/lib/content'
import { cn } from '@/lib/utils'

const SLIDE_INTERVAL_MS = 2600

export function Hero({ works }: { works: Work[] }) {
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (prefersReduced) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % works.length)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [prefersReduced, works.length])

  // Read the preference only after mount so server and client markup stay identical.
  const reduced = mounted && !!prefersReduced
  const stills = reduced ? works.slice(0, 1) : works
  const activeIndex = reduced ? 0 : index % works.length

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-background"
    >
      {stills.map((work, i) => (
        <Image
          key={work.src}
          src={work.src}
          alt=""
          fill
          sizes="100vw"
          preload
          aria-hidden="true"
          className={cn(
            'object-cover',
            !reduced && 'transition-opacity duration-[600ms] ease-in-out',
            i === activeIndex ? 'opacity-100' : 'opacity-0',
          )}
        />
      ))}

      <div
        className="absolute inset-0 bg-linear-to-t from-background via-background/75 to-background/15"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-10 md:px-10 md:pb-16">
        <p className="flex items-center gap-2 text-sm text-foreground/75">
          <span className="inline-block size-1.5 rotate-45 bg-gold" aria-hidden="true" />
          Creative studio, {site.location}
        </p>
        <h1
          id="hero-heading"
          className="mt-2 max-w-4xl text-balance font-display text-[clamp(2.25rem,8.5vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.02em] text-foreground md:mt-3 md:text-[clamp(3rem,5.4vw,5.25rem)]"
        >
          Your idea, made <span className="text-gold">impossible to scroll past</span>
        </h1>
        <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-foreground/80 md:mt-5 md:text-lg">
          Design, video and AI-assisted films by DMC Graphix Studios.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-8">
          <ButtonLink href="#designs">See the work</ButtonLink>
          <ButtonLink href={site.whatsappUrl} external variant="outline">
            Message on WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
