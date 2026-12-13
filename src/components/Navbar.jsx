import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { IconArrowRight, IconArticle, IconBooks, IconBuildingFactory2, IconDeviceLaptop, IconPresentation, IconRobot, IconTrophy } from '@tabler/icons-react'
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

const MEGA_ICONS = { robot: IconRobot, tools: IconBuildingFactory2, books: IconBooks, teacher: IconPresentation, lms: IconDeviceLaptop, trophy: IconTrophy, blog: IconArticle }

// The icon + title + description options and the "view all" strip, shared by the desktop panel and the mobile menu.
function MegaList({ mega, className }) {
  return (
    <ul className={className}>
      {mega.items.map(({ label, desc, icon, href }) => {
        const Icon = MEGA_ICONS[icon]
        return (
          <li key={href}>
            <a href={href} className="group/item -m-3 flex items-start gap-4 rounded-[12px] p-3 transition-colors hover:bg-brand/8 focus-visible:bg-brand/8">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-white transition-colors group-hover/item:bg-brand-dark">
                <Icon size={20} stroke={1.8} aria-hidden="true" />
              </span>
              <span className="block">
                <span className="block text-base font-medium text-[#111] normal-case transition-colors group-hover/item:text-brand">{label}</span>
                <span className="mt-1 block text-sm leading-snug font-normal tracking-normal text-[#6b6b7b] normal-case">{desc}</span>
              </span>
            </a>
          </li>
        )
      })}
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
          {LINKS.map(({ label, href, children, mega }, i) => (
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
                {!mega && children && menu === label && (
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
              {LINKS.map(({ label, href, children, mega }) =>
                children ? (
                  <div key={label}>
                    <button type="button" aria-expanded={section === label} onClick={() => setSection(section === label ? null : label)} className={`flex w-full cursor-pointer items-center justify-between px-3 py-3.5 ${caps}`}>
                      {label}
                      <Plus open={section === label} />
                    </button>
                    {section === label && mega && <MegaList mega={mega} className="grid gap-5 px-3 pt-2 pb-4 sm:grid-cols-2" />}
                    {section === label &&
                      !mega &&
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
