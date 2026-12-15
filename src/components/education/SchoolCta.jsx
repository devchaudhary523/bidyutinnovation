import { MotionConfig, motion } from 'framer-motion'
import { IconArrowRight } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'
import Aurora from '../Aurora'
import { SITE } from '../../links'

const button = 'inline-flex items-center justify-center gap-2 rounded-[4px] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors'

// The closing call to action. The wording and links can be changed per page; the defaults are the Education page's.
export default function SchoolCta({
  id = 'get-started',
  title = (
    <>
      Bring the Future of Robotics &amp; AI to <span className="text-[#a5a0ff]">Your School</span>
    </>
  ),
  text = 'Transform your school with Bidyut Innovation’s advanced Robotics & AI Labs, hands-on robotic components, structured curriculum, teacher training, and digital learning solutions.',
  href = `${SITE}/contact`,
  // A cut-out picture (see-through background) sits straight on the glow; the default one is blended into it.
  cutout = false,
  // The colour behind the panel, to match the section above it.
  backdrop = 'bg-white',
  // Takes the same side margins and width as the full-width blocks of the Robotics Lab page.
  fullWidth = false,
  // No picture: the words are centred on the glow.
  centered = false,
  // With `centered`: keep the picture-free panel but align the words to the left.
  alignLeft = false,
  // Where the second button goes, if not the same place as the first.
  secondaryHref,
  primary = 'Let’s Build Your Robotics Lab',
  secondary = 'Talk to Our Robotics Experts',
  image = '/education/cta-students.webp',
  alt = 'A student and a humanoid robot building a four-wheeled robot together',
  size = [1200, 800],
}) {
  return (
    <MotionConfig reducedMotion="user">
      <section id={id} className={`${backdrop} px-5 pb-20 sm:px-10 lg:pb-28 ${fullWidth ? 'lg:px-20' : 'lg:px-16'}`}>
        <div className={`relative mx-auto overflow-hidden rounded-[20px] ${fullWidth ? '' : 'max-w-[80rem]'} bg-night px-5 text-cream sm:px-8 lg:px-12 ${centered ? 'py-16 lg:py-24' : 'pt-14 lg:pt-0'}`}>
          <Aurora />

          <div className={`relative grid items-center gap-8 ${centered ? '' : 'lg:grid-cols-[1.2fr_1fr] lg:gap-6'}`}>
            <div className={centered ? (alignLeft ? 'max-w-3xl text-left' : 'mx-auto max-w-3xl text-center') : 'lg:py-20'}>
            <motion.h2
              {...blurInView}
              className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance"
            >
              {title}
            </motion.h2>
            <motion.p {...blurInView} custom={0.15} className={`mt-6 text-base leading-relaxed text-cream/75 sm:text-lg ${centered ? (alignLeft ? 'max-w-2xl' : 'mx-auto max-w-2xl') : 'max-w-xl'}`}>
              {text}
            </motion.p>
            <motion.div {...blurInView} custom={0.3} className={`mt-10 flex flex-wrap items-center gap-3 ${centered && !alignLeft ? 'justify-center' : ''}`}>
              <a href={href} className={`${button} bg-brand text-white hover:bg-brand-dark`}>
                {primary}
                <IconArrowRight size={16} stroke={2} aria-hidden="true" />
              </a>
              <a href={secondaryHref ?? href} className={`${button} bg-white text-[#111] hover:bg-cream`}>
                {secondary}
              </a>
            </motion.div>
            </div>

            {!centered && (
            <motion.img
              {...blurInView}
              custom={0.2}
              src={image}
              alt={alt}
              width={size[0]}
              height={size[1]}
              loading="lazy"
              className={`mx-auto w-full max-w-[34rem] self-end lg:max-w-none ${cutout ? '' : 'mix-blend-screen [mask-image:radial-gradient(closest-side,#000_72%,transparent)]'}`}
            />
            )}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
