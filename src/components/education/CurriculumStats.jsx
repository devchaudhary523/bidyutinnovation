import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'
import { Kg12Art, ProjectsArt } from './IsoCards'

// Same card pattern as the Education page: isometric plate, then title and line.
const CARDS = [
  { title: 'KG\u201112', text: 'Grade-wise Robotics, AI & STREAM curriculum.', art: <Kg12Art /> },
  {
    title: 'NEP & NCF',
    text: 'Curriculum alignment through experiential learning.',
    art: <img src="/education/cards/nep.webp" alt="A book titled NEP 2020 & NCF standing on a round platform" loading="lazy" width="900" height="900" className="size-full object-cover" />,
  },
  { title: 'Projects', text: 'Hands-on learning that builds innovation & skills.', art: <ProjectsArt /> },
]

export default function CurriculumStats() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-[#f7f7f7] px-5 py-12 sm:px-10 lg:px-16 lg:py-16">
        <ul className="mx-auto grid max-w-[110rem] gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c, i) => (
            <motion.li key={c.title} {...blurInView} custom={i * 0.08} className="group">
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-[#f6f4ff] [&>*]:transition-transform [&>*]:duration-700 [&>*]:ease-out group-hover:[&>*]:scale-[1.04] motion-reduce:[&>*]:transition-none">
                {c.art}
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
