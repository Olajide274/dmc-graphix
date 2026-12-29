'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useId } from 'react'
import { cn } from '@/lib/utils'

type PenStrokeProps = {
  className?: string
  delay?: number
  duration?: number
}

export function PenStroke({ className, delay = 0.15, duration = 1.5 }: PenStrokeProps) {
  const gradientId = `pen-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const reduced = useReducedMotion()

  return (
    <svg
      viewBox="0 0 420 32"
      fill="none"
      aria-hidden="true"
      className={cn('h-6 w-auto overflow-visible', className)}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="420" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9A6B08" />
          <stop offset="0.45" stopColor="#E9B323" />
          <stop offset="0.78" stopColor="#FFDD6B" />
          <stop offset="1" stopColor="#E9B323" />
        </linearGradient>
      </defs>
      <motion.path
        d="M4 24 C 14 9, 30 5, 52 11 C 104 26, 158 28, 214 17 C 268 6, 322 5, 368 14 C 386 17, 402 17, 416 10"
        stroke={`url(#${gradientId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{
          duration: reduced ? 0 : duration,
          ease: [0.65, 0, 0.35, 1],
          delay: reduced ? 0 : delay,
        }}
      />
      <motion.circle
        cx="416"
        cy="10"
        r="1.7"
        fill="#FFDD6B"
        initial={reduced ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduced ? 0 : 0.2, delay: reduced ? 0 : delay + duration * 0.92 }}
      />
    </svg>
  )
}
