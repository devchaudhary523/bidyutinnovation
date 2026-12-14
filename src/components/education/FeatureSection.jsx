import { MotionConfig, motion } from 'framer-motion'
import { IconCircleCheck } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'

const BUTTON = 'rounded-[4px] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors'

// One numbered block of the Schools page: a white card with the text beside a card holding the photo.
// `flip` puts the photo on the left; `joined` removes the top padding so it sits close under the block above.
export default function FeatureSection({ id, num, label, titleTop, titleAccent, paragraphs, features, featuresTitle = 'Key Features', cta, ctaHref = '/about#contact', image, alt, flip = false, joined = false }) {
  return (
    <MotionConfig reducedMotion="user">
      <section id={id} className={`bg-[#f7f7f7] p-5 text-[#111] sm:p-10 lg:p-20 ${joined ? 'pt-0 sm:pt-0 lg:pt-0' : ''}`}>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className={`flex min-w-0 flex-col justify-center rounded-[20px] bg-white p-5 sm:p-8 lg:p-10 ${flip ? 'lg:order-2' : ''}`}>
            <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#e1e1ea] bg-white px-3 py-1.5 text-xs font-medium tracking-normal text-[#111] normal-case">
              {num && (
                <>
                  <span className="text-[#4f46e5]">{num}</span>
                  <span aria-hidden="true" className="h-3 w-px bg-[#d4d4e0]" />
                </>
              )}
              {label}
            </motion.p>
            <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(1.75rem,2.5vw,2.25rem)] leading-tight font-medium text-balance">
              {titleTop}{' '}
              <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">{titleAccent}</span>
            </motion.h2>

            <motion.div {...blurInView} custom={0.3} className="mt-6 space-y-4 text-base leading-relaxed text-[#5b5d6e]">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </motion.div>

            <motion.div {...blurInView} custom={0.45}>
              {featuresTitle && <h3 className="mt-9 text-xl font-medium">{featuresTitle}</h3>}
              <ul className={`${featuresTitle ? 'mt-5' : 'mt-8'} grid gap-x-8 gap-y-4 sm:grid-cols-2`}>
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[0.95rem] leading-snug text-[#3a3b4a]">
                    <IconCircleCheck size={20} stroke={1.75} className="mt-0.5 shrink-0 text-[#4f46e5]" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href={ctaHref} className={`mt-9 inline-block bg-brand text-white hover:bg-brand-dark ${BUTTON}`}>
                {cta}
              </a>
            </motion.div>
          </div>

          <motion.div {...blurInView} custom={0.25} className="relative min-h-[20rem] overflow-hidden rounded-[20px] bg-night lg:min-h-0">
            <img src={image} alt={alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
