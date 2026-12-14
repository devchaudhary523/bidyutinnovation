import { MotionConfig, motion } from 'framer-motion'
import { Fragment, useEffect, useRef } from 'react'
import { blurIn } from '../../blurIn'

// The Robotics Lab page's wording; other pages pass their own.
const ROBOTICS_LAB = {
  crumbs: [
    { label: 'Home', href: '/' },
    { label: 'Education Solutions', href: '/education' },
    { label: 'Robotics Lab' },
  ],
  titleTop: 'Transforming Classrooms into',
  titleAccent: 'Robotics & AI Innovation Labs',
  text: 'Bidyut Innovation provides comprehensive Robotics & AI Lab solutions for schools, combining advanced robotic components, practical learning activities, structured curriculum, teacher training, and digital learning resources. Our integrated approach helps schools establish future-ready innovation spaces where students can explore, design, build, programme, and innovate.',
  // Scrolls under the buttons.
  ticker: ['NEP 2020 & NCF', 'Robotics & AI Labs', 'Composite & Skill Labs'],
  video: '/education/robotics-lab.mp4',
  poster: '/education/lab.webp',
  videoLabel: 'A robotics and AI lab set up in a school classroom',
}

const BUTTON = 'rounded-[4px] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors'
const crumb = 'text-[13px] font-medium'

export default function PageHero({
  crumbs = ROBOTICS_LAB.crumbs,
  titleTop = ROBOTICS_LAB.titleTop,
  titleAccent = ROBOTICS_LAB.titleAccent,
  text = ROBOTICS_LAB.text,
  ticker = ROBOTICS_LAB.ticker,
  video: videoSrc = ROBOTICS_LAB.video,
  poster = ROBOTICS_LAB.poster,
  videoLabel = ROBOTICS_LAB.videoLabel,
  image,
  primaryHref = '/about#contact',
  secondaryHref = '/about#contact',
  primary = 'Let’s Build Your Robotics Lab',
  secondary = 'Talk to Our Robotics Experts',
}) {
  const video = useRef(null)

  // Plays while it is on screen, and not at all for people who ask for less motion.
  useEffect(() => {
    const el = video.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-white px-5 pt-32 pb-16 text-[#111] sm:px-10 lg:px-16 lg:pt-36 lg:pb-24">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
          <motion.nav {...blurIn} aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-3">
            {crumbs.map(({ label, href }, i) => (
              <Fragment key={label}>
                {i > 0 && (
                  <span aria-hidden="true" className="text-[#9a9aa8]">
                    &gt;
                  </span>
                )}
                {href ? (
                  <a href={href} className={`${crumb} text-[#6b6b7b] transition-colors hover:text-[#111]`}>
                    {label}
                  </a>
                ) : (
                  <span aria-current="page" className={`${crumb} text-[#111]`}>
                    {label}
                  </span>
                )}
              </Fragment>
            ))}
          </motion.nav>

          <motion.h1 {...blurIn} custom={0.1} className="text-[clamp(1.875rem,8vw,3.5rem)] leading-[1.1] font-medium tracking-tight text-balance">
            {titleTop}{' '}
            <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">{titleAccent}</span>
          </motion.h1>
          <motion.p {...blurIn} custom={0.25} className="max-w-3xl text-base leading-relaxed text-[#5b5d6e] sm:text-lg">
            {text}
          </motion.p>
          <motion.div {...blurIn} custom={0.4} className="flex flex-wrap justify-center gap-3">
            <a href={primaryHref} className={`bg-brand text-white hover:bg-brand-dark ${BUTTON}`}>
              {primary}
            </a>
            <a href={secondaryHref} className={`border border-[#4f46e5] text-[#4f46e5] hover:bg-[#4f46e5]/8 ${BUTTON}`}>
              {secondary}
            </a>
          </motion.div>
        </div>

        {/* Moving strip. The list is repeated so the loop has no seam; the edges fade out. */}
        <motion.div
          {...blurIn}
          custom={0.5}
          className="marquee mx-auto mt-12 max-w-[80rem] overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] motion-reduce:[mask-image:none]"
        >
          <div className="marquee-track flex w-max">
            {[0, 1, 2, 3].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined} aria-label={copy ? undefined : 'Highlights'} className="flex shrink-0 items-center">
                {ticker.map((title) => (
                  <li key={title} className="flex items-center">
                    <span className="px-8 text-base font-medium tracking-tight whitespace-nowrap text-[#111] sm:px-12">{title}</span>
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-[#4f46e5]" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </motion.div>

        {image ? (
          <motion.div {...blurIn} custom={0.6} className="mx-auto mt-12 max-w-4xl lg:mt-14">
            <img src={image} alt={videoLabel} width="1774" height="887" className="block w-full drop-shadow-[0_30px_40px_rgba(79,70,229,0.18)]" />
          </motion.div>
        ) : (
        <motion.div {...blurIn} custom={0.6} className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-[20px] border border-[#e6e6ee] lg:mt-14">
          <video
            ref={video}
            src={videoSrc}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={videoLabel}
            className="block aspect-video w-full bg-[#f1f1f4] object-cover"
          />
        </motion.div>
        )}
      </section>
    </MotionConfig>
  )
}
