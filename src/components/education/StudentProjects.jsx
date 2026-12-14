import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'
import Aurora from '../Aurora'

// Text and photos from the old Schools page.
const PROJECTS = [
  {
    image: 'bottling-plant',
    name: 'Bottling Plant',
    topic: 'Automation & Industrial Processes',
    text: 'Our student-built functional bottling plant, created using our components, brings engineering and robotics to life. Students turn ideas into working systems, learning problem-solving, automation, and innovation along the way.',
  },
  {
    image: 'color-sorter',
    name: 'AI Color Sorter',
    topic: 'Artificial Intelligence & Computer Vision',
    text: 'Using the magic of computer vision, this smart shooter automatically identifies and sorts objects by color. It is a brilliant demonstration of how AI can bring speed and accuracy to simple, everyday tasks.',
  },
  {
    image: 'robotic-arm',
    name: 'Robotic Arm',
    topic: 'Robotics & Motion Control',
    text: 'Powered by a micro:bit brain and precision gears, this arm responds to its environment. It is a hands-on showcase of robotics, coding, and real-world problem-solving brought to life.',
  },
  {
    image: 'cuckoo-clock',
    name: 'Cuckoo Clock',
    topic: 'Mechanical Engineering & Motion Systems',
    text: 'Watch as this clever clock senses your presence with an IR sensor. The door swings open, and the cuckoo emerges, creating a delightful surprise that blends tradition with technology.',
  },
  {
    image: 'dancing-robot',
    name: 'AI Dancing Robot',
    topic: 'Programing & Interactive Robotics',
    text: 'This project showcases the integration of computer vision and robotics. The AI robot identifies human presence and then triggers a dynamic sequence of pre-programmed dance moves, creating an interactive experience that demonstrates how machines can perceive and respond to their environment.',
  },
  {
    image: 'hydraulic-pump',
    name: 'Hydraulic Pump',
    topic: 'Hydraulics & Applied Science',
    text: 'Harness the power of pressure. This hydraulic timer uses the force of water to measure intervals. By pressing the pump, you control the flow of time itself, demonstrating fundamental principles of physics in a hands-on way.',
  },
]

// The wording and the button can be changed per page; the defaults are the Education page's.
export default function StudentProjects({
  id = 'project-showcase',
  title = (
    <>
      From Classroom Learning to{' '}
      <span className="block bg-linear-to-r from-[#a78bfa] to-[#818cf8] bg-clip-text text-transparent">Real-World Innovation</span>
    </>
  ),
  text = 'Discover how students apply Robotics, AI, Engineering, and Coding concepts to create working models and practical technology solutions. Our hands-on learning approach encourages students to design, assemble, program, test, and improve their projects while developing technical confidence and problem-solving abilities.',
  cta,
  // Stacks the text under the heading (and the button under the text), all above the photos.
  stacked = false,
}) {
  const head = (
    <div className="relative">
        <div className={`relative mx-auto grid max-w-[80rem] gap-8 px-5 sm:px-10 lg:px-16 ${stacked ? '' : 'lg:grid-cols-[1.15fr_1fr] lg:items-start'}`}>
          <div>
            <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium tracking-normal text-white normal-case backdrop-blur-sm">
              Student Projects
            </motion.p>
            <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(1.75rem,2.9vw,2.5rem)] leading-tight font-medium text-balance">
              {title}
            </motion.h2>
          </div>
          <motion.p {...blurInView} custom={0.3} className={`text-base leading-relaxed text-cream/70 ${stacked ? 'max-w-2xl' : 'lg:max-w-xl lg:justify-self-end'}`}>
            {text}
          </motion.p>
        </div>
        {cta && (
          <motion.div {...blurInView} custom={0.2} className="relative mx-auto mt-10 flex max-w-[80rem] px-5 sm:px-10 lg:px-16">
            <a href={cta.href} className="rounded-[4px] bg-brand px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-brand-dark">
              {cta.label}
            </a>
          </motion.div>
        )}
    </div>
  )

  return (
    <MotionConfig reducedMotion="user">
      <section id={id} className="relative overflow-hidden bg-night py-20 text-cream lg:py-28">
        <Aurora />
        {head}

        {/* the ticker, as in the hero: it loops on its own and stops while the pointer is over it */}
        <motion.div {...blurInView} custom={0.4} className="marquee relative mt-12 overflow-hidden lg:mt-14">
          <div className="marquee-track flex w-max">
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy || undefined} aria-label={copy ? undefined : 'Student projects'} className="flex gap-5 pr-5">
                {PROJECTS.map((p, i) => (
                  <li key={p.name} className="group w-[20rem] shrink-0 list-none rounded-[4px] border border-white/15 bg-white/[0.06] p-3 backdrop-blur-sm sm:w-[24rem]">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-white">
                      <img
                        src={`/education/projects/${p.image}.webp`}
                        alt={copy ? '' : `${p.name}: ${p.topic}`}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                      />
                      <span className="absolute top-3 left-3 rounded-[4px] bg-white px-2 py-1 text-[0.65rem] font-semibold tracking-[0.16em] text-[#4338ca] uppercase">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </motion.div>

      </section>
    </MotionConfig>
  )
}
