import type { ReactNode } from 'react'
import { RoutePen } from '@/components/route-pen'

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <RoutePen />
    </>
  )
}
