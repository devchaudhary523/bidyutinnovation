import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { STAGES } from './pathwayRoles'

const GAP = 22
const STEP_MS = 2200

// Four stage cards piled up; the front one sinks to the back, then the next comes forward.
// When the lens changes (lessons, projects...) the pile is dealt again.
export default function PathwayStack({ role }) {
  const [front, setFront] = useState(0)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduced) return
    const id = setTimeout(() => setFront((f) => (f + 1) % STAGES.length), STEP_MS)
    return () => clearTimeout(id)
  }, [front, reduced])

  return (
    <div className="relative mx-auto mt-2 h-[15.5rem] max-w-[34rem] sm:h-[14.5rem]" style={{ paddingTop: GAP * 3 }}>
      <AnimatePresence mode="wait">
        <motion.div key={role.view} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="relative h-full">
          {STAGES.map((stage, i) => {
            const pos = (i - front + STAGES.length) % STAGES.length
            return (
              <motion.article
                key={stage}
                aria-hidden={pos !== 0}
                initial={{ y: 60, opacity: 0, scale: 0.9 }}
                animate={{ y: -pos * GAP, scale: 1 - pos * 0.05, opacity: 1 - pos * 0.18 }}
                transition={{ type: 'spring', stiffness: 150, damping: 22, delay: pos * 0.06 }}
                style={{ zIndex: STAGES.length - pos, transformOrigin: 'top center' }}
                className="absolute inset-x-0 bottom-0 flex h-[10.5rem] flex-col rounded-[12px] border border-white/15 bg-linear-to-br from-[#2a2275] to-[#17114a] p-5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)]"
              >
                <div className={`transition-opacity duration-500 ${pos === 0 ? 'opacity-100' : 'opacity-0'}`}>
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#a5b4fc]">
                    STAGE {String(i + 1).padStart(2, '0')} · {role.view.toUpperCase()}
                  </span>
                  <h3 className="mt-2 text-lg leading-snug font-medium text-white">{stage}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/65">{role.notes[i]}</p>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
