import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const HEADER_OFFSET = 88

/**
 * Smoothly scrolls to an in-page "#section" anchor. If the visitor is on
 * a different route (e.g. a service detail page), it navigates home first
 * and then scrolls once the homepage sections have mounted.
 */
export function useScrollToSection() {
  const navigate = useNavigate()
  const location = useLocation()

  return useCallback(
    (href: string) => {
      if (!href.startsWith('#')) {
        navigate(href)
        return
      }

      const id = href.slice(1)

      const scrollToId = () => {
        const el = document.getElementById(id)
        if (!el) return
        const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
        window.scrollTo({ top, behavior: 'smooth' })
      }

      if (location.pathname !== '/') {
        navigate('/')
        window.setTimeout(scrollToId, 60)
      } else {
        scrollToId()
      }
    },
    [navigate, location.pathname]
  )
}
