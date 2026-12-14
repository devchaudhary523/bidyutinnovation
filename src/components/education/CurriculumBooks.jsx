import { useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'
import { SITE } from '../../links'

const STAGES = ['Kindergarten', 'Grades 1–2', 'Grades 3–5', 'Grades 6–8', 'Grades 9–10', 'Grades 11–12']

const FEATURES = [
  { title: 'Concept-Based Learning', text: 'Simple explanations with real-life examples.' },
  { title: 'Integrated Robotics', text: 'Age-appropriate robotic components and projects.' },
  { title: 'Coding', text: 'Logical thinking and problem-solving.' },
  { title: 'AI & Emerging Technologies', text: 'Introduction to AI and future-ready skills.' },
  { title: 'Worksheets & Assessments', text: 'Activities, quizzes and learning evaluations.' },
  { title: 'Future Skills', text: 'Creativity, logical thinking and innovation.' },
]

export default function CurriculumBooks() {
  const [stage, setStage] = useState(1)

  return (
    <MotionConfig reducedMotion="user">
      <section id="curriculum-books" className="bg-[#f7f7f7] px-5 py-20 text-[#111] sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[80rem]">
          <div className="max-w-5xl">
            <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#e1e1ea] bg-white px-3 py-1.5 text-xs font-medium tracking-normal text-[#111] normal-case">
              Curriculum books &amp; learning materials
            </motion.p>
            <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance">
              Future Skills &amp; Computer Education Books
              <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">with Robotics for Every Learning Stage</span>
            </motion.h2>
            <motion.p {...blurInView} custom={0.3} className="mt-6 max-w-2xl text-base leading-relaxed text-[#5b5d6e]">
              Bidyut Innovation develops structured, grade-wise Future Skills and Computer Education books that integrate Computer
              Fundamentals, Coding, Robotics, Artificial Intelligence, and emerging technologies. Our books combine concept-based lessons,
              practical activities, hands-on robotics projects, worksheets, and assessments to help students develop digital literacy,
              technical knowledge, creativity, and problem-solving skills.
            </motion.p>
          </div>

          <motion.ul {...blurInView} custom={0.2} className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-14 lg:grid-cols-6">
            {STAGES.map((name, i) => {
              const on = i === stage
              return (
                <li key={name}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setStage(i)}
                    onPointerEnter={() => setStage(i)}
                    className={`block w-full cursor-pointer rounded-[12px] border bg-white px-4 py-5 text-center transition-[transform,box-shadow,border-color] duration-300 ${
                      on ? '-translate-y-1 border-[#4f46e5] shadow-[0_14px_30px_-14px_rgba(79,70,229,0.45)]' : 'border-[#e1e1ea] hover:border-[#c9c9d8]'
                    }`}
                  >
                    <span className="block text-[10px] leading-snug font-semibold tracking-[0.14em] text-[#4f46e5] uppercase">Future Skills &amp; Computer Education</span>
                    <span className="mt-3 block text-[15px] font-medium text-[#111]">{name}</span>
                  </button>
                </li>
              )
            })}
          </motion.ul>
          <p className="mt-4 text-[13px] text-[#6b6b7b]">Coverage by stage is subject to confirmed availability.</p>

          <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f, i) => (
              <motion.li key={f.title} {...blurInView} custom={i * 0.05} className="border-l-2 border-[#4f46e5] pl-4">
                <h3 className="text-[15px] font-medium text-[#111]">{f.title}</h3>
                <p className="mt-1 text-sm text-[#5b5d6e]">{f.text}</p>
              </motion.li>
            ))}
          </ul>

          <motion.div {...blurInView} className="mt-12">
            <a href={`${SITE}/schools/curriculum`} className="inline-block rounded-[4px] bg-brand px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-brand-dark">
              View Complete Curriculum &amp; Books
            </a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
