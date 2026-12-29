'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Play, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Reveal } from '@/components/reveal'
import type { ConceptCommercial } from '@/lib/content'
import { cn } from '@/lib/utils'

export function ConceptCommercials({ works }: { works: ConceptCommercial[] }) {
  const [playing, setPlaying] = useState<ConceptCommercial | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const closeVideo = useCallback(() => setPlaying(null), [])

  return (
    <section
      id="commercials"
      aria-labelledby="commercials-heading"
      className="scroll-mt-16 bg-background py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
        <div className="mb-10 flex items-end gap-5 md:mb-16">
          <h2
            id="commercials-heading"
            className="text-balance font-display text-4xl font-bold tracking-[-0.02em] text-foreground md:text-6xl"
          >
            Concept commercials
          </h2>
          <span className="gold-rule mb-2 hidden h-px flex-1 sm:block" aria-hidden="true" />
        </div>

        <div className="flex flex-col gap-16 md:gap-24">
          {works.map((work, i) => {
            const fromLeft = i % 2 === 0
            return (
              <article
                key={work.src}
                className="grid grid-cols-1 items-end gap-x-8 gap-y-5 lg:grid-cols-12"
              >
                <Reveal
                  from={fromLeft ? 'left' : 'right'}
                  className={cn(
                    'lg:row-start-1',
                    fromLeft ? 'lg:col-span-7 lg:col-start-1' : 'lg:col-span-7 lg:col-start-6',
                  )}
                >
                  <figure className="flex items-center justify-center border border-gold/25 bg-surface p-3 md:p-4">
                    <div className="relative max-w-full">
                      <Image
                        src={work.src}
                        alt={work.alt}
                        width={work.width}
                        height={work.height}
                        sizes="(min-width: 1024px) 56vw, 100vw"
                        className="h-auto max-h-[78svh] w-auto max-w-full object-contain"
                      />
                      {work.videoUrl ? (
                        <button
                          type="button"
                          onClick={() => setPlaying(work)}
                          aria-label={`Play the ${work.name} commercial`}
                          className="group absolute bottom-4 left-4 inline-flex cursor-pointer items-center gap-3 border border-gold-highlight/50 bg-background/80 py-2 pl-2 pr-4 text-sm font-semibold text-foreground transition-colors hover:border-gold-highlight hover:bg-gold hover:text-background"
                        >
                          <span className="flex size-9 items-center justify-center bg-gold text-background transition-colors group-hover:bg-background group-hover:text-gold-highlight">
                            <Play
                              className="size-4 translate-x-px"
                              fill="currentColor"
                              aria-hidden="true"
                            />
                          </span>
                          Watch commercial
                        </button>
                      ) : null}
                    </div>
                  </figure>
                </Reveal>

                <Reveal
                  from={fromLeft ? 'right' : 'left'}
                  delay={0.1}
                  className={cn(
                    'lg:row-start-1',
                    fromLeft ? 'lg:col-span-4 lg:col-start-9' : 'lg:col-span-4 lg:col-start-1',
                  )}
                >
                  <div className="pb-1 lg:pb-2">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
                      {work.kind}
                    </p>
                    <h3 className="mt-3 text-balance font-display text-3xl font-bold tracking-[-0.02em] text-foreground md:text-5xl">
                      {work.name}
                    </h3>
                    <p className="mt-3 max-w-sm text-pretty text-base leading-relaxed text-foreground/70 md:text-lg">
                      {work.blurb}
                    </p>
                  </div>
                </Reveal>
              </article>
            )
          })}
        </div>

        <p className="mt-14 border-t border-gold/15 pt-6 text-sm leading-relaxed text-foreground/55 md:mt-20">
          Self-initiated concepts for fictional brands, not commissioned client work.
        </p>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {playing && (
              <ConceptVideoDialog
                key={playing.src}
                work={playing}
                onClose={closeVideo}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  )
}

function ConceptVideoDialog({
  work,
  onClose,
}: {
  work: ConceptCommercial
  onClose: () => void
}) {
  const reduced = useReducedMotion()

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const trigger = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      trigger?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${work.name} concept commercial`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.25, ease: 'easeOut' }}
      onClick={onClose}
    >
      <div className="relative w-full max-w-4xl" onClick={(event) => event.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="font-display text-base font-semibold tracking-tight text-foreground md:text-lg">
            {work.name}
          </p>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close video"
            className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border border-gold/25 text-foreground transition-colors hover:border-gold hover:text-gold-highlight"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <video
          src={work.videoUrl}
          controls
          autoPlay
          playsInline
          className="max-h-[75svh] w-full border border-gold/25 bg-background"
        />
      </div>
    </motion.div>
  )
}
