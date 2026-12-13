import { useEffect, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'

// Word for word from the "What Our Educational Partners Say" block on the old Schools page.
const QUOTES = [
  {
    name: 'Mrs. Nidhi Chaudhary',
    role: 'Teacher',
    school: 'Little Wonders School',
    text: 'Bidyut Innovative Lab is an awesome place. It has exciting gadgets and inventions that make learning easier and more enjoyable. The staff is friendly, and the hands-on activities are truly helpful.',
  },
  {
    name: 'Mrs. Manju Dogra',
    role: 'Principal',
    school: 'DAV BDL Public School',
    text: 'Bidyut Innovation is a wonderful platform. Their team is knowledgeable, supportive, and always ready to help. Their videos, kits, and practical guidance have been extremely valuable for our children, and we are grateful to work with such a capable team.',
  },
  {
    name: 'Mr. Selvin Bernardr',
    role: 'Technology Director',
    school: 'St. Vincent Pallotti School',
    text: 'Bidyut Innovation provided exceptional products for our cutting-edge robotics lab, which was inaugurated in January 2024. Their informative training clearly highlighted the importance of robotics across education, healthcare, and commercial domains.',
  },
  {
    name: 'Mrs. Aruna Rao',
    school: 'Laurels School',
    text: 'Introducing critical thinking to young children without creating performance pressure is difficult. Bidyut Innovations made it simple through well-planned activities that build clear thinking and confidence.',
  },
]
const N = QUOTES.length
const AUTOPLAY_MS = 4000
// Position of card i relative to the centred one, wrapping round so both sides stay filled: -2, -1, 0, 1 for four cards.
const offsetOf = (i, active) => ((((i - active + N / 2) % N) + N) % N) - N / 2

const initials = (name) =>
  name
    .replace(/^(Mrs|Mr|Ms|Dr)\.?\s+/i, '')
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')

function Quote({ q }) {
  return (
    <figure className="flex h-full flex-col rounded-[14px] bg-[#e6e9f4] p-6 text-[#111] sm:p-7">
      <div className="flex items-start gap-4">
        <span aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#7c3aed] to-[#4f46e5] text-lg font-medium text-white">
          {initials(q.name)}
        </span>
        <figcaption className="ml-auto text-right">
          <span className="block text-xl leading-tight font-medium">{q.name}</span>
          <span className="mt-1 block text-xs leading-snug text-[#5b5d6e]">{q.role ?? q.school}</span>
        </figcaption>
      </div>
      <blockquote className="mt-6 text-[0.95rem] leading-relaxed">
        <span aria-hidden="true" className="mr-1 align-top text-3xl leading-none font-semibold text-[#6b74c9]">“</span>
        {q.text}
      </blockquote>
      {q.role && <p className="mt-auto pt-5 text-right text-xs tracking-wide text-[#8b8da0] uppercase">{q.school}</p>}
    </figure>
  )
}

export default function Testimonials() {
  const [{ active, prev }, setPos] = useState({ active: 0, prev: 0 })
  const [paused, setPaused] = useState(false)
  const go = (i) => setPos((s) => ({ active: (i + N) % N, prev: s.active }))
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Moves on by itself; the clock restarts whenever a card is chosen, and waits while the pointer is over the cards.
  useEffect(() => {
    if (paused || reduced) return
    const id = setTimeout(() => setPos((s) => ({ active: (s.active + 1) % N, prev: s.active })), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [active, paused, reduced])

  return (
    <MotionConfig reducedMotion="user">
      <section id="testimonials" className="overflow-hidden bg-white px-5 py-20 text-[#111] sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[80rem] text-center">
          <motion.p {...blurInView} className="flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.2em] text-[#8b8da0] uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-[#4f46e5]" />
            Testimonials
          </motion.p>
          <motion.h2
            {...blurInView}
            custom={0.1}
            className="mx-auto mt-5 max-w-3xl text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance"
          >
            What Our <span className="text-[#4f46e5]">Educational Partners</span> Say
          </motion.h2>
          <motion.p {...blurInView} custom={0.2} className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5b5d6e]">
            Discover the experiences of educators and educational institutions that have engaged with Bidyut Innovation’s Robotics, AI,
            and hands-on learning programmes.
          </motion.p>
        </div>

        <motion.div
          {...blurInView}
          custom={0.2}
          role="group"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mx-auto mt-14 h-[26rem] max-w-[90rem] sm:h-[25rem] lg:mt-16"
        >
          {QUOTES.map((q, i) => {
            const off = offsetOf(i, active)
            const near = Math.abs(off) <= 1
            // a card wrapping round the back jumps instead of flying across the others
            const wrapped = Math.abs(off - offsetOf(i, prev)) > N / 2
            return (
              <motion.div
                key={q.name}
                initial={false}
                animate={{
                  x: `${off * 106}%`,
                  y: Math.abs(off) * Math.abs(off) * 12,
                  rotate: off * 5,
                  opacity: near ? (off === 0 ? 1 : 0.9) : 0,
                  scale: off === 0 ? 1 : 0.97,
                }}
                transition={wrapped ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 20 }}
                onClick={() => off !== 0 && go(i)}
                aria-hidden={off !== 0}
                className={`absolute top-0 left-1/2 h-full w-[80vw] max-w-[23rem] -translate-x-1/2 sm:w-[23rem] ${off !== 0 ? 'cursor-pointer' : ''}`}
                style={{ zIndex: 10 - Math.abs(off), pointerEvents: near ? 'auto' : 'none' }}
              >
                <Quote q={q} />
              </motion.div>
            )
          })}
        </motion.div>

        <div className="mx-auto mt-12 flex max-w-[80rem] items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Previous testimonial"
            className="grid size-11 place-items-center rounded-full border border-[#d4d4e0] text-[#111] transition-colors hover:border-[#4f46e5] hover:text-[#4f46e5]"
          >
            <IconArrowLeft size={18} stroke={1.75} />
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Next testimonial"
            className="grid size-11 place-items-center rounded-full bg-[#4f46e5] text-white transition-colors hover:bg-[#3f38c4]"
          >
            <IconArrowRight size={18} stroke={1.75} />
          </button>
        </div>
      </section>
    </MotionConfig>
  )
}
