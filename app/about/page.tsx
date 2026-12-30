import type { Metadata } from 'next'
import Image from 'next/image'
import { ClosingBand } from '@/components/closing-band'
import { PageHeading } from '@/components/page-heading'
import { Reveal } from '@/components/reveal'
import { about } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'DMC Graphix Studios is a creative production studio in Kaduna, Nigeria, making design, video and AI-assisted films for clients nationwide.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <section className="bg-background pb-20 md:pb-28">
        <PageHeading title="About" />

        <div className="mx-auto mt-10 w-full max-w-[1400px] px-5 md:mt-14 md:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-6">
              <figure className="border border-gold/25 bg-surface p-2.5 md:p-3">
                <Image
                  src={about.founder.src}
                  alt={about.founder.alt}
                  width={about.founder.width}
                  height={about.founder.height}
                  preload
                  sizes="(min-width: 1024px) 50vw, 92vw"
                  className="h-auto w-full"
                />
              </figure>
            </Reveal>

            <Reveal
              from="right"
              delay={0.1}
              className="lg:col-span-5 lg:col-start-8 lg:self-center"
            >
              <p className="text-pretty text-xl leading-relaxed text-foreground/85 md:text-2xl md:leading-relaxed">
                {about.intro}
              </p>

              <section
                aria-labelledby="about-founder-heading"
                className="mt-8 border-t border-gold/15 pt-8 md:mt-10 md:pt-10"
              >
                <h2
                  id="about-founder-heading"
                  className="text-balance font-display text-3xl font-bold tracking-[-0.02em] text-foreground md:text-4xl"
                >
                  {about.founder.heading}
                </h2>
                <p className="mt-3 font-display text-xl font-semibold tracking-tight text-gold md:text-2xl">
                  {about.founder.name}
                </p>
                <p className="mt-4 text-pretty text-base leading-relaxed text-foreground/75 md:text-lg md:leading-relaxed">
                  {about.founder.bio}
                </p>
              </section>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 md:mt-24 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 className="text-balance font-display text-4xl font-bold tracking-[-0.02em] text-foreground md:text-6xl">
                {about.processHeading}
              </h2>
            </Reveal>

            <Reveal from="right" delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <ol className="relative flex flex-col">
                <span
                  aria-hidden="true"
                  className="gold-line-y absolute bottom-3 left-2 top-3 w-px"
                />
                {about.process.map((step, index) => (
                  <li key={step} className="relative flex items-start gap-5 pb-9 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="relative z-10 mt-1 flex size-4 shrink-0 rotate-45 items-center justify-center border border-gold bg-background"
                    >
                      <span className="size-1.5 bg-gold" />
                    </span>
                    <div>
                      <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-1 text-balance font-display text-xl font-semibold leading-snug tracking-tight text-foreground md:text-2xl">
                        {step}
                      </h3>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingBand />
    </>
  )
}
