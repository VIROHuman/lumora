import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scroll-reveal: adds the `in` class to any element carrying
 * `data-reveal` when it enters the viewport. Re-runs on route change
 * so new pages animate too. Respects prefers-reduced-motion.
 */
export default function useReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = document.querySelectorAll('[data-reveal]')
    if (reduce) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.12 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [pathname])
}
