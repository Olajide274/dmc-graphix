'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ButtonLink } from '@/components/button-link'
import { navItems, site } from '@/lib/content'
import { cn } from '@/lib/utils'

function isCurrent(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader() {
  const pathname = usePathname()
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const isHome = pathname === '/'

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isHome) {
      setScrolled(false)
      return
    }
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  const solid = !isHome || scrolled

  useEffect(() => {
    if (!open) return

    const previousFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return

      const panel = panelRef.current
      if (!panel) return
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      previousFocus?.focus?.()
    }
  }, [open])

  return (
    <header
      className={cn(
        'top-0 z-50 transition-[background-color] duration-300 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:transition-colors after:duration-300 motion-reduce:transition-none motion-reduce:after:transition-none',
        isHome ? 'fixed inset-x-0' : 'sticky',
        solid
          ? 'bg-background after:bg-gold/15'
          : 'bg-linear-to-b from-background/90 via-background/50 to-transparent after:bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-4 px-5 md:px-10">
        <Link href="/" className="flex h-full items-center" aria-label="DMC Graphix Studios — home">
          <Image
            src={site.logo.src}
            alt="DMC Graphix Studios"
            width={site.logo.width}
            height={site.logo.height}
            sizes="48px"
            loading="eager"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const current = isCurrent(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? 'page' : undefined}
                className={cn(
                  'relative py-1 text-sm font-medium tracking-tight transition-colors',
                  current ? 'text-foreground' : 'text-foreground/65 hover:text-foreground',
                )}
              >
                {item.label}
                {current && (
                  <span
                    className="gold-rule absolute inset-x-0 -bottom-0.5 h-px"
                    aria-hidden="true"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden md:block">
          <ButtonLink href={site.whatsappUrl} external className="min-h-0 px-5 py-2.5 text-[13px]">
            Start a project
          </ButtonLink>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Open menu"
          className="-mr-2.5 inline-flex size-11 items-center justify-center text-foreground transition-colors hover:text-gold-highlight md:hidden"
        >
          <Menu className="size-6" aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[70] flex flex-col bg-background md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.25, ease: 'easeOut' }}
          >
            <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between px-5">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                aria-label="DMC Graphix Studios — home"
                className="flex h-full items-center"
              >
                <Image
                  src={site.logo.src}
                  alt="DMC Graphix Studios"
                  width={site.logo.width}
                  height={site.logo.height}
                  sizes="48px"
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="-mr-2.5 inline-flex size-11 items-center justify-center text-foreground transition-colors hover:text-gold-highlight"
              >
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col overflow-y-auto px-5 pt-6">
              {navItems.map((item, i) => {
                const current = isCurrent(pathname, item.href)
                return (
                  <motion.div
                    key={item.href}
                    initial={reduced ? false : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.4,
                      delay: reduced ? 0 : 0.05 + i * 0.05,
                      ease: 'easeOut',
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={current ? 'page' : undefined}
                      className={cn(
                        'flex items-baseline gap-3 border-b border-gold/10 py-4 font-display text-4xl font-bold tracking-tight transition-colors',
                        current ? 'text-gold' : 'text-foreground hover:text-gold-highlight',
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              })}
            </nav>

            <div className="mx-auto w-full max-w-[1400px] border-t border-gold/15 px-5 py-6">
              <ButtonLink href={site.whatsappUrl} external className="w-full">
                Start a project
              </ButtonLink>
              <p className="mt-4 text-sm text-foreground/60">{site.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
