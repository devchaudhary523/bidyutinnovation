import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { IconArrowRight, IconArrowUpRight, IconChevronRight } from '@tabler/icons-react'
import { LINKS, SITE } from '../links'
import { useIntro, useRevealed } from '../splash'
import Aurora from './Aurora'
import ScrollBend from './ScrollBend'

const caps = 'text-[11px] font-semibold tracking-[0.18em] uppercase'
const reveal = {
  initial: { opacity: 0, y: -6, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -6, filter: 'blur(8px)' },
  transition: { duration: 0.3 },
}

// The title + description options + description options and the "view all" strip, shared by the desktop panel and the mobile menu.
function MegaList({ mega, className }) {
  return (
    <ul className={className}>
      {mega.items.map(({ label, desc, href }) => (
          <li key={href}>
            <a href={href} className="group/item -m-3 flex items-start gap-4 rounded-[12px] p-3 transition-colors hover:bg-brand/8 focus-visible:bg-brand/8">
              <span className="block">
                <span className="block text-base font-medium text-[#111] normal-case transition-colors group-hover/item:text-brand">{label}</span>
                <span className="mt-1 block text-sm leading-snug font-normal tracking-normal text-[#6b6b7b] normal-case">{desc}</span>
              </span>
            </a>
          </li>
      ))}
      {/* Fills the rest of the last row: a dark strip with the hero's drifting light. */}
      <li className="relative col-span-full flex items-center justify-between gap-6 lg:col-span-2 overflow-hidden rounded-[10px] bg-night px-6 py-4 text-cream">
        <Aurora />
        <span className="relative text-base font-medium">{mega.all.label}</span>
        <a href={mega.all.href} className="relative inline-flex items-center gap-2 rounded-[4px] bg-white px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#111] uppercase transition-colors hover:bg-cream">
          View
          <IconArrowRight size={14} stroke={2.2} aria-hidden="true" />
        </a>
      </li>
    </ul>
  )
}

// The wide Education dropdown: a heading, a grid of icon + title + description, and a footer strip.
function MegaMenu({ mega }) {
  return (
    <motion.div {...reveal} className="absolute top-full left-1/2 w-[min(72rem,calc(100vw-2.5rem))] -translate-x-1/2 pt-6">
      <div className="overflow-hidden rounded-[14px] border border-black/10 bg-white shadow-xl shadow-black/10">
        <div className="px-10 py-8">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#6b6b7b] uppercase">{mega.heading}</p>
          <MegaList mega={mega} className="mt-6 grid grid-cols-3 gap-x-10 gap-y-9" />
        </div>
      </div>
    </motion.div>
  )
}

