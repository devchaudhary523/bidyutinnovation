import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'

const GRADES = [
  { level: 'Kindergarten', title: 'Explore & Discover', text: 'Screenless coding, patterns, directions, sequencing, creative construction, and early scientific exploration.', image: '/education/curriculum/kids-with-teacher-stream-kit.webp', alt: 'Kindergarten children holding a model they built with their teacher' },
  { level: 'Grades 1–2', title: 'Learn & Build', text: 'Basic mechanisms, simple machines, scientific exploration, logical thinking, sequencing, and introductory robotics.', image: '/education/curriculum/kids-hands-on-activity.webp', alt: 'Young students building together at a table' },
  { level: 'Grades 3–5', title: 'Design & Understand', text: 'Engineering models, electronics, sensors, mechanical systems, coding concepts, and creative problem-solving.', image: '/education/curriculum/child-with-robot-model.webp', alt: 'A child holding a robot model built from a kit' },
  { level: 'Grades 6–8', title: 'Develop & Innovate', text: 'Robotics programming, mechatronics, automation, AI fundamentals, 3D design, and interdisciplinary projects.', image: '/education/curriculum/students-with-tower-model.webp', alt: 'Students with a tower model they built' },
  { level: 'Grades 9–10', title: 'Apply & Engineer', text: 'Advanced robotics, programming, electronics, mechatronics, AI applications, 3D printing, and engineering design.', image: '/education/lab-gallery/students-pneumatics-project.webp', alt: 'Students working on a pneumatics project' },
  { level: 'Grades 11–12', title: 'Advance & Create', text: 'AI, machine learning fundamentals, robotics programming, automation, intelligent systems, and real-world innovation projects.', image: '/education/lab-gallery/pavilion-of-future-lab.webp', alt: 'The Pavilion of Future lab' },
]

export default function GradeWise() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="grade-wise" className="bg-[#f7f7f7] px-5 py-20 text-[#111] sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[80rem]">
          <div className="max-w-3xl">
            <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-[#e1e1ea] bg-white px-3 py-1.5 text-xs font-medium tracking-normal text-[#111] normal-case">
              Grade-wise curriculum
            </motion.p>
            <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance">
              A Progressive Learning Journey from
              <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">Kindergarten to Grade 12</span>
            </motion.h2>
            <motion.p {...blurInView} custom={0.3} className="mt-6 max-w-2xl text-base leading-relaxed text-[#5b5d6e]">
              Our structured Robotics, AI, Coding, and STREAM curriculum supports students at every learning stage, from foundational
              exploration in Kindergarten to advanced technology applications in Grade 12. Through age-appropriate projects, practical
              activities, and progressive skill development, students build the knowledge and confidence to innovate.
            </motion.p>
          </div>

          <ol className="mt-12 border-t border-[#e1e1ea] lg:mt-14">
            {GRADES.map((g, i) => (
              <motion.li key={g.level} {...blurInView} custom={i * 0.05} className="group grid items-center gap-5 border-b border-[#e1e1ea] py-6 sm:grid-cols-[11rem_1fr] sm:gap-8 lg:grid-cols-[13rem_1fr]">
                <div className="aspect-[4/3] overflow-hidden rounded-[14px] bg-[#e9e9f0]">
                  <img src={g.image} alt={g.alt} loading="lazy" width="520" height="390" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4f46e5] uppercase">{g.level}</p>
                  <h3 className="mt-2 text-[1.5rem] leading-tight font-medium tracking-tight">{g.title}</h3>
                  <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-[#5b5d6e]">{g.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </MotionConfig>
  )
}
