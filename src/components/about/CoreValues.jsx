import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'
import { SITE } from '../../links'
import Aurora from '../Aurora'
import Constellation from '../Constellation'
import ValueCarousel from './ValueCarousel'
import ValueOrbit from './ValueOrbit'
import ValueStrips from './ValueStrips'

const BUTTON =
  'rounded-[4px] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors'

// For comparing layouts: add ?values=orbit or ?values=strips to the address.
const LAYOUT = new URLSearchParams(window.location.search).get('values')

export default function CoreValues() {
  const heading = (
    <>
      <motion.h2 {...blurInView} custom={0.15} className="text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.08] font-medium tracking-tight">
        8 values that <span className="block">drive our work</span>
      </motion.h2>
      <motion.p {...blurInView} custom={0.3} className="mt-5 max-w-xl text-base leading-relaxed text-cream/65 sm:text-lg">
        A commitment to innovation and excellence. These are the ideas our team works by, in every lab we set up and every
        system we build.
      </motion.p>
    </>
  )
  const action = (
    <a href={`${SITE}/contact`} className={`inline-block bg-brand text-white hover:bg-brand-dark ${BUTTON}`}>
      Work with us
    </a>
  )

  return (
    <MotionConfig reducedMotion="user">
      <section id="values" className="relative overflow-hidden bg-night px-5 py-20 text-cream sm:px-10 lg:px-20 lg:pt-28 lg:pb-24">
        <Aurora />
        <Constellation />
        {/* Fades the light out before the footer, so there is no hard edge. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-linear-to-t from-night to-transparent" />

        <div className="relative mx-auto max-w-7xl">
          {LAYOUT === 'strips' ? (
            <>
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl">{heading}</div>
                {action}
              </div>
              <div className="mt-12 lg:mt-14">
                <ValueStrips />
              </div>
            </>
          ) : LAYOUT === 'orbit' ? (
            <ValueOrbit heading={heading} action={action} />
          ) : (
            <>
              <div className="mb-8 text-center">
                <motion.h2 {...blurInView} className="text-[clamp(2rem,5vw,3rem)] leading-[1.1] font-medium tracking-tight text-balance">
                  8 values that drive our work
                </motion.h2>
                <motion.p {...blurInView} custom={0.15} className="mt-3 text-base text-cream/65">
                  A commitment to innovation and excellence.
                </motion.p>
              </div>
              <ValueCarousel />
            </>
          )}

          <motion.div
            {...blurInView}
            className="mt-16 flex flex-col items-start justify-between gap-5 rounded-[20px] border border-white/15 bg-linear-to-r from-black via-[#1b0b3f] to-[#5b21b6] p-7 sm:flex-row sm:items-center lg:px-9"
          >
            <div>
              <h3 className="text-2xl font-medium tracking-tight text-white">Let’s talk.</h3>
              <p className="mt-2 text-sm text-white/75">Tell us what you need, and together we will find the right lab or robot for it.</p>
            </div>
            <a href="#contact" className={`shrink-0 bg-white text-[#111] hover:bg-[#e9e8fb] ${BUTTON}`}>
              Contact us
            </a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
