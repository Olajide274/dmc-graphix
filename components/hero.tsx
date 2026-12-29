'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ButtonLink } from '@/components/button-link'
import { PenStroke } from '@/components/pen-stroke'
import { TraceFrame } from '@/components/trace-frame'
import { site, type Work } from '@/lib/content'

const SLIDE_DURATION = 5000
const TOUCH_PAUSE_MS = 4000

export function Hero({ works }: { works: Work[] }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hoverPaused, setHoverPaused] = useState(false)
  const [touchPaused, setTouchPaused] = useState(false)
  const prefersReduced = useReducedMotion()
  const barRefs = useRef<Array<HTMLSpanElement | null>>([])
  const progressRef = useRef(0)
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const active = works[index]
  const running = playing && !hoverPaused && !touchPaused

  useEffect(() => {
    if (prefersReduced) setPlaying(false)
  }, [prefersReduced])

  useEffect(() => {
    progressRef.current = 0
    barRefs.current.forEach((bar) => {
      if (bar) bar.style.transform = 'scaleX(0)'
    })
  }, [index])

  useEffect(() => {
    if (!running) return

    let frame = 0
    let last = performance.now()

    const tick = (now: number) => {
      const delta = Math.min(now - last, 100)
      last = now
      progressRef.current += delta / SLIDE_DURATION

      if (progressRef.current >= 1) {
        progressRef.current = 0
        setIndex((current) => (current + 1) % works.length)
      } else {
        const bar = barRefs.current[index]
        if (bar) bar.style.transform = `scaleX(${progressRef.current})`
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [running, index, works.length])

  useEffect(
    () => () => {
      if (resumeTimer.current) clearTimeout(resumeTimer.current)
    },
    [],
  )

  const goTo = useCallback(
    (next: number) => {
      if (next === index) {
        progressRef.current = 0
        const bar = barRefs.current[index]
        if (bar) bar.style.transform = 'scaleX(0)'
        return
      }
      setIndex(next)
    },
    [index],
  )

  const pauseForTouch = useCallback(() => {
    setTouchPaused(true)
    if (resumeTimer.current) clearTimeout(resumeTimer.current)
    resumeTimer.current = setTimeout(() => setTouchPaused(false), TOUCH_PAUSE_MS)
  }, [])

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-[1400px] grid-cols-1 items-center gap-x-10 gap-y-4 px-5 pb-5 pt-3 md:min-h-[calc(100svh-5rem)] md:px-10 md:pb-10 md:pt-6 lg:grid-cols-12 lg:gap-y-0 lg:pb-14 lg:pt-8">
        <div
          className="order-1 flex flex-col items-center lg:order-2 lg:col-span-6 lg:col-start-7 lg:items-end"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured work"
        >
          <div className="hero-figure">
            <div
              className="relative aspect-[4/5] w-full"
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setHoverPaused(true)
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === 'mouse') setHoverPaused(false)
              }}
              onPointerDown={(event) => {
                if (event.pointerType !== 'mouse') pauseForTouch()
              }}
            >
              <TraceFrame className="h-full w-full">
                <div className="relative h-full w-full">
                  {works.map((work, i) => (
                    <motion.div
                      key={work.src}
                      className="absolute inset-0"
                      initial={false}
                      animate={{ opacity: i === index ? 1 : 0 }}
                      transition={{ duration: prefersReduced ? 0 : 1, ease: 'easeInOut' }}
                      aria-hidden={i !== index}
                    >
                      <Image
                        src={work.src}
                        alt={i === index ? work.alt : ''}
                        fill
                        sizes="(min-width: 1024px) 34vw, (min-width: 768px) 42vw, 80vw"
                        preload={i === 0}
                        className="object-contain"
                      />
                    </motion.div>
                  ))}
                </div>
              </TraceFrame>
            </div>

            <div className="mt-2 w-full">
              <div className="flex items-center justify-between gap-3 text-xs text-foreground/55">
                <span>{active.kind}</span>
                <span className="tabular-nums">
                  {String(index + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')}
                </span>
              </div>

              <p className="mt-1 min-h-[2.75rem] font-display text-base font-semibold leading-tight tracking-tight text-foreground sm:min-h-[1.75rem] md:text-xl">
                {active.name}
              </p>

              <div className="mt-2 flex items-center gap-2">
                {works.map((work, i) => (
                  <button
                    key={work.src}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${work.name}`}
                    aria-current={i === index ? 'true' : undefined}
                    className="flex h-6 flex-1 cursor-pointer items-center"
                  >
                    <span className="relative block h-[3px] w-full overflow-hidden bg-gold/20">
                      <span
                        ref={(node) => {
                          barRefs.current[i] = node
                        }}
                        className="gold-rule absolute inset-0 origin-left will-change-transform"
                        style={{ transform: 'scaleX(0)' }}
                      />
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPlaying((value) => !value)}
                  aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                  className="ml-1 inline-flex size-8 shrink-0 cursor-pointer items-center justify-center border border-gold/25 text-gold-highlight transition-colors hover:border-gold"
                >
                  {playing ? (
                    <Pause className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="size-3.5 translate-x-px" aria-hidden="true" />
                  )}
                </button>
              </div>
              <p className="sr-only" aria-live="polite">
                Now showing {active.name}
              </p>
            </div>
          </div>
        </div>

        <div className="order-2 lg:order-1 lg:col-span-6 lg:pr-6">
          <PenStroke className="w-[240px] max-w-full md:w-[280px]" />
          <p className="mt-2 flex items-center gap-2 text-sm text-foreground/65">
            <span className="inline-block size-1.5 rotate-45 bg-gold" aria-hidden="true" />
            Creative studio, {site.location}
          </p>
          <h1
            id="hero-heading"
            className="mt-2 text-balance font-display text-[clamp(2rem,7.8vw,3rem)] font-bold leading-[1.02] tracking-[-0.02em] text-foreground md:mt-3 lg:text-[clamp(3rem,4.8vw,4.6rem)]"
          >
            Your idea, made <span className="text-gold">impossible to scroll past</span>
          </h1>
          <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-foreground/70 md:mt-5 md:text-lg">
            Design, video and AI-assisted films by DMC Graphix Studios.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-7">
            <ButtonLink href="#designs">See the work</ButtonLink>
            <ButtonLink href={site.whatsappUrl} external variant="outline">
              Message on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
