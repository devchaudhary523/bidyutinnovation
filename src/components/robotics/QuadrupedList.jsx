import { MotionConfig, motion } from 'framer-motion'
import { IconArrowUpRight } from '@tabler/icons-react'
import { useState } from 'react'
import { blurInView } from '../../blurIn'

const tag = 'rounded-[4px] border px-2 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase'

// The product listing: a filter by use (counts included) and a grid of three cards a row.
export default function QuadrupedList({ robots, groups, heading, text }) {
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? robots : robots.filter((r) => r.tags.includes(active))
  const count = (g) => (g === 'All' ? robots.length : robots.filter((r) => r.tags.includes(g)).length)

  return (
    <MotionConfig reducedMotion="user">
      <section id="quadruped-platforms" className="bg-[#f7f7f7] px-5 py-16 sm:px-10 lg:px-20 lg:py-24">
        <div className="mx-auto max-w-[80rem]">
          <div className="mx-auto max-w-3xl text-center">
            <motion.h2 {...blurInView} className="text-[clamp(1.875rem,4vw,3rem)] leading-[1.15] font-medium tracking-tight text-balance text-[#111]">
              {heading}
            </motion.h2>
            <motion.p {...blurInView} custom={0.15} className="mt-5 text-base leading-relaxed text-[#5b5d6e] sm:text-lg">
              {text}
            </motion.p>
          </div>

          <motion.div {...blurInView} custom={0.2} className="mt-10 flex flex-wrap items-center justify-center gap-2.5 border-b border-black/10 pb-6">
            <span className="mr-2 text-[10px] font-semibold tracking-[0.2em] text-[#6b6b7b] uppercase">Subcategory</span>
            {['All', ...groups].map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={active === g}
                onClick={() => setActive(g)}
                className={`cursor-pointer rounded-[4px] border px-3.5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                  active === g ? 'border-[#111] bg-[#111] text-white' : 'border-black/12 bg-white text-[#5b5d6e] hover:border-[#4f46e5] hover:text-[#4f46e5]'
                }`}
              >
                {g}
                {g !== 'All' && <span className="ml-1.5 font-normal opacity-70">({count(g)})</span>}
              </button>
            ))}
          </motion.div>

          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map(({ name, tags, img, alt, desc, href }, i) => (
              <motion.li key={`${active}-${name}`} {...blurInView} custom={0.08 * (i % 3)}>
                <a href={href} className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-black/8 bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#4f46e5]/50 hover:shadow-xl hover:shadow-[#4f46e5]/10">
                  <div className="relative flex aspect-[4/3.2] items-center justify-center border-b border-black/10 bg-white px-6 pt-8 pb-4">
                    <span className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className={`${tag} border-black/15 text-[#6b6b7b]`}>Quadrupeds</span>
                      {tags.map((t) => (
                        <span key={t} className={`${tag} border-[#4f46e5]/40 text-[#4f46e5]`}>
                          {t}
                        </span>
                      ))}
                    </span>
                    {img ? (
                      <img src={img} alt={alt} width="1000" height="800" loading="lazy" className="mt-6 size-full object-contain transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <span className="mt-6 text-sm text-[#8a8a98]">Image coming soon</span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl font-medium tracking-tight text-[#111]">{name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#5b5d6e]">{desc}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[11px] font-semibold tracking-[0.18em] text-[#4f46e5] uppercase">
                      View platform
                      <IconArrowUpRight size={15} stroke={2} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  )
}
