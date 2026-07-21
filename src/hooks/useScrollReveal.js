import { useEffect, useRef } from 'react'

export function useScrollReveal(options = { threshold: 0.15 }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible')
          // Stop observing once revealed
          observer.unobserve(entry.target)
        }
      })
    }, options)

    observer.observe(element)
    
    return () => {
      if (element) observer.unobserve(element)
    }
  }, [options.threshold])

  return ref
}
