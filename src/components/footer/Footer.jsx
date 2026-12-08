import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'
import { CONTACT_EMAIL, FOOTER_COLUMNS, LEGAL_LINKS, SITE, SOCIAL_LINKS } from '../../links'
import SmartCity from './SmartCity'

const YEAR = new Date().getFullYear()

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-light'
const textLink = `transition-colors hover:text-brand-light ${focus}`

const SOCIAL_ICONS = {
  LinkedIn: (
    <>
      <rect x="3" y="9" width="4" height="12" rx="1" />
      <circle cx="5" cy="5" r="2.2" />
      <path d="M10 9h3.8v1.8c.6-1.1 2-2.1 4-2.1 3.3 0 4.2 2 4.2 5V21h-4v-6.3c0-1.6-.4-2.7-1.9-2.7s-2.1 1.1-2.1 2.7V21h-4z" />
    </>
  ),
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </g>
  ),
  YouTube: <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3z" />,
}

function Heading({ number, children }) {
  return (
    <h3 className="mb-4 text-[11px] onescreen:mb-2 font-medium tracking-[0.16em] text-white/45 uppercase">
      {String(number).padStart(2, '0')} — {children}
    </h3>
  )
}

export default function Footer() {
  return (
    <MotionConfig reducedMotion="user">
      <footer id="footer" className="bg-night text-white/75 onescreen:flex onescreen:h-svh onescreen:flex-col onescreen:pt-24">
        <div className="mx-auto w-full max-w-[96rem] px-5 pt-16 pb-6 sm:px-10 lg:px-16 onescreen:pt-3 onescreen:pb-0">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 xl:grid-cols-[1.45fr_1.2fr_1.15fr_0.8fr_1.1fr] xl:gap-10 onescreen:gap-y-0">
            <motion.section {...blurInView} aria-label="About Bidyut Innovation" className="col-span-2 md:col-span-3 xl:col-span-1">
              <a href={SITE} aria-label="Bidyut Innovation home" className={`inline-flex items-center gap-3 text-white ${focus}`}>
                <span aria-hidden="true" className="size-11 onescreen:size-9 bg-white [mask-image:url(/brand/bidyut-logo.png)] [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat]" />
                <span className="font-display text-xl font-semibold">Bidyut Innovation</span>
              </a>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/60 onescreen:mt-3 onescreen:text-sm">
                Shaping tomorrow&rsquo;s technology. We pioneer at the intersection of human creativity and robotic precision — in classrooms, industries, and beyond.
              </p>
              <ul className="mt-6 flex gap-2.5 onescreen:mt-3">
                {SOCIAL_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Bidyut Innovation on ${label}`}
                      title={label}
                      className={`grid size-10 place-items-center rounded-[4px] border border-white/15 text-white transition-colors hover:border-brand hover:bg-brand onescreen:size-9 ${focus}`}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        {SOCIAL_ICONS[label]}
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.section>

            {FOOTER_COLUMNS.map(({ title, links }, i) => (
              <motion.nav key={title} {...blurInView} custom={0.12 * (i + 1)} aria-label={title}>
                <Heading number={i + 1}>{title}</Heading>
                <ul className="text-[15px] onescreen:text-sm">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <a href={href} className={`inline-block py-1.5 onescreen:py-0.5 ${textLink}`}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.nav>
            ))}

            <motion.section {...blurInView} custom={0.48} aria-label="Contact" className="col-span-2 md:col-span-3 xl:col-span-1">
              <Heading number={FOOTER_COLUMNS.length + 1}>Contact</Heading>
              <address className="space-y-3 pt-1.5 text-[15px] leading-relaxed not-italic onescreen:space-y-2 onescreen:pt-0 onescreen:text-sm">
                <p>
                  <a href={`mailto:${CONTACT_EMAIL}`} className={`font-medium text-brand-light transition-colors hover:text-white ${focus}`}>
                    {CONTACT_EMAIL}
                  </a>
                </p>
                <p>
                  901 Cliffton Corporate Park
                  <br />
                  11/6, AB Road, Sector A, Slice 6
                  <br />
                  Aranya Nagar, VijayNagar, Indore
                  <br />
                  Madhya Pradesh — 452010
                </p>
                <p className="text-white/55">Monday to Saturday: 10:00 AM to 8:00 PM</p>
              </address>
            </motion.section>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 onescreen:mt-3 onescreen:pt-2.5 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© {YEAR} Bidyut Innovation Pvt. Ltd. All rights reserved.</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {LEGAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={textLink}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <SmartCity />
      </footer>
    </MotionConfig>
  )
}
