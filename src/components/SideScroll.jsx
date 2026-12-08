import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

// Must match the `pinned` variant in index.css.
const PINNED = '(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)'

// Holds the screen still while scrolling down slides its two sections sideways.
// On small or short screens the sections simply stack.
export default function SideScroll({ children }) {
  const wrapperRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add(PINNED, () => {
      gsap
        .timeline({ scrollTrigger: { trigger: wrapperRef.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
        // A short rest on each section, before and after the slide.
        .to(trackRef.current, { xPercent: -50, ease: 'none', duration: 0.7 }, 0.15)
        .set({}, {}, 1)
    })
    return () => media.revert()
  }, [])

  // Tabbing to something in the off-screen section scrolls it into view.
  const showFocused = (event) => {
    if (!window.matchMedia(PINNED).matches || !event.target.matches(':focus-visible')) return
    const index = [...trackRef.current.children].findIndex((child) => child.contains(event.target))
    const { top, height } = wrapperRef.current.getBoundingClientRect()
    window.scrollTo({ top: window.scrollY + top + index * (height - window.innerHeight) })
  }

  return (
    <div ref={wrapperRef} className="pinned:h-[250svh]">
      <div className="pinned:sticky pinned:top-0 pinned:h-svh pinned:overflow-clip">
        <div ref={trackRef} onFocus={showFocused} className="pinned:flex pinned:h-full pinned:w-[200%] pinned:*:w-1/2">
          {children}
        </div>
      </div>
    </div>
  )
}
