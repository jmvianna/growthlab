import { useEffect } from 'react'

export function useFadeUp() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    document.querySelectorAll('.fade-up, .fade-up--stagger').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}
