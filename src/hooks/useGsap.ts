'use client'

// Importing the lib for its side effect guarantees GSAP plugins are registered
// before any component runs an animation through this hook.
import '@/lib/gsap'

/**
 * Stable internal entry point for GSAP's React hook.
 *
 * `useGSAP` is a drop-in for `useLayoutEffect` that scopes and auto-reverts any
 * GSAP animations/ScrollTriggers created inside it — run all tween setup here.
 *
 * @example
 * const ref = useRef<HTMLDivElement>(null)
 * useGSAP(() => { fadeUp('.headline') }, { scope: ref })
 */
export { useGSAP } from '@gsap/react'
