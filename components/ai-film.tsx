'use client'

import Image from 'next/image'
import { Play } from 'lucide-react'
import { useState } from 'react'
import { ButtonLink } from '@/components/button-link'
import { zombieFilm } from '@/lib/content'

export function AiFilm() {
  const [loaded, setLoaded] = useState(false)

  return (
    <section
      aria-labelledby="film-heading"
      className="relative overflow-hidden border-y border-gold/20 bg-surface"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(55% 75% at 72% 50%, color-mix(in srgb, var(--gold) 14%, transparent), transparent 70%)',
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:col-start-1">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
            {zombieFilm.kicker}
          </p>
          <h2
            id="film-heading"
            className="mt-3 text-balance font-display text-[clamp(2.75rem,8vw,4rem)] font-bold leading-[0.98] tracking-[-0.02em] text-foreground md:text-6xl"
          >
            {zombieFilm.title}
          </h2>
          <p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-foreground/70 md:text-lg">
            An original AI film by DMC Graphix Studios. Tap the poster to play it here.
          </p>
          <div className="mt-8">
            <ButtonLink href={zombieFilm.watchUrl} external>
              Watch on YouTube
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
            <div className="relative aspect-[9/16] w-full overflow-hidden border border-gold/25 bg-background">
              {loaded ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${zombieFilm.youtubeId}?autoplay=1&playsinline=1&rel=0`}
                  title={`${zombieFilm.title} — original AI film`}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setLoaded(true)}
                  aria-label={`Play ${zombieFilm.title}`}
                  className="group absolute inset-0 block h-full w-full cursor-pointer"
                >
                  <Image
                    src={zombieFilm.poster}
                    alt=""
                    fill
                    unoptimized
                    sizes="(min-width: 640px) 380px, 90vw"
                    className="object-cover"
                  />
                  <span
                    className="absolute inset-0 bg-linear-to-t from-background/80 via-background/10 to-background/30"
                    aria-hidden="true"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex size-16 items-center justify-center border border-gold-highlight/60 bg-background/75 text-gold-highlight transition-colors group-hover:border-gold-highlight group-hover:bg-gold group-hover:text-background">
                      <Play className="size-6 translate-x-0.5" fill="currentColor" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              )}
            </div>
            <p className="mt-3 text-center text-xs uppercase tracking-[0.18em] text-foreground/50">
              Short film · 9:16
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
