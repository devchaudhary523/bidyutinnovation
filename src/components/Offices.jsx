import { MotionConfig, motion } from 'framer-motion'
import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { blurInView } from '../blurIn'
import OfficeMap from './OfficeMap'
import { LEGS, OFFICES, START } from './officeData'

const STAY = 2.8 // seconds in each city
const TRAVEL = 1.6 // seconds to the next one
const STOP = STAY + TRAVEL

// `centered` puts a large heading above the tabs and map (About page).
export default function Offices({
  title = 'Five cities, one team and Infinite Visions',
  intro = 'Headquartered in Indore, with offices in Bengaluru, Hyderabad, Mumbai and Delhi.',
  centered = false,
}) {
  const sectionRef = useRef(null)
  const tabsRef = useRef(null)
  const clock = useRef(0)
  const position = useRef(0) // distance of the marker along the route
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const office = OFFICES[active]

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // Runs the tour: moves the marker, draws the route behind it, fills the tabs.
  useEffect(() => {
    if (!visible) return
    const section = sectionRef.current
    const route = section.querySelector('[data-route]')
    const marker = section.querySelector('[data-marker]')
    const fills = section.querySelectorAll('[data-fill]')

    // How far along the route each city is.
    const measure = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    const stops = [0, ...LEGS.map((_, i) => (measure.setAttribute('d', START + LEGS.slice(0, i + 1).join('')), measure.getTotalLength()))]
    const total = stops.at(-1)

    const tick = (_, delta) => {
      const seconds = Math.min(delta, 100) / 1000
      if (!paused) clock.current = (clock.current + seconds) % (STOP * OFFICES.length)
      const index = Math.floor(clock.current / STOP)
      const spent = clock.current - index * STOP
      const moving = Math.min(1, Math.max(0, spent - STAY) / TRAVEL)
      const next = stops[index + 1] ?? stops[index]
      const target = stops[index] + (next - stops[index]) * (0.5 - Math.cos(Math.PI * moving) / 2)
      // Glides there, so picking another city doesn't make the marker jump.
      position.current += (target - position.current) * Math.min(1, seconds * 10)

      const point = route.getPointAtLength(position.current)
      marker.setAttribute('transform', `translate(${point.x} ${point.y})`)
      route.setAttribute('stroke-dashoffset', 1 - position.current / total)
      fills.forEach((fill, i) => (fill.style.transform = `scaleX(${i === index ? spent / STOP : 0})`))
      setActive(index)
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [visible, paused])

  // On narrow screens, keep the current city's tab in view.
  useEffect(() => {
    const tabs = tabsRef.current
    const tab = tabs.children[active]
    tabs.scrollTo({ left: tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  const choose = (index) => {
    clock.current = index * STOP
    setActive(index)
  }

  const header = (
    <div className={`flex flex-col gap-4 ${centered ? 'mx-auto max-w-4xl items-center text-center' : ''}`}>
      <motion.h2
        {...blurInView}
        className={`leading-tight font-medium text-balance ${centered ? 'text-[clamp(2rem,4.4vw,3.5rem)] tracking-tight' : 'text-[clamp(2rem,3.4vw,2.75rem)]'}`}
      >
        {title}
      </motion.h2>
      <motion.p {...blurInView} custom={0.15} className={`text-base text-[#4d4a6b] sm:text-lg ${centered ? 'max-w-3xl text-balance' : 'max-w-xl'}`}>
        {intro}
      </motion.p>
    </div>
  )

  return (
    <MotionConfig reducedMotion="user">
      <section ref={sectionRef} id="offices" className={`relative overflow-hidden bg-white px-5 py-20 text-[#17133a] sm:px-10 lg:px-20 ${centered ? 'lg:pt-24 lg:pb-8' : 'lg:flex lg:min-h-svh lg:items-center lg:pt-28 lg:pb-8'}`}>
        {centered && <div className="relative mb-10 lg:mb-6">{header}</div>}
        <div className="relative grid w-full gap-10 lg:grid-cols-[11fr_9fr] lg:items-center">
          <div className="flex min-w-0 flex-col gap-8">
            {!centered && header}

            <motion.div {...blurInView} custom={0.3} className="flex flex-col gap-4">
              <div ref={tabsRef} role="group" aria-label="Choose an office" className="relative flex overflow-x-auto rounded-[4px] border border-brand/15 bg-white shadow-[0_10px_30px_rgb(79_70_229/0.22)] [scrollbar-width:none]">
                {OFFICES.map(({ id, name }, i) => (
                  <button
                    key={id}
                    type="button"
                    aria-current={i === active}
                    onClick={() => choose(i)}
                    className={`relative flex-1 shrink-0 cursor-pointer border-l border-brand/10 px-4 py-4 text-sm whitespace-nowrap transition-colors first:border-l-0 hover:text-brand ${
                      i === active ? 'font-medium text-brand' : 'text-[#4d4a6b]'
                    }`}
                  >
                    {name}
                    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-brand/10">
                      <span data-fill className="absolute inset-0 origin-left bg-brand" style={{ transform: 'scaleX(0)' }} />
                    </span>
                  </button>
                ))}
              </div>

              <div className="relative flex min-h-56 flex-col justify-center gap-3 rounded-[20px] border border-brand/15 bg-white p-8 shadow-[0_18px_50px_rgb(79_70_229/0.3)]">
                <p className="text-xs tracking-[0.2em] text-brand uppercase">{office.note}</p>
                <h3 className="font-display text-3xl tracking-wide uppercase">{office.name}</h3>
                <address className="max-w-md pr-6 text-base leading-relaxed text-[#4d4a6b] not-italic">
                  {office.street}
                  <span className="block text-[#17133a]">{office.region}</span>
                </address>
                <button
                  type="button"
                  aria-label={paused ? 'Play the office tour' : 'Pause the office tour'}
                  onClick={() => setPaused((v) => !v)}
                  className="absolute top-5 right-5 flex size-8 cursor-pointer items-center justify-center rounded-[4px] border border-brand/25 text-brand hover:bg-brand/10"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" fill="currentColor">
                    <path d={paused ? 'M2 1l7 4-7 4z' : 'M2 1h2v8H2zM6 1h2v8H6z'} />
                  </svg>
                </button>
              </div>
            </motion.div>
          </div>

          <motion.div {...blurInView} custom={0.2} className="flex flex-col gap-3">
            <div className={`flex h-[26rem] items-center justify-center [container-type:size] ${centered ? 'lg:h-[calc(100svh-22rem)] lg:min-h-[27rem]' : 'lg:h-[calc(100svh-11rem)] lg:min-h-[30rem]'}`}>
              <OfficeMap active={active} />
            </div>
            <p className="text-center text-[11px] text-[#4d4a6b]">
              Straight-line distances from Indore. Map:{' '}
              <a href="https://github.com/datameet/maps" className="underline hover:text-brand">
                DataMeet
              </a>
              ,{' '}
              <a href="https://creativecommons.org/licenses/by/4.0/" className="underline hover:text-brand">
                CC BY 4.0
              </a>
            </p>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
