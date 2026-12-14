import { MotionConfig, motion } from 'framer-motion'
import { IconArrowRight, IconLock, IconSchool } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'

const LMS_URL = 'https://lms.bidyutinnovation.com'

// A gateway card: the platform itself lives at its own address, so this only points to it.
export default function LmsAccess() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="lms-access" className="bg-[#f7f7f7] px-5 py-16 text-[#111] sm:px-10 lg:px-20 lg:py-24">
        <div className="mx-auto grid max-w-[80rem] items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#e1e1ea] bg-white px-3 py-1.5 text-xs font-medium text-[#111]">
              Platform access
            </motion.p>
            <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance">
              Sign in to the{' '}
              <span className="bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">live platform.</span>
            </motion.h2>
            <motion.p {...blurInView} custom={0.3} className="mt-6 max-w-xl text-base leading-relaxed text-[#5b5d6e]">
              Students and teachers sign in to the live platform. Access is issued to schools as part of a lab deployment.
            </motion.p>
          </div>

          <motion.div {...blurInView} custom={0.2} className="overflow-hidden rounded-[20px] border border-[#e6e6ee] bg-white shadow-[0_30px_80px_-30px_rgba(18,13,51,0.25)]">
            <div className="flex items-center gap-3 border-b border-[#ececf2] px-4 py-3">
              <span className="flex gap-1.5" aria-hidden="true">
                <i className="size-2.5 rounded-full bg-[#ff5f57]" />
                <i className="size-2.5 rounded-full bg-[#febc2e]" />
                <i className="size-2.5 rounded-full bg-[#28c840]" />
              </span>
              <p className="mx-auto flex w-full max-w-sm items-center justify-center gap-1.5 truncate rounded-md bg-[#f3f3f7] px-3 py-1 text-xs text-[#6b6b7b]">
                <IconLock size={12} stroke={2} aria-hidden="true" /> lms.bidyutinnovation.com
              </p>
              <span className="hidden w-12 sm:block" />
            </div>

            <div className="px-6 py-10 text-center sm:px-10 sm:py-12">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#eef0ff] text-[#4f46e5]">
                <IconSchool size={28} stroke={1.6} aria-hidden="true" />
              </span>
              <p className="mt-5 text-xl font-medium tracking-tight">Innovation LMS</p>
              <a
                href={LMS_URL}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-[4px] bg-brand px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-brand-dark"
              >
                Continue to LMS login
                <IconArrowRight size={16} stroke={2} aria-hidden="true" />
              </a>
              <p className="mx-auto mt-5 max-w-sm text-[13px] leading-relaxed text-[#8a8da3]">
                You will be taken to lms.bidyutinnovation.com. Credentials are issued by your school administrator.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
