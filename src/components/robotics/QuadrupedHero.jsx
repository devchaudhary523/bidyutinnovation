import { MotionConfig, motion } from 'framer-motion'
import { Fragment } from 'react'
import { blurIn } from '../../blurIn'

// Page opener with a picture behind the words. `stats` is a row of label / value pairs along the bottom.
export default function QuadrupedHero({ image, mobileImage, alt, crumbs, title, text, stats }) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate flex flex-col justify-end overflow-hidden bg-[#1f0950] text-white md:min-h-[38rem] md:bg-[#3b1f7a] lg:min-h-[42rem]">
        {/* On phones the portrait picture sits under the words, with the facts laid over its foot. */}
        <picture className="contents">
          {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage} width="900" height="1200" />}
          <img src={image} alt={alt} width="2000" height="667" fetchPriority="high" className="order-2 h-auto w-full brightness-[0.82] md:absolute md:inset-0 md:-z-10 md:size-full md:object-cover md:object-[78%_center]" />
        </picture>
        {/* Keeps the words readable where the picture is busy (small screens). */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 max-md:hidden bg-linear-to-b from-[#2a1060]/55 via-transparent to-[#2a1060]/60 lg:bg-linear-to-r lg:from-[#2a1060]/35 lg:via-transparent lg:to-transparent" />

        <div className="order-1 px-5 pt-32 sm:px-10 lg:px-20 lg:pt-40">
          <motion.nav {...blurIn} aria-label="Breadcrumb" className="flex flex-wrap items-center gap-3 text-[13px] font-medium">
            {crumbs.map(({ label, href }, i) => (
              <Fragment key={label}>
                {i > 0 && (
                  <span aria-hidden="true" className="text-white/70">
                    &gt;
                  </span>
                )}
                {href ? (
                  <a href={href} className="rounded-full bg-white/20 px-4 py-2 backdrop-blur-md transition-colors hover:bg-white/30">
                    {label}
                  </a>
                ) : (
                  <span aria-current="page" className="rounded-full bg-white px-4 py-2 text-[#111]">
                    {label}
                  </span>
                )}
              </Fragment>
            ))}
          </motion.nav>

          <motion.h1 {...blurIn} custom={0.1} className="mt-6 max-w-2xl text-[clamp(2.75rem,8vw,3.5rem)] leading-[1.05] font-medium tracking-tight text-balance">
            {title}
          </motion.h1>
          <motion.p {...blurIn} custom={0.25} className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {text}
          </motion.p>
        </div>

        <motion.dl {...blurIn} custom={0.4} className="relative order-3 -mt-28 mx-5 mb-6 grid grid-cols-3 gap-3 md:mt-12 md:gap-5 rounded-[20px] border border-white/30 bg-white/15 p-4 shadow-lg sm:p-6 shadow-[#1c0b45]/20 backdrop-blur-xl sm:mx-10 sm:px-8 lg:mx-20 lg:mb-10 lg:px-10">
          {stats.map(({ label, value }, i) => (
            <div key={label} className={i ? 'border-l border-white/30 pl-3 sm:pl-8 lg:pl-10' : ''}>
              <dt className="text-[9px] font-semibold tracking-[0.14em] text-white/80 uppercase sm:text-[10px] sm:tracking-[0.2em]">{label}</dt>
              <dd className="mt-1.5 text-sm leading-snug font-medium sm:text-xl lg:text-2xl">{value}</dd>
            </div>
          ))}
        </motion.dl>
      </section>
    </MotionConfig>
  )
}
