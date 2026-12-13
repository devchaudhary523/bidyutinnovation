import { MotionConfig, motion } from 'framer-motion'
import { IconCircleCheck } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'

const POINTS = [
  { title: 'Curriculum-Aligned Learning', desc: 'Structured learning resources supporting NEP 2020, NCF, and competency-based education.' },
  { title: 'Hands-On Project-Based Education', desc: 'Practical activities connecting classroom concepts with real-world applications.' },
  { title: 'Teacher Training & Academic Support', desc: 'Comprehensive educator training and ongoing implementation guidance.' },
  { title: 'Digital Learning & Assessments', desc: 'Educational videos, worksheets, quizzes, and project resources supporting continuous learning.' },
]

// Laid out like the numbered blocks above it: a white card of text beside a card holding the photo.
export default function CurriculumIntegration() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="curriculum-integration" className="bg-[#f7f7f7] p-5 text-[#111] sm:p-10 lg:p-20">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col justify-center rounded-[20px] bg-white p-5 sm:p-8 lg:p-10">
            <motion.p {...blurInView} className="flex items-center gap-4 text-[11px] font-medium tracking-[0.2em] text-[#6b6d80] uppercase">
              <span aria-hidden="true" className="h-px w-10 bg-[#c9cad6]" />
              Curriculum Integration
            </motion.p>
            <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(1.75rem,2.5vw,2.25rem)] leading-tight font-medium text-balance">
              Seamlessly Integrating{' '}
              <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">Robotics &amp; AI into School Education</span>
            </motion.h2>

            <motion.p {...blurInView} custom={0.3} className="mt-6 text-base leading-relaxed text-[#5b5d6e]">
              Our grade-wise Robotics, AI, and STREAM curriculum is designed to complement school academics while supporting NEP 2020 and NCF educational objectives. Through structured lesson plans, hands-on activities, project-based learning, and practical assessments, students develop technical knowledge, creativity, critical thinking, and problem-solving skills.
            </motion.p>

            <motion.ul {...blurInView} custom={0.45} className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {POINTS.map(({ title, desc }) => (
                <li key={title} className="flex items-start gap-3">
                  <IconCircleCheck size={20} stroke={1.75} className="mt-0.5 shrink-0 text-[#4f46e5]" />
                  <span>
                    <span className="block text-[0.95rem] leading-snug font-medium text-[#111]">{title}</span>
                    <span className="mt-1 block text-sm leading-snug text-[#5b5d6e]">{desc}</span>
                  </span>
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div {...blurInView} custom={0.25} className="relative min-h-[20rem] overflow-hidden rounded-[20px] bg-night lg:min-h-0">
            <img
              src="/education/lab-gallery/students-in-robotics-lab.webp"
              alt="Students building a robotics project together in class"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
