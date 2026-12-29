import type { ReactNode } from 'react'

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="mx-auto w-full max-w-[1400px] px-5 pt-12 md:px-10 md:pt-20">
      <div className="flex items-end gap-5">
        <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-none tracking-[-0.03em] text-foreground">
          {title}
        </h1>
        <span className="gold-rule mb-3 hidden h-px flex-1 sm:block" aria-hidden="true" />
      </div>
      {children}
    </header>
  )
}
