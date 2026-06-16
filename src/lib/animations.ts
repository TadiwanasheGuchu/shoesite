'use client'

import { gsap, ScrollTrigger } from '@/lib/gsap'

/**
 * Centralized motion tokens and reusable animation builders.
 *
 * All helpers here are meant to be called *inside* a `useGSAP(() => { ... })`
 * scope so the resulting tweens and ScrollTriggers are auto-cleaned on unmount.
 * Keeping durations/eases in one place gives the whole site a consistent feel
 * and a single dial to tune per the roadmap's premium motion bar.
 */
export const DURATION = {
  fast: 0.4,
  base: 0.7,
  slow: 1.1,
} as const

export const EASE = {
  out: 'power3.out',
  inOut: 'power2.inOut',
  soft: 'power1.out',
} as const

type RevealVars = gsap.TweenVars & {
  /** Element that triggers the reveal; defaults to the animated target. */
  trigger?: ScrollTrigger.Vars['trigger']
  /** ScrollTrigger start position. @default 'top 80%' */
  start?: ScrollTrigger.Vars['start']
}

/**
 * Fade + rise a target into place. Use for on-load / enter animations.
 */
export function fadeUp(target: gsap.TweenTarget, vars: gsap.TweenVars = {}) {
  return gsap.from(target, {
    autoAlpha: 0,
    y: 32,
    duration: DURATION.base,
    ease: EASE.out,
    ...vars,
  })
}

/**
 * Fade + rise a target the first time it scrolls into view.
 */
export function scrollFadeUp(
  target: gsap.TweenTarget,
  { trigger, start = 'top 80%', ...vars }: RevealVars = {},
) {
  return gsap.from(target, {
    autoAlpha: 0,
    y: 40,
    duration: DURATION.slow,
    ease: EASE.out,
    ...vars,
    scrollTrigger: {
      trigger: trigger ?? (target as ScrollTrigger.Vars['trigger']),
      start,
      once: true,
    },
  })
}

/**
 * Thin factory for a standalone ScrollTrigger (pinning, scrubbed timelines,
 * progress callbacks). Prefer the helpers above for simple reveals.
 */
export function createScrollTrigger(vars: ScrollTrigger.Vars) {
  return ScrollTrigger.create(vars)
}
