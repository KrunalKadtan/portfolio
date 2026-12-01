import { useEffect, useRef } from 'react'

export function useScrollReveal(options = { threshold: 0.15 }) {
  const ref = useRef(null)
  const threshold = options.threshold ?? 0.15

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible')
          } else {
            entry.target.classList.remove('reveal--visible')
          }
        })
      },
      { threshold }
    )

    observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [threshold])

  return ref
}
