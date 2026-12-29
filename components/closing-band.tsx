import { ButtonLink } from '@/components/button-link'
import { site } from '@/lib/content'

export function ClosingBand() {
  return (
    <section aria-labelledby="closing-heading" className="relative bg-surface">
      <div className="gold-rule absolute inset-x-0 top-0 h-px" aria-hidden="true" />
      <div className="mx-auto flex max-w-[1400px] flex-col items-start gap-8 px-5 py-14 md:flex-row md:items-center md:justify-between md:gap-12 md:px-10 md:py-16">
        <h2
          id="closing-heading"
          className="max-w-3xl text-balance font-display text-[clamp(2.1rem,5vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.02em] text-foreground"
        >
          Have something to promote?
        </h2>
        <ButtonLink
          href={site.whatsappUrl}
          external
          className="shrink-0 px-6 py-3.5 text-base"
        >
          {site.whatsappLabel}
        </ButtonLink>
      </div>
    </section>
  )
}
