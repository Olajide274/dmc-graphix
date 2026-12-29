import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { navItems, site } from '@/lib/content'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gold/15 bg-background">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 py-14 md:grid-cols-12 md:gap-8 md:px-10 md:py-16">
        <div className="md:col-span-5">
          <Link href="/" className="inline-block" aria-label="DMC Graphix Studios — home">
            <Image
              src="/images/logo-trim.jpg"
              alt="DMC Graphix Studios"
              width={1131}
              height={970}
              sizes="(min-width: 768px) 200px, 170px"
              className="h-auto w-[170px] md:w-[200px]"
            />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-foreground/65">
            Design, video and AI-assisted films by DMC Graphix Studios. {site.location}.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <h2 className="font-display text-sm font-semibold tracking-tight text-gold">Pages</h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-foreground/70">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-gold-highlight"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="font-display text-sm font-semibold tracking-tight text-gold">Start a project</h2>
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-gold-highlight"
          >
            Message on WhatsApp
            <ArrowUpRight className="size-4 text-gold" aria-hidden="true" />
          </a>
          <p className="mt-5 text-sm text-foreground/65">{site.location}</p>
        </div>
      </div>

      <div className="border-t border-gold/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-1 px-5 py-5 text-xs text-foreground/50 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p>
            © {year} {site.name}
          </p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  )
}
