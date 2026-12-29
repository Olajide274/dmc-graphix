import type { Metadata } from 'next'
import Image from 'next/image'
import { ClosingBand } from '@/components/closing-band'
import { PageHeading } from '@/components/page-heading'
import { Reveal } from '@/components/reveal'
import { services } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'
import { cn } from '@/lib/utils'

export const metadata: Metadata = pageMetadata({
  title: 'Services',
  description:
    'Graphic design, video editing, AI-assisted films and commercials, and social media content from DMC Graphix Studios in Kaduna, Nigeria.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <section className="bg-background pb-20 md:pb-28">
        <PageHeading title="Services">
          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-foreground/70 md:mt-6 md:text-lg">
            Design, video, AI-assisted films and social media content for products, services and
            ideas.
          </p>
        </PageHeading>

        <div className="mx-auto mt-12 flex w-full max-w-[1400px] flex-col gap-16 px-5 md:mt-20 md:gap-24 md:px-10">
          {services.map((service, index) => {
            const imageFirst = index % 2 === 0
            return (
              <article
                key={service.name}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
              >
                <Reveal
                  from={imageFirst ? 'left' : 'right'}
                  className={cn(
                    'lg:row-start-1',
                    imageFirst ? 'lg:col-span-6 lg:col-start-1' : 'lg:col-span-6 lg:col-start-7',
                  )}
                >
                  <figure className="flex items-center justify-center border border-gold/25 bg-surface p-3 md:p-4">
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      width={service.image.width}
                      height={service.image.height}
                      sizes="(min-width: 1024px) 46vw, 92vw"
                      className="h-auto max-h-[62svh] w-auto max-w-full object-contain"
                    />
                  </figure>
                </Reveal>

                <Reveal
                  from={imageFirst ? 'right' : 'left'}
                  delay={0.1}
                  className={cn(
                    'lg:row-start-1',
                    imageFirst ? 'lg:col-span-5 lg:col-start-8' : 'lg:col-span-5 lg:col-start-1',
                  )}
                >
                  <h2 className="text-balance font-display text-3xl font-bold leading-[1.05] tracking-[-0.02em] text-foreground md:text-5xl">
                    {service.name}
                  </h2>
                  <ul className="mt-6 flex flex-col gap-3 border-t border-gold/15 pt-6">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-base leading-relaxed text-foreground/75 md:text-lg"
                      >
                        <span
                          className="mt-2.5 inline-block size-1.5 shrink-0 rotate-45 bg-gold"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </article>
            )
          })}
        </div>
      </section>

      <ClosingBand />
    </>
  )
}
