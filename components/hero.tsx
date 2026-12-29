'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { Fragment, useEffect, useState } from 'react'
import { ButtonLink } from '@/components/button-link'
import { site, type Work } from '@/lib/content'

const SLIDE_INTERVAL_MS = 2000

const MOBILE_FADE_MASK = 'linear-gradient(to bottom, #000 62%, transparent 100%)'

export function Hero({ works }: { works: Work[] }) {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  const count = works.length

  useEffect(() => {
    if (count < 2) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [count])

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-background"
    >
      {works.map((work, i) => {
        const active = i === index
        const fade = {
          initial: false,
          animate: { opacity: active ? 1 : 0 },
          transition: { duration: reduced ? 0 : 0.6, ease: 'easeInOut' as const },
        }

        if (work.mobileSrc) {
          return (
            <Fragment key={work.src}>
              <motion.div className="absolute inset-0 hidden md:block" {...fade}>
                <Image
                  src={work.src}
                  alt={work.alt}
                  fill
                  sizes="100vw"
                  preload
                  className="object-cover"
                />
              </motion.div>
              <motion.div
                className="absolute inset-x-0 top-0 h-[65%] overflow-hidden md:hidden"
                aria-hidden={!active}
                {...fade}
              >
                <Image
                  src={work.mobileSrc}
                  alt={work.alt}
                  fill
                  sizes="100vw"
                  preload
                  className="object-cover object-bottom"
                  style={{
                    maskImage: MOBILE_FADE_MASK,
                    WebkitMaskImage: MOBILE_FADE_MASK,
                  }}
                />
              </motion.div>
            </Fragment>
          )
        }

        return (
          <motion.div key={work.src} className="absolute inset-0" {...fade}>
            <Image
              src={work.src}
              alt={work.alt}
              fill
              sizes="100vw"
              preload
              className="object-cover"
            />
          </motion.div>
        )
      })}

      <div
        className="absolute inset-0 hidden bg-linear-to-t from-background via-background/75 to-background/15 md:block"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 md:hidden"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(to top, var(--background) 0%, color-mix(in srgb, var(--background) 82%, transparent) 26%, transparent 56%)',
        }}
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
