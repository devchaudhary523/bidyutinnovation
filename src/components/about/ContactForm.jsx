import { IconCheck } from '@tabler/icons-react'
import { MotionConfig, motion } from 'framer-motion'
import { useState } from 'react'
import { blurInView } from '../../blurIn'
import BlurPortrait from '../BlurPortrait'

const EMAIL = 'Info@bidyutrobotics.com'
const PHONE = '+91-93707-82979'
const CAREERS = `mailto:${EMAIL}?subject=Careers`
const SERVICES = ['Robot Lab for School', 'Robot Lab for College', 'Robotic Solutions for Industry']

// One picture; the head and hands sit around the middle of it.
const PORTRAIT = [{ src: '/contact/handshake.jpg', alt: 'A man shaking hands with a humanoid robot', focus: [0.5, 0.6] }]

const CONTACTS = [
  { label: 'Sales Inquiry', value: PHONE, href: `tel:${PHONE.replaceAll('-', '')}`, icon: 'phone' },
  { label: 'Email ID', value: EMAIL, href: `mailto:${EMAIL}`, icon: 'mail' },
  { label: 'Career Inquiry', value: 'Apply by email', href: CAREERS, icon: 'briefcase' },
]

const ICONS = {
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  briefcase: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
}

// The box around an input: lights up while the input inside has focus.
const BOX =
  'flex items-center rounded-[4px] border border-[#dddbf0] bg-[#fafaff] transition-[border-color,box-shadow,background-color] hover:border-brand/45 focus-within:border-brand focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgb(79_70_229/0.14)]'
const INPUT = 'w-full min-w-0 bg-transparent px-3 py-3 text-sm text-[#17133a] outline-none placeholder:text-[#9997b0]'
const LABEL = 'mb-2 block text-[11px] font-semibold tracking-[0.14em] text-[#4d4a6b] uppercase'

function Icon({ name, className }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d={ICONS[name]} />
    </svg>
  )
}

function Field({ label, icon, prefix, optional, ...input }) {
  return (
    <label className="block">
      <span className={LABEL}>
        {label}
        {optional ? <span className="font-normal tracking-normal text-[#9997b0] normal-case"> (optional)</span> : <span className="text-brand"> *</span>}
      </span>
      <span className={BOX}>
        <Icon name={icon} className="ml-4 text-brand" />
        {prefix && <span className="ml-3 border-r border-[#dddbf0] pr-3 text-sm text-[#4d4a6b]">{prefix}</span>}
        <input required={!optional} className={INPUT} {...input} />
      </span>
    </label>
  )
}

export default function ContactForm() {
  const [sent, setSent] = useState(false)

  // There is no server to post to, so the message goes out through the visitor's email app.
  const send = (event) => {
    event.preventDefault()
    const { name, email, phone, message, service } = Object.fromEntries(new FormData(event.target))
    const body = [message, '', `Name: ${name}`, `Email: ${email}`, phone ? `Phone: +91 ${phone}` : null]
      .filter((line) => line !== null)
      .join('\n')
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(service)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  // Same arrangement as Robotics Solutions: a card on the left, a tall picture on the right.
  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" className="bg-white p-5 text-[#17133a] sm:p-10 lg:p-20 pinned:flex pinned:min-h-svh pinned:pt-[6.5rem] pinned:pb-4">
        <div className="grid w-full gap-4 lg:grid-cols-2">
          <motion.div
            {...blurInView}
            className="flex min-w-0 flex-col gap-6 rounded-[20px] border border-brand/15 bg-white p-5 shadow-[0_18px_50px_rgb(79_70_229/0.14)] sm:p-8 lg:min-h-[44.5rem] lg:p-10 pinned:min-h-0 pinned:gap-4 pinned:p-7"
          >
            <motion.h2 {...blurInView} custom={0.2} className="text-4xl leading-tight font-medium tracking-tight text-[#111] sm:text-5xl">
              Let’s <span className="text-[#6d28d9]">Grow Together.</span>
            </motion.h2>

            <motion.div {...blurInView} custom={0.35} className="flex flex-1 flex-col">
              <form onSubmit={send} className="flex flex-1 flex-col gap-4">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Your Name" icon="user" name="name" autoComplete="name" placeholder="Your Name" />
                  <Field label="Email" icon="mail" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
                </div>
                <Field
                  label="Phone"
                  icon="phone"
                  prefix="+91"
                  optional
                  name="phone"
                  type="tel"
                  autoComplete="tel-national"
                  placeholder="10-digit number"
                  pattern="[0-9 ]{10,12}"
                  title="A 10-digit phone number"
                />

                <fieldset>
                  <legend className={LABEL}>Select Services</legend>
                  <div className="flex flex-wrap gap-2.5">
                    {SERVICES.map((service, i) => (
                      <label
                        key={service}
                        className="group flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#dddbf0] bg-white px-4 py-2.5 text-sm text-[#4d4a6b] transition-colors hover:border-brand has-checked:border-brand has-checked:text-brand has-checked:shadow-[inset_0_0_0_1px_var(--color-brand)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
                      >
                        <input type="radio" name="service" value={service} defaultChecked={i === 0} className="sr-only" />
                      <IconCheck size={16} stroke={2.2} aria-hidden="true" className="hidden group-has-checked:block" />
                        {service}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <label className="flex flex-1 flex-col">
                  <span className={LABEL}>
                    Your Message<span className="text-brand"> *</span>
                  </span>
                  <span className={`${BOX} flex-1`}>
                    <textarea name="message" required placeholder="Tell us what you need" className={`${INPUT} h-full min-h-24 resize-none px-4`} />
                  </span>
                </label>

                <p role="status" className="text-sm text-[#6b6b6b]">
                  {sent ? (
                    `Your email app should open with the message ready. If it doesn’t, write to ${EMAIL}.`
                  ) : (
                    <>
                      Note: Business inquiry only, check our{' '}
                      <a href={CAREERS} className="font-medium text-brand hover:underline">
                        Career page
                      </a>{' '}
                      for jobs.
                    </>
                  )}
                </p>
                <button
                  type="submit"
                  className="self-start cursor-pointer rounded-[4px] bg-brand px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  Send Message
                </button>
              </form>
            </motion.div>

            <ul className="grid gap-3 border-t border-brand/15 pt-4 sm:grid-cols-3" aria-label="Contact information">
              {CONTACTS.map(({ label, value, href, icon }) => (
                <li key={label} className="min-w-0">
                  <a href={href} className="group flex items-center gap-2.5">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-[4px] bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon name={icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-[#6b6b6b]">{label}</span>
                      <span className="block text-xs font-medium break-words group-hover:text-brand">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...blurInView} custom={0.25} className="grid">
            <BlurPortrait slides={PORTRAIT} index={0} />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
