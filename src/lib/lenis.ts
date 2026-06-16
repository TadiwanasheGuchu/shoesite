import type { LenisOptions } from 'lenis'

/**
 * Centralized Lenis configuration for the SoleQuest smooth-scroll system.
 *
 * Kept in one place so the whole experience shares a single scroll feel and
 * future phases (GSAP / ScrollTrigger) can tune motion from here rather than
 * sprinkling magic numbers across components.
 */
export const lenisOptions: LenisOptions = {
  // Linear interpolation intensity — lower is heavier/slower, higher is snappier.
  // 0.1 reads as fluid and high-end without feeling detached from input.
  lerp: 0.1,
  // Smooth the mouse wheel; leave native touch momentum on mobile (syncTouch off)
  // so phones keep their familiar inertial feel.
  smoothWheel: true,
  syncTouch: false,
  wheelMultiplier: 1,
  touchMultiplier: 1.5,
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  // Lenis' rAF is driven by GSAP's ticker instead (see ScrollSyncBridge), so
  // Lenis and ScrollTrigger advance on the exact same frame — no scroll jitter.
  autoRaf: false,
}

/**
 * Options applied when the user prefers reduced motion: Lenis stays mounted
 * (so programmatic scrollTo still works) but stops smoothing wheel/touch input,
 * falling back to the browser's native, instant scrolling.
 */
export const reducedMotionOptions: LenisOptions = {
  ...lenisOptions,
  smoothWheel: false,
  syncTouch: false,
}
