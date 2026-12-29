'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: ReactNode
  from?: 'left' | 'right'
  delay?: number
  className?: string
}

export function Reveal({ children, from = 'left', delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [waiting, setWaiting] = useState(false)

  // Content renders visible and is hidden only after the browser has both
  // JavaScript and IntersectionObserver, so a slow or failed script never
  // leaves the page blank.
  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (node.getBoundingClientRect().top < window.innerHeight) return

    setWaiting(true)
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setWaiting(false)
          observer.disconnect()
        }
      },
      { threshold: 0, rootMargin: '0px 0px 12% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const offset = from === 'left' ? '-56px' : '56px'

  return (
    <div
      ref={ref}
      className={cn(
        'transition-[opacity,transform] duration-[600ms] ease-out motion-reduce:transition-none',
        className,
      )}
      style={{
        opacity: waiting ? 0 : 1,
        transform: waiting ? `translateX(${offset})` : 'none',
        transitionDelay: `${delay}s`,
      }}
    >
      {children}
    </div>
  )
}
