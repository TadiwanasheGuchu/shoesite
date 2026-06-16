'use client'

import { useEffect } from 'react'
import { useLenis } from '@/hooks/useLenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'

/**
 * Bridges Lenis and GSAP so scroll-linked animations stay frame-perfect.
 *
 * - GSAP's ticker drives Lenis' `raf` (Lenis' own rAF is disabled via
 *   `autoRaf: false`), making the ticker the single animation clock.
 * - Every Lenis scroll update refreshes ScrollTrigger so pinned/scrubbed
 *   animations track the smoothed scroll position exactly.
 *
 * Renders nothing; must live inside the Lenis provider to read its instance.
 */
export default function ScrollSyncBridge() {
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return

    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)

    const raf = (time: number) => lenis.raf(time * 1000) // ticker time is seconds; Lenis wants ms
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', onScroll)
      gsap.ticker.remove(raf)
    }
  }, [lenis])

  return null
}
