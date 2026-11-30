'use client'

import { useEffect } from 'react'

/*
 * Every fresh load opens at the hero. The inline script in layout.tsx handles this before
 * paint; this runs again after hydration because Next can restore the #hash and jump to it.
 */
export default function LoadAtTop() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])
  return null
}
