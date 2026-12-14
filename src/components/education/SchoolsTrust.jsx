import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'
import { PARTNER_GROUPS } from '../partnerData'

const SCHOOLS = PARTNER_GROUPS.find((g) => g.id === 'education').partners
const COLUMNS = [0, 1].map((c) => SCHOOLS.filter((_, i) => i % 2 === c))

// One vertical column of logos. `up` runs the column bottom-to-top, otherwise it runs top-to-bottom.
// The list is repeated so the loop has no seam.
function LogoColumn({ partners, up, seconds }) {
  return (
    <div className="vmarquee h-full overflow-hidden">
      <div
        className="vmarquee-track flex flex-col"
        style={{ animationDuration: `${seconds}s`, animationDirection: up ? 'normal' : 'reverse' }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 flex-col gap-4 pb-4">
            {partners.map(([file, name]) => (
              <li
                key={file}
                className="flex h-24 items-center justify-center rounded-[14px] border border-[#e6e6ee] bg-[#f7f7fa] px-5 py-3 sm:h-28"
              >
                <img src={`/partners/${file}.webp`} alt={name} title={name} loading="lazy" className="max-h-full max-w-full object-contain" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

// Horizontal version for phones and tablets: `left` runs right-to-left, otherwise left-to-right.
function LogoRow({ partners, left, seconds }) {
  return (
    <div className="marquee overflow-hidden">
      <div
        className="marquee-track flex w-max"
        style={{ animationDuration: `${seconds}s`, animationDirection: left ? 'normal' : 'reverse' }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 gap-4 pr-4">
            {partners.map(([file, name]) => (
              <li
                key={file}
                className="flex h-24 w-40 shrink-0 items-center justify-center rounded-[14px] border border-[#e6e6ee] bg-[#f7f7fa] px-5 py-3 sm:h-28 sm:w-48"
              >
                <img src={`/partners/${file}.webp`} alt={name} title={name} loading="lazy" className="max-h-full max-w-full object-contain" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

export default function SchoolsTrust() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="schools" className="bg-white px-5 py-20 text-[#111] sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[80rem] items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="max-w-xl">
            <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#e1e1ea] bg-white px-3 py-1.5 text-xs font-medium tracking-normal text-[#111] normal-case">
              Schools we work with
            </motion.p>
            <motion.h2
              {...blurInView}
              custom={0.15}
              className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance"
            >
              Trusted by <span className="text-[#4f46e5]">Educational Institutions</span> Across India
            </motion.h2>
            <motion.p {...blurInView} custom={0.3} className="mt-6 text-base leading-relaxed text-[#5b5d6e] sm:text-lg">
              We collaborate with educational institutions to strengthen practical technology education through Robotics &amp; AI Labs, structured curriculum, teacher training, and hands-on learning experiences. Our focus is on helping institutions create future-ready learning environments that encourage curiosity, innovation, and technical skill development.
            </motion.p>
          </div>

          {/* Phones and tablets: two rows, one drifting left and one right */}
          <motion.div
            {...blurInView}
            custom={0.2}
            className="flex min-w-0 flex-col gap-4 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] lg:hidden motion-reduce:[mask-image:none]"
          >
            {COLUMNS.map((partners, i) => (
              <LogoRow key={i} partners={partners} left={i === 0} seconds={partners.length * 4} />
            ))}
          </motion.div>

          {/* Desktop: two columns, one drifting down and one up */}
          <motion.div
            {...blurInView}
            custom={0.2}
            className="hidden h-[30rem] grid-cols-2 grid-rows-[minmax(0,1fr)] gap-4 [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)] lg:grid motion-reduce:[mask-image:none]"
          >
            {COLUMNS.map((partners, i) => (
              <div key={i} className="min-h-0 overflow-hidden">
                <LogoColumn partners={partners} up={i % 2 === 1} seconds={partners.length * 6} />
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
