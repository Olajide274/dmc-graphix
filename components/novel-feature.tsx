import { ButtonLink } from '@/components/button-link'
import { NanoEngineCard } from '@/components/nano-engine-card'
import { Reveal } from '@/components/reveal'
import { novel } from '@/lib/content'

export function NovelFeature() {
  return (
    <section aria-labelledby="novel-heading" className="bg-background py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-6 lg:col-start-1">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
            {novel.genre}
          </p>
          <h2
            id="novel-heading"
            className="mt-3 text-balance font-display text-[clamp(2.75rem,7vw,5rem)] font-bold leading-[0.98] tracking-[-0.03em] text-foreground"
          >
            {novel.title}
          </h2>
          <p className="mt-4 text-base text-foreground/65 md:text-lg">
            by {novel.author}, serialized on {novel.platform}
          </p>
          <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-foreground/70 md:text-lg">
            {novel.blurb}
          </p>
          <div className="mt-8">
            <ButtonLink href={novel.url} external>
              Read Nano Engine
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal from="right" delay={0.1} className="lg:col-span-4 lg:col-start-9">
          <NanoEngineCard />
        </Reveal>
      </div>
    </section>
  )
}
