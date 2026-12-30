import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { navItems, site, socials } from '@/lib/content'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gold/15 bg-background">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 py-14 md:grid-cols-12 md:gap-8 md:px-10 md:py-16">
        <div className="md:col-span-5">
          <Link href="/" className="inline-block" aria-label="DMC Graphix Studios — home">
            <Image
              src={site.logo.src}
              alt="DMC Graphix Studios"
              width={site.logo.width}
              height={site.logo.height}
              sizes="(min-width: 768px) 200px, 170px"
              className="h-auto w-[170px] object-contain md:w-[200px]"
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

          <h2 className="mt-7 font-display text-sm font-semibold tracking-tight text-gold">Follow</h2>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-foreground/70">
            {socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-highlight"
                >
                  {social.label}
                  <ArrowUpRight className="size-3.5 text-gold" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-1 px-5 pt-5 text-xs text-foreground/50 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p>
            © {year} {site.name}
          </p>
          <p>{site.location}</p>
        </div>
        <p className="px-5 pb-2 text-center text-xs leading-relaxed text-foreground/50 md:px-10">
          Website by{' '}
          <a
            href="https://wa.me/2348165212254?text=Hello%20Swift%20Digital%20Services%2C%20I%20saw%20the%20DMC%20Graphix%20Studios%20website%20and%20I%20would%20like%20a%20website%20too."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-gold underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-highlight hover:decoration-gold-highlight"
          >
            Swift Digital Services
          </a>
        </p>
      </div>
    </footer>
  )
}
