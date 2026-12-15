import { MotionConfig, motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { blurInView } from '../../blurIn'

// The cards around the robot. `place` is where each sits on large screens. They come in one by one as the
// page is scrolled; the float delay and length differ per card so they never move together.
const STATS = [
  { label: 'Platform Families', value: '6', place: 'lg:top-[48%] lg:left-[20%]', delay: '0s', length: '6s' },
  { label: 'Max Payload', value: '100 kg', place: 'lg:top-[44%] lg:right-[20%]', delay: '-2s', length: '7s' },
  { label: 'Top Speed', value: '5 m/s', place: 'lg:bottom-[13%] lg:left-[13%]', delay: '-4s', length: '5.5s' },
  { label: 'On-board Compute', value: '100 TOPS', place: 'lg:right-[12%] lg:bottom-[15%]', delay: '-1s', length: '6.5s' },
]

const useMedia = (query) => {
  const [on, setOn] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const list = window.matchMedia(query)
    const update = () => setOn(list.matches)
    list.addEventListener('change', update)
    return () => list.removeEventListener('change', update)
  }, [query])
  return on
}

function StatBody({ label, value, className = '', style }) {
  return (
    <div className={`flex items-center gap-2.5 rounded-[12px] border border-[#e6e6ee] bg-white px-6 py-4 whitespace-nowrap text-[#111] shadow-xl shadow-[#4f46e5]/10 ${className}`} style={style}>
      <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-brand" />
      <p className="text-xl">
        <span className="font-medium text-[#6b7280]">{label} :</span> <span className="font-semibold">{value}</span>
      </p>
    </div>
  )
}

function StatCard({ stat, index, progress, pinned, still }) {
  const { label, value, place, delay, length } = stat
  // On large screens the section is pinned and scrolling drives each card in turn; elsewhere they appear as they come into view.
  const from = 0.1 + index * 0.2
  const opacity = useTransform(progress, [from, from + 0.1], [0, 1])
  const y = useTransform(progress, [from, from + 0.1], [48, 0])
  const scale = useTransform(progress, [from, from + 0.1], [0.92, 1])

  const motionProps = still
    ? {}
    : pinned
      ? { style: { opacity, y, scale } }
      : { initial: { opacity: 0, y: 32 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '0px 0px -10% 0px' }, transition: { duration: 0.6, delay: (index % 2) * 0.12 } }

  return (
    <motion.li {...motionProps} className={`lg:absolute ${place}`}>
      <StatBody label={label} value={value} className="float-card" style={{ animationDelay: delay, animationDuration: length }} />
    </motion.li>
  )
}

// `video` is a studio-backdrop clip of the robot. On the white section the backdrop is blended away (multiply),
// lightened a little and faded at the sides, so only the robot is left.
export default function RoboticsEngineering({ video: src, label, id = 'engineering' }) {
  const section = useRef(null)
  const video = useRef(null)
  const pinned = useMedia('(min-width: 1024px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })

  // Plays while it is on screen, and not at all for people who ask for less motion.
  useEffect(() => {
    const el = video.current
    if (!el || reduced) return
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()))
    observer.observe(el)
    return () => observer.disconnect()
  }, [reduced])

  return (
    <MotionConfig reducedMotion="user">
      <section ref={section} id={id} className="relative bg-white text-[#111] lg:h-[240svh]">
        <div className="relative flex flex-col items-center gap-10 overflow-hidden bg-white px-5 py-16 sm:px-10 lg:sticky lg:top-0 lg:h-svh lg:justify-start lg:gap-4 lg:px-16 lg:pt-[5.5rem] lg:pb-0">
          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <motion.h2 {...blurInView} className="text-[clamp(1.75rem,min(4.2vw,6.5vh),3.5rem)] leading-[1.3] font-semibold tracking-tight">
              <span className="block">
                Engineering <span className="bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">intelligent machines</span>
              </span>
              <span className="block">for the real world.</span>
            </motion.h2>
          </div>

          {/* The robot stands in the middle, in all the room left under the heading. */}
          <div className="relative flex h-[30rem] w-full justify-center lg:h-auto lg:min-h-0 lg:flex-1">
            <video
              ref={video}
              src={src}
              muted
              loop
              playsInline
              autoPlay
              preload="auto"
              aria-label={label}
              className="aspect-square h-full origin-bottom object-cover object-center lg:scale-110 mix-blend-multiply brightness-110 [mask-image:linear-gradient(to_right,transparent,#000_18%,#000_82%,transparent),linear-gradient(to_bottom,transparent,#000_10%)] [mask-composite:intersect]"
            />
          </div>

          {/* Below large screens the points scroll past as a ticker, so none of them is ever cut off. */}
          <div className="marquee relative z-10 -mx-5 w-[calc(100%+2.5rem)] overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] sm:-mx-10 sm:w-[calc(100%+5rem)] lg:hidden">
            <div className="marquee-track flex w-max" style={{ animationDuration: '24s' }}>
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 gap-3 pr-3">
                  {STATS.map(({ label: name, value }) => (
                    <li key={name}>
                      <StatBody label={name} value={value} />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {/* On large screens they float around the robot and come in as the page is scrolled. */}
          <ul className="relative z-10 hidden lg:static lg:block">
            {STATS.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} progress={scrollYProgress} pinned={pinned} still={reduced} />
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  )
}
