import { useEffect, useRef } from 'react'

export function useFadeIn() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const el = ref.current
    if (el) {
      el.querySelectorAll('.fade-in').forEach((child) => observer.observe(child))
    }

    return () => observer.disconnect()
  }, [])

  return ref
}
