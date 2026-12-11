import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'
import BlurPortrait from '../BlurPortrait'

const LEADERS = [
  {
    id: 'leadership',
    name: 'Rahul Shah',
    title: 'Managing Director & Visionary of Bidyut Innovations',
    role: 'Managing Director & Visionary',
    portrait: [{ src: '/education/rahul-shah.webp', alt: 'Rahul Shah, seen from the side', focus: [0.5, 0.75] }],
    message: [
      'I believe we can prevent great ideas from failing by achieving a harmonious balance of AI solutions, robotics platforms, and quality engineering. So, we started a revolution. We are now a growing company driven by a shared mission: to help businesses and schools gain a competitive advantage by building intelligent, automated systems. And our only purpose has been to help enterprises and educational institutions become more sustainable and efficient through the right robotic innovation and intelligent technology.',
      'Today, Bidyut Innovations is one of the fastest-growing Robotics companies in the region. Here, employees bring their skills and curiosity to transform client ideas into real-world, scalable robotics platforms and AI-powered automation.',
    ],
    closing: 'We build with pride, dreams come alive, impacting the world to thrive!',
  },
  {
    id: 'director',
    name: 'Ankita Gupta',
    title: 'Director of Bidyut Innovations',
    role: 'Director',
    portrait: [{ src: '/education/ankita-gupta.webp', alt: 'Ankita Gupta, seen from the side', focus: [0.5, 0.75] }],
    message: [
      'As the Director, my focus has always been on translating ambitious visions into sustainable, operational realities. By harnessing the power of advanced robotics and AI-driven automation, we strive to build infrastructure that isn’t just efficient today, but resilient for the future.',
      'Every system we design and every school we empower represents a step forward in our commitment to excellence. At Bidyut, we are deeply invested in creating technologies that solve complex challenges while remaining accessible and impactful.',
    ],
    closing: 'We don’t just embrace the future; we engineer it.',
    portraitFirst: true, // portrait on the left, so the two messages alternate
    mirror: true, // so she faces her message
  },
]

// The directors' messages, laid out like the Education section on the home page.
function Message({ id, name, title, role, portrait, message, closing, portraitFirst, mirror }) {
  return (
    <MotionConfig reducedMotion="user">
      <section id={id} className="bg-[#f7f7f7] p-5 sm:p-10 lg:p-20 pinned:h-svh pinned:pt-[6.5rem] pinned:pb-4">
        <div className="grid gap-4 lg:grid-cols-2 pinned:h-full pinned:grid-rows-[minmax(0,1fr)]">
          <motion.div {...blurInView} className="flex min-w-0 flex-col justify-center gap-6 rounded-[20px] bg-white p-5 sm:p-8 lg:min-h-[44.5rem] lg:p-10 pinned:min-h-0 pinned:gap-4 pinned:p-7">
            <div>
              <motion.h2 {...blurInView} custom={0.2} className="text-4xl leading-tight font-medium tracking-tight text-brand sm:text-5xl">
                {name}
              </motion.h2>
              <motion.p {...blurInView} custom={0.3} className="mt-2 text-lg font-medium text-balance text-[#111] sm:text-xl">
                {title}
              </motion.p>
            </div>

            {message.map((paragraph, i) => (
              <motion.p key={i} {...blurInView} custom={0.4 + i * 0.15} className="text-base leading-relaxed text-[#6b6b6b]">
                {paragraph}
              </motion.p>
            ))}

            <motion.p {...blurInView} custom={0.7} className="text-base font-semibold text-[#111]">
              {closing}
            </motion.p>
          </motion.div>

          <motion.div {...blurInView} custom={0.25} className={`relative grid pinned:min-h-0 ${portraitFirst ? 'lg:order-first' : ''} ${mirror ? '[&_img]:-scale-x-100' : ''}`}>
            <BlurPortrait slides={portrait} index={0} cutout />
            <div className="absolute right-5 bottom-5 rounded-[4px] bg-[#1c2d3b]/60 px-4 py-3 text-white backdrop-blur-md">
              <p className="text-base font-semibold">{name}</p>
              <p className="text-xs text-white/80">{role}</p>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}

export default function LeaderMessages() {
  return LEADERS.map((leader) => <Message key={leader.id} {...leader} />)
}
