'use client'

import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(callback: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

// Assume motion is allowed during SSR; the client reconciles on first paint.
function getServerSnapshot() {
  return false
}

/**
 * Reactively tracks the user's `prefers-reduced-motion` setting.
 *
 * Uses `useSyncExternalStore` so the subscription is SSR-safe and avoids
 * setState-in-effect cascading renders.
 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
