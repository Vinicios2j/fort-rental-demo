import { useEffect } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Revela elementos [data-reveal] ao entrarem na viewport. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/** Parallax suave: aplica --py em camadas [data-depth] dentro do container. */
export function useParallax(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return
    const layers = Array.from(root.querySelectorAll<HTMLElement>('[data-depth]'))
    let frame = 0
    const update = () => {
      frame = 0
      const rect = root.getBoundingClientRect()
      if (rect.bottom < 0) return
      const y = Math.min(Math.max(-rect.top, 0), rect.height)
      layers.forEach((l) => {
        const depth = Number(l.dataset.depth) || 0
        l.style.setProperty('--py', `${(y * depth).toFixed(1)}px`)
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [ref])
}
