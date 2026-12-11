import { useEffect, useRef, useState } from 'react'
import { VALUES } from './values'

// Eight strips side by side (stacked on phones). The one pointed at opens and plays.
export default function ValueStrips() {
  const listRef = useRef(null)
  const videoRefs = useRef([])
  const [active, setActive] = useState(0)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(listRef.current)
    return () => observer.disconnect()
  }, [])

  // Only the open strip plays, and only while the strips are on screen.
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    videoRefs.current.forEach((video, i) => {
      // play() is refused if the visitor switches again before it starts; that is fine.
      if (i === active && inView && !still) video.play().catch(() => {})
      else video.pause()
    })
  }, [active, inView])

  return (
    <ul ref={listRef} className="flex flex-col gap-2 lg:h-[clamp(26rem,calc(100svh-9rem),36rem)] lg:flex-row">
      {VALUES.map(([title, text], i) => {
        const open = i === active
        const number = String(i + 1).padStart(2, '0')
        return (
          <li
            key={title}
            className={`relative min-w-0 overflow-hidden rounded-[20px] border bg-white/[0.06] transition-[flex-grow,height,border-color] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] lg:h-auto lg:basis-0 ${
              open ? 'h-96 border-brand-light/70 lg:grow-[7]' : 'h-20 border-white/15 lg:grow'
            }`}
          >
            <video
              ref={(el) => (videoRefs.current[i] = el)}
              src={`/values/${title.toLowerCase()}.mp4`}
              poster={`/values/${title.toLowerCase()}.jpg`}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover"
            />

            {/* Frosted over while closed; only shaded behind the words while open. */}
            <div className={`absolute inset-0 bg-night/55 backdrop-blur-[3px] transition-opacity duration-700 ${open ? 'opacity-0' : ''}`} />
            <div className={`absolute inset-0 bg-linear-to-t from-night via-night/30 to-transparent transition-opacity duration-700 ${open ? '' : 'opacity-0'}`} />

            {/* The name of a closed strip: upright on wide screens, on its side in the row. */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 flex items-center gap-4 px-5 transition-opacity duration-300 lg:flex-col lg:justify-between lg:px-0 lg:py-6 ${open ? 'opacity-0' : 'delay-300'}`}
            >
              <span className="text-sm font-semibold text-brand-light">{number}</span>
              <span className="text-lg font-medium tracking-tight whitespace-nowrap lg:rotate-180 lg:[writing-mode:vertical-rl]">
                {title}
              </span>
            </div>

            {/* A fixed width, so the words do not rewrap while the strip is opening. */}
            <div
              className={`absolute bottom-0 left-0 w-full p-6 transition-[opacity,translate,filter] duration-500 lg:w-[26rem] lg:p-8 ${
                open ? 'blur-none delay-300' : 'translate-y-4 opacity-0 blur-md'
              }`}
            >
              <p className="text-sm font-semibold text-brand-light">{number}</p>
              <h3 className="mt-2 text-3xl font-medium tracking-tight">{title}</h3>
              <p className="mt-2 max-w-sm text-base leading-relaxed text-white/80">{text}</p>
            </div>

            {/* Lies over the whole strip, for mouse, touch and keyboard alike. */}
            <button
              type="button"
              aria-label={`Show ${title}`}
              aria-pressed={open}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className="absolute inset-0 cursor-pointer rounded-[20px] focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-inset"
            />
          </li>
        )
      })}
    </ul>
  )
}
