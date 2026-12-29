'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Maximize2, RotateCcw, RotateCw, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { novel } from '@/lib/content'
import { cn } from '@/lib/utils'

const FLIP_TRANSITION = { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }

const hiddenFace = {
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
} as const

export function NanoEngineCard() {
  const reduced = useReducedMotion()
  const [flipped, setFlipped] = useState(false)
  const [readerOpen, setReaderOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const frontRef = useRef<HTMLButtonElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const lastFlipped = useRef(flipped)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    // Only react to a real flip; focusing on mount scrolls the page down to the card.
    if (lastFlipped.current === flipped) return
    lastFlipped.current = flipped
    if (flipped) backRef.current?.focus()
    else frontRef.current?.focus()
  }, [flipped])

  const closeReader = useCallback(() => setReaderOpen(false), [])

  return (
    <figure className="mx-auto w-full max-w-[340px] border border-gold/30 bg-surface p-3">
      <div className="relative aspect-[2/3] w-full" style={{ perspective: '1600px' }}>
        <motion.div
          className="relative h-full w-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={reduced ? { duration: 0 } : FLIP_TRANSITION}
        >
          <div
            className={cn('absolute inset-0', flipped && 'pointer-events-none')}
            aria-hidden={flipped}
            style={hiddenFace}
          >
            <button
              ref={frontRef}
              type="button"
              onClick={() => setFlipped(true)}
              tabIndex={flipped ? -1 : 0}
              aria-label={`${novel.title} cover. Flip to read the back.`}
              className="block h-full w-full cursor-pointer border border-gold/20 bg-background p-1.5 md:p-2"
            >
              <span className="relative block h-full w-full">
                <Image
                  src={novel.cover.src}
                  alt={novel.cover.alt}
                  fill
                  sizes="(min-width: 1024px) 320px, 80vw"
                  className="object-contain"
                />
              </span>
            </button>
          </div>

          <div
            className={cn('absolute inset-0', !flipped && 'pointer-events-none')}
            aria-hidden={!flipped}
            style={{ ...hiddenFace, transform: 'rotateY(180deg)' }}
          >
            <button
              ref={backRef}
              type="button"
              onClick={() => setReaderOpen(true)}
              tabIndex={flipped ? 0 : -1}
              aria-haspopup="dialog"
              aria-label={`${novel.title} back cover with the synopsis. Open full screen to read it.`}
              className="block h-full w-full cursor-pointer border border-gold/20 bg-background p-1.5 md:p-2"
            >
              <span className="relative block h-full w-full">
                <Image
                  src={novel.back.src}
                  alt={novel.back.alt}
                  fill
                  sizes="(min-width: 1024px) 320px, 80vw"
                  className="object-contain"
                />
              </span>
            </button>
          </div>
        </motion.div>
      </div>

      <figcaption className="mt-3 flex min-h-8 items-center justify-between gap-3 px-0.5">
        {flipped ? (
          <>
            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 text-xs font-medium text-foreground/70 transition-colors hover:text-gold-highlight"
            >
              <RotateCcw className="size-3.5 text-gold" aria-hidden="true" />
              Show cover
            </button>
            <button
              type="button"
              onClick={() => setReaderOpen(true)}
              className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 text-xs font-medium text-gold-highlight transition-colors hover:text-foreground"
            >
              <Maximize2 className="size-3.5" aria-hidden="true" />
              Read full screen
            </button>
          </>
        ) : (
          <p className="flex items-center gap-1.5 text-xs text-foreground/60">
            <RotateCw className="size-3.5 text-gold" aria-hidden="true" />
            Tap to read the back
          </p>
        )}
      </figcaption>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {readerOpen && <NanoEngineReader key="nano-reader" onClose={closeReader} />}
          </AnimatePresence>,
          document.body,
        )}
    </figure>
  )
}

function NanoEngineReader({ onClose }: { onClose: () => void }) {
  const reduced = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const trigger = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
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
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      trigger?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="nano-reader-heading"
      className="fixed inset-0 z-[100] flex flex-col bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.2, ease: 'easeOut' }}
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-3 px-5 py-3 md:px-8 md:py-4">
        <h2
          id="nano-reader-heading"
          className="min-w-0 font-display text-base font-semibold tracking-tight text-foreground md:text-lg"
        >
          {novel.title}
          <span className="hidden font-sans text-sm font-normal text-foreground/55 sm:inline">
            {' '}
            · back cover
          </span>
        </h2>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((value) => !value)}
            aria-pressed={zoomed}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 border border-gold/25 px-3 text-sm font-medium text-foreground transition-colors hover:border-gold hover:text-gold-highlight"
          >
            {zoomed ? (
              <ZoomOut className="size-4" aria-hidden="true" />
            ) : (
              <ZoomIn className="size-4" aria-hidden="true" />
            )}
            {zoomed ? 'Fit to screen' : 'Zoom in'}
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close full-screen view"
            className="inline-flex size-11 cursor-pointer items-center justify-center border border-gold/25 text-foreground transition-colors hover:border-gold hover:text-gold-highlight"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="relative min-h-0 flex-1">
        <div
          className={cn(
            'h-full w-full overscroll-contain',
            zoomed ? 'overflow-auto' : 'overflow-hidden',
          )}
        >
          <div
            className={cn(
              'flex min-h-full min-w-full p-3 md:p-6',
              zoomed ? 'w-max items-start' : 'h-full items-center justify-center',
            )}
          >
            <Image
              src={novel.back.src}
              alt={novel.back.alt}
              width={novel.back.width}
              height={novel.back.height}
              sizes="(min-width: 1024px) 900px, 100vw"
              className={cn(
                'h-auto',
                zoomed ? 'max-w-none' : 'max-h-full w-auto max-w-full object-contain',
              )}
            />
          </div>
        </div>
      </div>

      <p className="mx-auto w-full max-w-[1400px] px-5 pb-5 text-center text-xs leading-relaxed text-foreground/55 md:px-8">
        {zoomed
          ? 'Scroll to read the full page, or choose Fit to screen to see the whole cover.'
          : 'Choose Zoom in for larger text.'}
      </p>
    </motion.div>
  )
}
