'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Work } from '@/lib/content'

type DesignViewerProps = {
  works: Work[]
  index: number
  onIndexChange: (index: number) => void
  onClose: () => void
}

export function DesignViewer({ works, index, onIndexChange, onClose }: DesignViewerProps) {
  const prefersReduced = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [direction, setDirection] = useState(1)
  const work = works[index]

  const go = useCallback(
    (step: number) => {
      setDirection(step)
      onIndexChange((index + step + works.length) % works.length)
    },
    [index, onIndexChange, works.length],
  )

  useEffect(() => {
    const active = document.activeElement as HTMLElement | null
    const trigger = (active?.closest('button') as HTMLElement | null) ?? active
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      trigger?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key === 'ArrowLeft') {
        go(-1)
        return
      }
      if (event.key === 'ArrowRight') {
        go(1)
        return
      }
      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled])'))
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [go, onClose])

  const variants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: prefersReduced ? 0 : dir * 36,
    }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({
      opacity: 0,
      x: prefersReduced ? 0 : dir * -36,
    }),
  }

  const arrowButton =
    'inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border border-gold/25 text-gold-highlight transition-colors hover:border-gold hover:bg-gold/10'

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${work.name}, enlarged view`}
      className="fixed inset-0 z-[100] flex flex-col bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.25, ease: 'easeOut' }}
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 py-3 md:px-8 md:py-4">
        <p className="text-sm tabular-nums text-foreground/60">
          {String(index + 1).padStart(2, '0')} / {String(works.length).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="inline-flex size-11 cursor-pointer items-center justify-center border border-gold/25 text-foreground transition-colors hover:border-gold hover:text-gold-highlight"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <div className="absolute inset-x-4 inset-y-2 md:inset-x-16 md:inset-y-4">
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.div
              key={work.src}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: prefersReduced ? 0 : 0.3, ease: 'easeOut' }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -64 || info.velocity.x < -480) go(1)
                else if (info.offset.x > 64 || info.velocity.x > 480) go(-1)
              }}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
              style={{ touchAction: 'pan-y' }}
            >
              <Image
                src={work.src}
                alt={work.alt}
                fill
                sizes="100vw"
                preload
                draggable={false}
                className="pointer-events-none select-none object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-3 border-t border-gold/15 px-5 py-4 md:px-8">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous design"
          className={arrowButton}
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <p className="min-w-0 flex-1 truncate text-center font-display text-base font-semibold tracking-tight md:text-lg">
          {work.name}
        </p>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next design"
          className={arrowButton}
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  )
}
