'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type TraceFrameProps = {
  children: ReactNode
  className?: string
}

export function TraceFrame({ children, className }: TraceFrameProps) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      className={cn('group relative border border-gold/25 bg-background p-2.5 md:p-3', className)}
      initial="rest"
      animate="rest"
      whileHover="trace"
      whileTap="trace"
    >
      <motion.div
        className="h-full w-full"
        variants={{ rest: { scale: 1 }, trace: { scale: reduced ? 1 : 1.03 } }}
        transition={{ duration: reduced ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
      <svg
        className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible text-gold-highlight"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <motion.rect
          x="0"
          y="0"
          width="100"
          height="100"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          variants={{ rest: { pathLength: 0 }, trace: { pathLength: 1 } }}
          transition={{ duration: reduced ? 0 : 0.6, ease: 'easeOut' }}
        />
      </svg>
    </motion.div>
  )
}
