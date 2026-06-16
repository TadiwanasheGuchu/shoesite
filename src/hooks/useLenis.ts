'use client'

/**
 * Stable internal entry point for accessing the Lenis instance.
 *
 * Re-exported from the official `lenis/react` binding so app code imports from
 * `@/hooks/useLenis` and we keep a single seam to swap or extend later.
 *
 * @example Read scroll state on every frame
 * useLenis((lenis) => { if (lenis.progress === 1) console.log('at the end') })
 *
 * @example Access the instance imperatively
 * const lenis = useLenis()
 * lenis?.scrollTo('#features')
 */
export { useLenis } from 'lenis/react'
