'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useState } from 'react'

let lastPath: string | null = null

export function RoutePen() {
  const pathname = usePathname()
  const reduced = useReducedMotion()
  const gradientId = `route-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const [sweep, setSweep] = useState<string | null>(null)

  useEffect(() => {
    if (lastPath !== null && lastPath !== pathname && !reduced) {
      setSweep(pathname)
    }
    lastPath = pathname
  }, [pathname, reduced])

  if (!sweep) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[80]" aria-hidden="true">
      <svg
        viewBox="0 0 1200 18"
        preserveAspectRatio="none"
        fill="none"
        className="h-4 w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#9A6B08" />
            <stop offset="0.5" stopColor="#E9B323" />
            <stop offset="1" stopColor="#FFDD6B" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 10 C 150 2, 300 16, 450 10 C 600 4, 750 16, 900 10 C 1020 5, 1110 9, 1200 8"
          stroke={`url(#${gradientId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 1 }}
          animate={{ pathLength: 1, opacity: [1, 1, 0] }}
          transition={{
            pathLength: { duration: 0.9, ease: 'easeInOut' },
            opacity: { duration: 0.6, delay: 0.9, ease: 'easeOut' },
          }}
          onAnimationComplete={() => setSweep(null)}
        />
      </svg>
    </div>
  )
}
