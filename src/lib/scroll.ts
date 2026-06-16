'use client'

import type { ScrollToOptions } from 'lenis'
import { useCallback } from 'react'
import { useLenis } from '@/hooks/useLenis'

/** Target accepted by Lenis' `scrollTo`: a pixel value, CSS selector, or element. */
export type ScrollTarget = number | string | HTMLElement

/**
 * Returns a stable `scrollTo(target, options?)` callback wired to the app's
 * Lenis instance, for nav links, CTAs, and "back to top" controls.
 *
 * Falls back to a no-op before Lenis has mounted, so callers never need to
 * null-check the instance.
 */
export function useScrollTo() {
  const lenis = useLenis()

  return useCallback(
    (target: ScrollTarget, options?: ScrollToOptions) => {
      lenis?.scrollTo(target, options)
    },
    [lenis],
  )
}
