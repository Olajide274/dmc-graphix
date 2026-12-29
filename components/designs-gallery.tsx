'use client'

import Image from 'next/image'
import { AnimatePresence } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { DesignViewer } from '@/components/design-viewer'
import { Reveal } from '@/components/reveal'
import { TraceFrame } from '@/components/trace-frame'
import type { Work } from '@/lib/content'
import { cn } from '@/lib/utils'

const placements = [
  'w-full lg:col-span-5 lg:col-start-1 lg:row-start-1',
  'w-[88%] justify-self-end md:mt-16 md:w-full md:justify-self-stretch lg:col-span-4 lg:col-start-8 lg:row-start-1 lg:mt-36',
  'w-full lg:col-span-4 lg:col-start-2 lg:row-start-2',
  'w-[92%] md:mt-16 md:w-full lg:col-span-5 lg:col-start-7 lg:row-start-2 lg:mt-28',
]

export function DesignsGallery({ works }: { works: Work[] }) {
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const closeViewer = useCallback(() => setViewerIndex(null), [])

  return (
    <section
      id="designs"
      aria-labelledby="designs-heading"
      className="scroll-mt-16 bg-background py-20 md:scroll-mt-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
        <div className="mb-10 flex items-end gap-5 md:mb-16">
          <h2
            id="designs-heading"
            className="font-display text-4xl font-bold tracking-[-0.02em] text-foreground md:text-6xl"
          >
            Designs
          </h2>
          <span className="gold-rule mb-2 hidden h-px flex-1 sm:block" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-4 lg:grid-cols-12 lg:gap-y-10">
          {works.map((work, i) => (
            <Reveal
              key={work.src}
              from={i % 2 === 0 ? 'left' : 'right'}
              className={cn(placements[i])}
            >
              <button
                type="button"
                onClick={() => setViewerIndex(i)}
                aria-haspopup="dialog"
                aria-label={`Open full-screen view of ${work.name}`}
                className="block w-full cursor-pointer text-left"
              >
                <TraceFrame>
                  <Image
                    src={work.src}
                    alt={work.alt}
                    width={work.width}
                    height={work.height}
                    sizes="(min-width: 1024px) 42vw, (min-width: 768px) 46vw, 92vw"
                    className="h-auto w-full object-contain"
                  />
                </TraceFrame>
                <div className="mt-3 flex flex-col gap-0.5 md:mt-4">
                  <span className="font-display text-base font-semibold leading-snug tracking-tight text-foreground md:text-xl">
                    {work.name}
                  </span>
                  <span className="text-xs text-foreground/55">{work.kind}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {viewerIndex !== null && (
              <DesignViewer
                key="design-viewer"
                works={works}
                index={viewerIndex}
                onIndexChange={setViewerIndex}
                onClose={closeViewer}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  )
}
