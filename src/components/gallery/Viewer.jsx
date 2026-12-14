import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { IconChevronLeft, IconChevronRight, IconX } from '@tabler/icons-react'

// Full-screen photo viewer: arrows, Esc and the side buttons. `items` is the list being browsed, `index` the open photo (or null).
export default function Viewer({ items, index, onClose, onStep, labelOf }) {
  const current = index === null ? null : items[index]

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [index, onClose, onStep])

  return (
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
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-5 py-4 text-white sm:px-8">
            <p className="text-xs tracking-[0.16em] text-white/60 uppercase">
              {labelOf(current.cat)} · {index + 1} / {items.length}
            </p>
            <button type="button" onClick={onClose} aria-label="Close" className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-white/20">
              <IconX size={20} stroke={1.75} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <button type="button" onClick={(e) => { e.stopPropagation(); onStep(-1) }} aria-label="Previous photo" className="absolute left-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6">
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
            <button type="button" onClick={(e) => { e.stopPropagation(); onStep(1) }} aria-label="Next photo" className="absolute right-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6">
              <IconChevronRight size={22} stroke={1.75} />
            </button>
          </div>

          <p className="px-5 py-5 text-center text-base text-white/85">{current.title}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
