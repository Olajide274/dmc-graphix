'use client'

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  from?: 'left' | 'right'
  delay?: number
  className?: string
}

const EASE = [0.25, 0.1, 0.25, 1] as const

export function Reveal({ children, from = 'left', delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const [armed, setArmed] = useState(false)

  // Content renders visible and is hidden only once JavaScript is running, so a
  // slow or failed script never leaves the page blank.
  useEffect(() => {
    const node = ref.current
    if (!node || reduced) return
    if (node.getBoundingClientRect().top >= window.innerHeight) setArmed(true)
  }, [reduced])

  const hidden = armed && !inView && !reduced
  const offset = from === 'left' ? -56 : 56

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1, x: hidden ? offset : 0 }}
      transition={hidden ? { duration: 0 } : { duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}
