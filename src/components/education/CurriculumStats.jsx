import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'

const CARDS = [
  { title: 'KG–12', label: 'Grade-Wise Curriculum', text: 'Robotics, AI & STREAM', tint: 'bg-[#eee9f9] border-[#ddd5f3]' },
  { title: 'NEP & NCF', label: 'Curriculum Alignment', text: 'Experiential Learning', tint: 'bg-[#e1eef8] border-[#cfe2f1]' },
  { title: 'Projects', label: 'Hands-On Learning', text: 'Innovation & Skills', tint: 'bg-[#efeef2] border-[#e2e1e8]' },
]

export default function CurriculumStats() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-[#f7f7f7] px-5 py-12 sm:px-10 lg:px-16 lg:py-16">
        <ul className="mx-auto grid max-w-[80rem] gap-4 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <motion.li key={c.title} {...blurInView} custom={i * 0.08} className={`rounded-3xl border px-8 py-8 ${c.tint}`}>
              <h3 className="text-[clamp(2.25rem,4vw,3.25rem)] leading-tight font-normal tracking-tight text-[#12121a]">{c.title}</h3>
              <p className="mt-4 text-[11px] font-medium tracking-[0.14em] text-[#5b5d6e] uppercase">{c.label}</p>
              <p className="mt-3 text-base text-[#3f4150]">{c.text}</p>
            </motion.li>
          ))}
        </ul>
      </section>
    </MotionConfig>
  )
}
