import { ButtonLink } from '@/components/button-link'
import { site } from '@/lib/content'

export function PagePlaceholder({ title }: { title: string }) {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-[1400px] flex-col justify-center px-5 py-20 md:min-h-[calc(100svh-5rem)] md:px-10">
      <span className="gold-rule h-px w-16" aria-hidden="true" />
      <h1 className="mt-6 text-balance font-display text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-none tracking-[-0.03em] text-foreground">
        {title}
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/65 md:text-lg">
        This page is still being prepared. To start a project now, message DMC on WhatsApp.
      </p>
      <div className="mt-8">
        <ButtonLink href={site.whatsappUrl} external>
          {site.whatsappLabel}
        </ButtonLink>
      </div>
    </section>
  )
}
