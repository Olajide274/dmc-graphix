import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: 'gold' | 'outline'
  external?: boolean
  className?: string
}

export function ButtonLink({
  href,
  children,
  variant = 'gold',
  external = false,
  className,
}: ButtonLinkProps) {
  const classes = cn(
    'inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold tracking-tight transition-[filter,color,border-color,background-color] duration-200 active:translate-y-px sm:px-5',
    variant === 'gold' && 'gold-fill text-background hover:brightness-110',
    variant === 'outline' &&
      'border border-gold/40 text-foreground hover:border-gold hover:text-gold-highlight',
    className,
  )

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}
