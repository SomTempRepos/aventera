import { useEffect, useState } from 'react'

/**
 * Returns true once the page has been scrolled past `threshold` pixels.
 * Used by the Header to switch to a solid/elevated background on scroll.
 */
export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > threshold : false
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}