// The Robotics dropdown, in the same style as the Education one: a title and a line of text,
// soft hover tiles and the dark "view all" strip. Hover a category, then a group, to see its robots.
function RoboticsMenu({ data }) {
  const [cat, setCat] = useState(0)
  const [grp, setGrp] = useState(0)
  const category = data.categories[cat]
  const group = category.groups[grp] ?? category.groups[0]
  const tile = (active) => `group/item flex w-full cursor-pointer items-center gap-4 rounded-[12px] p-3 text-left transition-colors ${active ? 'bg-brand/8' : 'hover:bg-brand/8 focus-visible:bg-brand/8'}`
  const title = (active) => `block text-base font-medium normal-case transition-colors ${active ? 'text-brand' : 'text-[#111] group-hover/item:text-brand'}`
  const text = 'mt-0.5 block text-sm leading-snug font-normal tracking-normal text-[#6b6b7b] normal-case'

  return (
    <motion.div {...reveal} className="absolute top-full left-1/2 w-[min(64rem,calc(100vw-2.5rem))] -translate-x-1/2 pt-6">
      <div className="overflow-hidden rounded-[14px] border border-black/10 bg-white shadow-xl shadow-black/10">
        <div className="px-10 py-8">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#6b6b7b] uppercase">{data.heading}</p>
          <div className="mt-6 grid grid-cols-[1fr_1fr_1.25fr] gap-x-8">
            <ul className="space-y-1">
              {data.categories.map((c, i) => {
                return (
                  <li key={c.label}>
                    <button type="button" onPointerEnter={() => (setCat(i), setGrp(0))} onFocus={() => (setCat(i), setGrp(0))} onClick={() => (c.href ? (window.location.href = c.href) : (setCat(i), setGrp(0)))} className={tile(cat === i)}>
                      <span className="block flex-1">
                        <span className={title(cat === i)}>{c.label}</span>
                        <span className={text}>{c.desc}</span>
                      </span>
                      <IconChevronRight size={16} stroke={2} className={cat === i ? 'text-brand' : 'text-[#8a8a98]'} aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
            </ul>
            <ul className="space-y-1 border-l border-black/8 pl-8">
              {category.groups.map((g, i) => {
                const active = group === g
                return (
                  <li key={g.label}>
                    <button type="button" onPointerEnter={() => setGrp(i)} onFocus={() => setGrp(i)} onClick={() => setGrp(i)} className={tile(active)}>
                      <span className="block flex-1">
                        <span className={title(active)}>{g.label}</span>
                        <span className={text}>{g.desc}</span>
                      </span>
                      <IconChevronRight size={16} stroke={2} className={active ? 'text-brand' : 'text-[#8a8a98]'} aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="max-h-[22rem] overflow-x-hidden overflow-y-auto border-l border-black/8 pl-8">
              <ul className="space-y-1">
                {group.robots.map((r) => (
                  <li key={`${group.label}-${r.name}`}>
                    <a href={r.href} className="group/item flex items-start gap-4 rounded-[12px] p-3 transition-colors hover:bg-brand/8 focus-visible:bg-brand/8">
                      <span className="size-12 shrink-0 overflow-hidden rounded-[8px] bg-[#f1f1f4] ring-1 ring-black/10">
                        <img src={r.img} alt="" loading="lazy" className="size-full object-cover object-top" />
                      </span>
                      <span className="block flex-1">
                        <span className="flex items-center justify-between gap-2 text-base font-medium text-[#111] normal-case transition-colors group-hover/item:text-brand">
                          {r.name}
                          <IconArrowUpRight size={14} stroke={2} className="shrink-0 text-[#8a8a98]" aria-hidden="true" />
                        </span>
                        {r.models && (
                          <span className="mt-2 block space-y-1.5">
                            {r.models.map((m) => (
                              <span key={m} className="block text-sm font-normal tracking-normal text-[#6b6b7b] normal-case transition-colors hover:text-brand">
                                {m}
                              </span>
                            ))}
                          </span>
                        )}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// The same data as a plain list for the mobile menu.
function RoboticsList({ data }) {
  return (
    <div className="space-y-4 px-3 pt-2 pb-4">
      {data.categories.map((c) => (
        <div key={c.label}>
          <p className="text-sm font-semibold text-brand">{c.label}</p>
          {c.groups.map((g) => (
            <div key={g.label} className="mt-2 ml-3">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#6b6b7b] uppercase">{g.label}</p>
              <ul className="mt-1.5 space-y-2">
                {g.robots.map((r) => (
                  <li key={r.name}>
                    <a href={r.href} className="flex items-center gap-3 text-sm text-[#333]">
                      <span className="size-10 shrink-0 overflow-hidden rounded-[8px] bg-[#f1f1f4] ring-1 ring-black/10"><img src={r.img} alt="" loading="lazy" className="size-full object-cover object-top" /></span>
                      {r.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

function Plus({ open }) {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
      <path d="M6 0v12M0 6h12" />
    </svg>
  )
}

function ContactButton({ className = '' }) {
  const intro = useIntro()
  return (
    <a href={`${SITE}/contact`} className={`items-center justify-center rounded-[4px] bg-brand px-8 py-3.5 text-white transition-colors hover:bg-brand-dark ${caps} ${className}`}>
      <motion.span {...intro} custom={0.7}>
        Contact
      </motion.span>
    </a>
  )
}

// The white bar: tall at both ends for the logo and button, shallow in the
// middle, joined by two slants. The shadow follows that outline.
function Shape() {
  const end = 'pointer-events-auto h-(--side) w-(--end) shrink-0 bg-white'
  const slant = 'pointer-events-auto -mx-px h-(--side) w-6 shrink-0 bg-white'
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-0 flex items-start [filter:drop-shadow(0_1px_0_#dcdcdc)_drop-shadow(0_5px_12px_rgb(0_0_0/0.07))]">
      <span className={end} />
      <span className={`${slant} [clip-path:polygon(0_0,100%_0,100%_var(--mid),0_100%)]`} />
      <span className="pointer-events-auto h-(--mid) min-w-0 flex-1 bg-white" />
      <span className={`${slant} [clip-path:polygon(0_0,100%_0,100%_100%,0_var(--mid))]`} />
      <span className={`${end} max-lg:w-24`} />
    </div>
  )
}

export default function Navbar() {
  const ref = useRef(null)
  const intro = useIntro()
  const revealed = useRevealed()
  const [menu, setMenu] = useState(null) // label of the open desktop dropdown
  const [mobileOpen, setMobileOpen] = useState(false)
  const [section, setSection] = useState(null) // open group in the mobile menu
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape or a click elsewhere closes whatever is open.
  useEffect(() => {
    const close = () => {
      setMenu(null)
      setMobileOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && close()
    const onPointer = (e) => !ref.current.contains(e.target) && close()
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        ref={ref}
        initial={{ y: '-100%' }}
        animate={{ y: revealed ? 0 : '-100%' }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-(--side) text-[#0b1118] [--end:9.5rem] [--mid:2rem] [--side:3.5rem] lg:[--end:12.5rem] lg:[--mid:2.875rem] lg:[--side:4.5rem] xl:[--end:16.25rem]"
      >
        <ScrollBend shown={scrolled} />
        <Shape />

        <a href="/" aria-label="Bidyut Innovations home" className="pointer-events-auto absolute top-0 left-0 flex h-(--side) items-center gap-2.5 pl-5 lg:pl-8 xl:pl-20">
          <img src="/brand/bidyut-logo.png" alt="" width="28" height="28" />
          <motion.span {...intro} custom={0.2} className="font-display text-base font-semibold tracking-wide">
            BIDYUT
          </motion.span>
        </a>

        <nav aria-label="Main" className="absolute top-0 right-(--end) left-(--end) hidden h-(--mid) items-center justify-center gap-[clamp(1rem,3vw,3rem)] lg:flex">
          {LINKS.map(({ label, href, children, mega, robotics }, i) => (
            <div
              key={label}
              className={`pointer-events-auto flex h-full items-center ${mega ? '' : 'relative'}`}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setMenu(children ? label : null)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && setMenu(null)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}
            >
              <a href={href} onFocus={() => setMenu(children ? label : null)} aria-expanded={children ? menu === label : undefined} className={`group ${caps}`}>
                <motion.span {...intro} custom={0.3 + i * 0.08} className="block border-b border-transparent py-1 transition-colors group-hover:border-current">
                  {label}
                </motion.span>
              </a>
              <AnimatePresence>
                {mega && menu === label && <MegaMenu mega={mega} />}
                {robotics && menu === label && <RoboticsMenu data={robotics} />}
                {!mega && !robotics && children && menu === label && (
                  <motion.div {...reveal} className="absolute top-full left-1/2 -ml-28 pt-1">
                    <ul className="w-56 rounded-[4px] border border-black/10 bg-white p-2 text-sm shadow-xl shadow-black/10">
                      {children.map((child) => (
                        <li key={child.href}>
                          <a href={child.href} className="block rounded-[4px] px-3 py-2 hover:bg-brand/10 hover:text-brand">
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="absolute top-0 right-0 flex h-(--side) items-center pr-5 lg:pr-8 xl:pr-20">
          <ContactButton className="pointer-events-auto hidden lg:flex" />
          <button type="button" aria-expanded={mobileOpen} aria-controls="mobile-menu" onClick={() => setMobileOpen((v) => !v)} className={`pointer-events-auto cursor-pointer py-3 lg:hidden ${caps}`}>
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav {...reveal} id="mobile-menu" aria-label="Main" className="pointer-events-auto absolute inset-x-3 top-full mt-2 max-h-[calc(100svh-5rem)] overflow-y-auto rounded-[4px] border border-black/10 bg-white p-2 shadow-xl shadow-black/10 lg:hidden">
              {LINKS.map(({ label, href, children, mega, robotics }) =>
                children ? (
                  <div key={label}>
                    <button type="button" aria-expanded={section === label} onClick={() => setSection(section === label ? null : label)} className={`flex w-full cursor-pointer items-center justify-between px-3 py-3.5 ${caps}`}>
                      {label}
                      <Plus open={section === label} />
                    </button>
                    {section === label && mega && <MegaList mega={mega} className="grid gap-5 px-3 pt-2 pb-4 sm:grid-cols-2" />}
                    {section === label && robotics && <RoboticsList data={robotics} />}
                    {section === label &&
                      !mega &&
                      !robotics &&
                      children.map((child) => (
                        <a key={child.href} href={child.href} className="block px-6 py-2 text-sm text-[#555]">
                          {child.label}
                        </a>
                      ))}
                  </div>
                ) : (
                  <a key={label} href={href} className={`block px-3 py-3.5 ${caps}`}>
                    {label}
                  </a>
                ),
              )}
              <ContactButton className="mt-2 flex" />
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </MotionConfig>
  )
}
