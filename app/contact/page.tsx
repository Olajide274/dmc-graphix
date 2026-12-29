import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { PageHeading } from '@/components/page-heading'
import { Reveal } from '@/components/reveal'
import { contactEntries } from '@/lib/content'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description:
    'Contact DMC Graphix Studios in Kaduna, Nigeria: WhatsApp 07038396984, phone 09117474801, email, TikTok and LinkedIn.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <section className="bg-background pb-20 md:pb-28">
      <PageHeading title="Contact">
        <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-foreground/70 md:mt-6 md:text-lg">
          Tell me what you need. Fill in the form and it opens WhatsApp with your answers in a
          message.
        </p>
      </PageHeading>

      <div className="mx-auto mt-10 grid w-full max-w-[1400px] grid-cols-1 gap-12 px-5 md:mt-14 md:px-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
          <ContactForm />
        </Reveal>

        <Reveal
          from="right"
          delay={0.1}
          className="lg:col-span-4 lg:col-start-9 lg:row-start-1"
        >
          <h2 className="font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
            Contact details
          </h2>
          <ul className="mt-4 flex flex-col divide-y divide-gold/10 border-y border-gold/10">
            {contactEntries.map((entry) => (
              <li key={entry.label} className="flex flex-col gap-1 py-4">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
                  {entry.label}
                </span>
                {entry.href ? (
                  <a
                    href={entry.href}
                    {...(entry.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="inline-flex w-fit max-w-full items-center gap-1.5 break-words text-base text-foreground/85 transition-colors hover:text-gold-highlight md:text-lg"
                  >
                    {entry.value}
                    {entry.external && (
                      <ArrowUpRight className="size-4 shrink-0 text-gold" aria-hidden="true" />
                    )}
                  </a>
                ) : (
                  <span className="text-base text-foreground/85 md:text-lg">{entry.value}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
