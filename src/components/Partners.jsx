import { MotionConfig, motion } from 'framer-motion'
import { useState } from 'react'
import { blurInView } from '../blurIn'
import HandsPanel from './HandsPanel'
import { PARTNER_GROUPS } from './partnerData'

// One scrolling row of logos. The list is repeated so the loop has no seam.
function LogoRow({ partners, reverse }) {
  return (
    <div className={`marquee overflow-hidden ${reverse ? 'motion-reduce:hidden' : ''}`} aria-hidden={reverse}>
      <div className="marquee-track flex w-max" style={{ animationDuration: `${partners.length * 3.2}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 gap-4 pr-4">
            {partners.map(([file, name]) => (
              <li key={file} className="flex h-24 w-40 shrink-0 items-center justify-center rounded-[4px] border border-black/10 bg-white px-5 py-3">
                <img src={`/partners/${file}.webp`} alt={name} title={name} className="max-h-full max-w-full object-contain" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

// `only` limits it to one group (by id), which also drops the buttons that switch between groups.
// `heading` and `text` replace the wording.
export default function Partners({ only, heading = 'Partners in learning and industry', text = 'From Robotics & AI labs in schools to robotics platforms for manufacturing and research, Bidyut Innovations works with both educators and industry.' }) {
  const [active, setActive] = useState(0)
  const groups = only ? PARTNER_GROUPS.filter((g) => g.id === only) : PARTNER_GROUPS
  const group = groups[active]
  const half = Math.ceil(group.partners.length / 2)
  // The second row starts halfway through, so the rows don't mirror each other.
  const second = [...group.partners.slice(half), ...group.partners.slice(0, half)]

  return (
    <MotionConfig reducedMotion="user">
      <section id="partners" className="bg-[#f7f7f7] p-5 sm:p-10 lg:p-20">
        <div className="grid gap-4 lg:grid-cols-2">
          <motion.div {...blurInView} className="flex min-w-0 flex-col justify-center gap-8 rounded-[20px] bg-white p-5 sm:p-8 lg:min-h-[44.5rem] lg:p-10">
            <motion.h2 {...blurInView} custom={0.2} className="text-[28px] leading-snug font-medium text-balance text-[#111]">
              {heading}
            </motion.h2>

            {groups.length > 1 && (
            <motion.div {...blurInView} custom={0.35} role="group" aria-label="Kind of partner" className="flex flex-wrap gap-3">
              {groups.map(({ id, label }, i) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`cursor-pointer rounded-[4px] border px-6 py-3 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                    i === active ? 'border-brand bg-brand text-white' : 'border-black/20 text-[#111] hover:border-brand'
                  }`}
                >
                  {label}
                </button>
              ))}
            </motion.div>
            )}

            <motion.div {...blurInView} custom={0.5}>
              {/* Keyed by group, so switching starts the rows afresh. The edges fade out. */}
              <div key={group.id} className="flex flex-col gap-4 [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] motion-reduce:[mask-image:none]">
                <LogoRow partners={group.partners} />
                <LogoRow partners={second} reverse />
              </div>
            </motion.div>

            <motion.p {...blurInView} custom={0.65} className="max-w-md text-base text-[#6b6b6b] sm:text-lg">
              {text}
            </motion.p>
          </motion.div>

          <motion.div {...blurInView} custom={0.25} className="grid">
            <HandsPanel />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
