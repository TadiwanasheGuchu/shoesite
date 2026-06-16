'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

/**
 * Single GSAP registration point for the app.
 *
 * Importing from `@/lib/gsap` (instead of `gsap` directly) guarantees plugins
 * are registered exactly once and keeps them from being tree-shaken away.
 * Registration is guarded for SSR since ScrollTrigger touches `window`.
 */
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP)
}

export { gsap, ScrollTrigger }
