'use client'

import { ReactLenis } from 'lenis/react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { lenisOptions, reducedMotionOptions } from '@/lib/lenis'
import ScrollSyncBridge from '@/providers/ScrollSyncBridge'

/**
 * App-wide smooth scrolling provider.
 *
 * Wraps the tree in a single root Lenis instance (driving the window scroll)
 * and exposes it through Lenis' context so any client component can call
 * `useLenis()` to read scroll state or scroll programmatically.
 *
 * Respects `prefers-reduced-motion`: when set, smoothing is disabled and the
 * browser's native scrolling takes over while the instance stays available.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const reducedMotion = useReducedMotion()

  return (
    <ReactLenis root options={reducedMotion ? reducedMotionOptions : lenisOptions}>
      <ScrollSyncBridge />
      {children}
    </ReactLenis>
  )
}
