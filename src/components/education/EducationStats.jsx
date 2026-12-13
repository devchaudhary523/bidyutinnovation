import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'

const CARDS = [
  {
    title: '45,000+',
    text: 'Students empowered through robotics, AI & STREAM education.',
    image: '/education/cards/students.webp',
    alt: 'The number 45,000+ in purple isometric lettering on a raised plate',
  },
  {
    title: 'Composite Labs',
    text: 'Integrated robotics, AI & STREAM labs for schools.',
    image: '/education/cards/labs.webp',
    alt: 'A small robot on a central platform, linked to a robot arm, an AI chip, a laptop and a parts tray',
  },
  {
    title: 'NEP 2020 & NCF',
    text: 'Curriculum-aligned, experiential & competency-based learning.',
    image: '/education/cards/nep.webp',
    alt: 'A book titled NEP 2020 & NCF standing on a round platform',
  },
  {
    title: 'Kaushal Bodh',
    text: 'Skill-based & vocational learning through school skill labs.',
    image: '/education/cards/skills.webp',
    alt: 'A laptop showing a graduation cap on a raised plate',
  },
]

export default function EducationStats() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-[#f7f7f7] px-5 py-12 sm:px-10 lg:px-16 lg:py-16">
        <ul className="mx-auto grid max-w-[110rem] gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <motion.li key={c.title} {...blurInView} custom={i * 0.08} className="group">
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#f6f4ff]">
                <img
                  src={c.image}
                  alt={c.alt}
                  loading="lazy"
                  width="900"
                  height="900"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
              </div>
              <h3 className="mt-6 text-[1.7rem] leading-tight font-normal tracking-tight text-[#12121a]">{c.title}</h3>
              <p className="mt-3 max-w-[24rem] text-base leading-relaxed text-[#5b5d6e]">{c.text}</p>
            </motion.li>
          ))}
        </ul>
      </section>
    </MotionConfig>
  )
}
