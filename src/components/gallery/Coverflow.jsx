import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { IconArrowLeft, IconArrowRight, IconChevronLeft, IconChevronRight, IconEye } from '@tabler/icons-react'

// The shortest signed distance round the ring.
const wrap = (d, n) => {
  let x = ((d % n) + n) % n
  if (x > n / 2) x -= n
  return x
}

// One 3D track: the front card is large and the others fan out behind it. Click a card, use the arrows, the keys or swipe.
export default function Coverflow({ items, num, title, labelOf, onOpen }) {
  const [active, setActive] = useState(0)
  const [narrow, setNarrow] = useState(false)
  const start = useRef(null)
  const n = items.length

  useEffect(() => {
    const on = () => setNarrow(window.innerWidth < 640)
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])

  const go = (d) => setActive((a) => (a + d + n) % n)
  const unit = narrow ? 70 : 150

  return (
    <div
      tabIndex={0}
      role="group"
      aria-roledescription="carousel"
      aria-label={title}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
      className="outline-none"
    >
      <div className="mx-auto mb-8 flex max-w-[80rem] flex-wrap items-center justify-between gap-3">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-[#e1e1ea] bg-white px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#111] uppercase">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#4f46e5]" />
          {num} · {title}
        </p>
        <p className="rounded-full border border-[#e1e1ea] bg-white px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#3a3b4a] uppercase" aria-live="polite">
          Slide {active + 1} / {n}
        </p>
      </div>
      <div
        className="relative mx-auto h-[26rem] max-w-[80rem] touch-pan-y select-none sm:h-[31rem]"
        style={{ perspective: '1400px' }}
        onPointerDown={(e) => (start.current = e.clientX)}
        onPointerUp={(e) => {
          if (start.current === null) return
          const dx = e.clientX - start.current
          start.current = null
          if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1)
        }}
      >
        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
          {items.map((g, i) => {
            const d = wrap(i - active, n)
            const a = Math.abs(d)
            const sign = Math.sign(d)
            const shown = a <= 3
            const front = d === 0
            return (
              <motion.div
                key={g.src}
                initial={false}
                animate={{
                  x: sign * (a ? unit * a + (narrow ? 60 : 90) : 0),
                  z: -a * 90,
                  rotateY: -sign * 34,
                  scale: 1 - a * 0.07,
                  opacity: shown ? 1 - a * 0.22 : 0,
                }}
                transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                style={{ zIndex: 10 - a, pointerEvents: shown ? 'auto' : 'none' }}
                className="absolute top-0 left-1/2 h-full w-[13.5rem] -translate-x-1/2 sm:w-[20rem]"
              >
                <div
                  role="button"
                  tabIndex={-1}
                  aria-label={front ? `Open photo: ${g.title}` : `Show photo: ${g.title}`}
                  onClick={() => (front ? onOpen(i) : setActive(i))}
                  className="group relative size-full cursor-pointer overflow-hidden rounded-[20px] border border-white/60 bg-[#e9e9f0] shadow-[0_30px_60px_-24px_rgba(18,13,51,0.5)]"
                >
                  <img src={g.src} alt={g.title} loading="lazy" draggable="false" className="size-full object-cover" />
                  <span className="absolute top-4 left-4 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm">{labelOf(g.cat)}</span>
                  <span className={`absolute top-4 right-4 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase backdrop-blur-sm ${front ? 'bg-[#a5b4fc] text-[#120d33]' : 'bg-black/45 text-white/80'}`}>{front ? 'Active' : 'Sys'}</span>
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#120d33]/90 via-[#120d33]/50 to-transparent p-5 pt-20">
                    <span className={`block text-lg leading-snug font-medium text-white transition-opacity duration-300 ${front ? 'opacity-100' : 'opacity-0'}`}>{g.title}</span>
                    {front && (
                      <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#111] uppercase">
                        View <IconEye size={16} stroke={1.8} />
                      </span>
                    )}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>

        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute top-1/2 left-2 z-20 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#d9d9e4] bg-white text-[#111] shadow-sm transition-colors hover:border-[#4f46e5] hover:text-[#4f46e5] sm:left-6">
          <IconChevronLeft size={22} stroke={1.75} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute top-1/2 right-2 z-20 grid size-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#d9d9e4] bg-white text-[#111] shadow-sm transition-colors hover:border-[#4f46e5] hover:text-[#4f46e5] sm:right-6">
          <IconChevronRight size={22} stroke={1.75} />
        </button>
      </div>

      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#d9d9e4] bg-white text-[#111] transition-colors hover:border-[#4f46e5] hover:text-[#4f46e5]">
          <IconArrowLeft size={18} stroke={1.75} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#d9d9e4] bg-white text-[#111] transition-colors hover:border-[#4f46e5] hover:text-[#4f46e5]">
          <IconArrowRight size={18} stroke={1.75} />
        </button>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-1.5 px-6" aria-hidden="true">
        {items.map((g, i) => (
          <button key={g.src} type="button" tabIndex={-1} onClick={() => setActive(i)} className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-[#4f46e5]' : 'w-1.5 bg-[#cfcfdc] hover:bg-[#a9a9bd]'}`} />
        ))}
      </div>
      <p className="mt-5 text-center text-[11px] tracking-[0.16em] text-[#6b6b7b] uppercase">Click any card, arrows or swipe to rotate in 3D depth</p>
    </div>
  )
}
