import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { IconChevronLeft, IconChevronRight, IconX } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'
import { CATEGORIES, GALLERY } from './galleryData'

const COUNT = (key) => (key === 'all' ? GALLERY.length : GALLERY.filter((g) => g.cat === key).length)

// Very tall or very wide photos are cropped a little so the columns stay even.
const ratio = (g) => Math.min(1.5, Math.max(0.75, g.w / g.h))

export default function GalleryGrid() {
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null) // index in the visible list

  const items = useMemo(() => (filter === 'all' ? GALLERY : GALLERY.filter((g) => g.cat === filter)), [filter])
  const label = (key) => CATEGORIES.find((c) => c.key === key)?.label

  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])

  // Keys and page scroll while the viewer is open.
  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, close, step])

  const current = open === null ? null : items[open]

  return (
    <MotionConfig reducedMotion="user">
      <section id="archive" className="bg-[#f7f7f7] px-5 py-16 text-[#111] sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[80rem]">
          <motion.div {...blurInView} className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#e1e1ea] bg-white px-3 py-1.5 text-xs font-medium text-[#111]">Visual archive</p>
              <h2 className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance">
                Robots, labs &amp;
                <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">student projects</span>
              </h2>
            </div>
            <p className="text-sm text-[#6b6b7b]">
              <span className="font-medium text-[#111]">{items.length}</span> {items.length === 1 ? 'photo' : 'photos'}
            </p>
          </motion.div>

          <motion.div {...blurInView} custom={0.15} role="tablist" aria-label="Filter the gallery" className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const on = filter === c.key
              return (
                <button
                  key={c.key}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFilter(c.key)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-[8px] border px-3.5 py-2 text-sm font-medium transition-colors ${
                    on ? 'border-[#4f46e5] bg-[#4f46e5] text-white' : 'border-[#e1e1ea] bg-white text-[#3a3b4a] hover:border-[#c7c3ff]'
                  }`}
                >
                  {c.label}
                  <span className={`text-xs ${on ? 'text-white/75' : 'text-[#8a8a9a]'}`}>{COUNT(c.key)}</span>
                </button>
              )
            })}
          </motion.div>

          <ul key={filter} className="mt-8 columns-2 gap-4 md:columns-3 lg:columns-4">
            {items.map((g, i) => (
              <motion.li key={g.src} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: Math.min(i, 12) * 0.04 }} className="mb-4 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`Open photo: ${g.title}`}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[14px] bg-[#e9e9f0] text-left"
                  style={{ aspectRatio: ratio(g) }}
                >
                  <img src={g.src} alt={g.title} loading="lazy" width={g.w} height={g.h} className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-[#120d33]/85 to-transparent p-4 pt-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="block text-[10px] font-semibold tracking-[0.16em] text-[#a5b4fc] uppercase">{label(g.cat)}</span>
                    <span className="mt-1 block text-sm leading-snug font-medium text-white">{g.title}</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex flex-col bg-[#0a0a0f]/95 backdrop-blur-md"
            onClick={close}
          >
            <div className="flex items-center justify-between px-5 py-4 text-white sm:px-8">
              <p className="text-xs tracking-[0.16em] text-white/60 uppercase">
                {label(current.cat)} · {open + 1} / {items.length}
              </p>
              <button type="button" onClick={close} aria-label="Close" className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-white/20">
                <IconX size={20} stroke={1.75} />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
              <button type="button" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous photo" className="absolute left-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6">
                <IconChevronLeft size={22} stroke={1.75} />
              </button>
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-full max-w-full rounded-[12px] object-contain"
                />
              </AnimatePresence>
              <button type="button" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next photo" className="absolute right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6">
                <IconChevronRight size={22} stroke={1.75} />
              </button>
            </div>

            <p className="px-5 py-5 text-center text-base text-white/85">{current.title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
