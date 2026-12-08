import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { blurIn } from '../blurIn'
import { LINKS, SITE } from '../links'

function Plus({ open }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
      <path d="M6 0v12M0 6h12" />
    </svg>
  )
}

function ContactButton({ className = '' }) {
  return (
    <a href={`${SITE}/contact`} className={`group relative flex items-center justify-center overflow-hidden rounded-[4px] bg-[#07060d] text-[15px] text-white ${className}`}>
      {/* Logo-coloured light along the top edge */}
      <span aria-hidden="true" className="button-glow absolute inset-0 transition-transform duration-500 group-hover:translate-y-3 group-hover:scale-150" />
      <motion.span {...blurIn} custom={0.7} className="relative">
        Contact
      </motion.span>
    </a>
  )
}

export default function Navbar() {
  const ref = useRef(null)
  const [menu, setMenu] = useState(null) // label of the open desktop dropdown
  const [mobileOpen, setMobileOpen] = useState(false)
  const [section, setSection] = useState(null) // open group in the mobile menu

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
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 px-3 pt-3 text-[#111] sm:pt-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="pointer-events-auto relative mx-auto max-w-[67rem]"
        >
          <div className="flex h-16 items-center justify-between rounded-md bg-[#fcf9f3] p-2 pl-4 shadow-lg shadow-black/10">
            <a href={SITE} aria-label="Bidyut Innovations home" className="flex items-center gap-2">
              <img src="/brand/bidyut-logo.png" alt="" width="30" height="30" />
              <motion.span {...blurIn} custom={0.2} className="font-display text-lg font-semibold tracking-wide">
                BIDYUT
              </motion.span>
            </a>

            <nav aria-label="Main" className="absolute left-1/2 hidden h-full -translate-x-1/2 items-center gap-10 text-[15px] lg:flex">
              {LINKS.map(({ label, href, children }, i) =>
                children ? (
                  <div
                    key={label}
                    className="relative flex h-full items-center"
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setMenu(label)}
                    onPointerLeave={(e) => e.pointerType === 'mouse' && setMenu(null)}
                    onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}
                  >
                    <button type="button" aria-expanded={menu === label} onClick={() => setMenu(menu === label ? null : label)} className="flex cursor-pointer items-center gap-1 hover:text-brand">
                      <motion.span {...blurIn} custom={0.3 + i * 0.08} className="flex items-center gap-1">
                        {label}
                        <Plus open={menu === label} />
                      </motion.span>
                    </button>
                    <AnimatePresence>
                      {menu === label && (
                        <motion.div initial={{ opacity: 0, y: -6, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -6, filter: 'blur(8px)' }} transition={{ duration: 0.3 }} className="absolute top-full -left-4 pt-1.5">
                          <ul className="w-56 rounded-md bg-[#fcf9f3] p-2 shadow-xl">
                            {children.map((child) => (
                              <li key={child.href}>
                                <a href={child.href} className="block rounded px-3 py-2 hover:bg-brand/10 hover:text-brand">
                                  {child.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <a key={label} href={href} className="hover:text-brand">
                    <motion.span {...blurIn} custom={0.3 + i * 0.08} className="inline-block">
                      {label}
                    </motion.span>
                  </a>
                ),
              )}
            </nav>

            <ContactButton className="hidden h-12 w-[102px] lg:flex" />

            <button type="button" aria-expanded={mobileOpen} aria-controls="mobile-menu" onClick={() => setMobileOpen((v) => !v)} className="flex h-12 cursor-pointer items-center gap-2 px-3 text-[15px] lg:hidden">
              Menu
              <Plus open={mobileOpen} />
            </button>
          </div>

          <AnimatePresence>
            {mobileOpen && (
              <motion.nav id="mobile-menu" aria-label="Main" initial={{ opacity: 0, y: -8, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -8, filter: 'blur(8px)' }} className="absolute inset-x-0 top-full mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-md bg-[#fcf9f3] p-2 lg:hidden">
                {LINKS.map(({ label, href, children }) =>
                  children ? (
                    <div key={label}>
                      <button type="button" aria-expanded={section === label} onClick={() => setSection(section === label ? null : label)} className="flex w-full cursor-pointer items-center justify-between px-3 py-3">
                        {label}
                        <Plus open={section === label} />
                      </button>
                      {section === label &&
                        children.map((child) => (
                          <a key={child.href} href={child.href} className="block px-6 py-2 text-sm text-[#555]">
                            {child.label}
                          </a>
                        ))}
                    </div>
                  ) : (
                    <a key={label} href={href} className="block px-3 py-3">
                      {label}
                    </a>
                  ),
                )}
                <ContactButton className="mt-2 h-12" />
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.div>
      </header>
    </MotionConfig>
  )
}
