'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  from?: 'left' | 'right'
  delay?: number
  className?: string
}

export function Reveal({ children, from = 'left', delay = 0, className }: RevealProps) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, x: from === 'left' ? -56 : 56 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0 : 0.6, ease: 'easeOut', delay: reduced ? 0 : delay }}
    >
      {children}
    </motion.div>
  )
}
