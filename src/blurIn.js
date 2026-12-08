// Text sharpens out of a blur as it appears. Pass the delay (seconds) as `custom`:
// <motion.span {...blurIn} custom={0.4} />
const variants = {
  hidden: { opacity: 0, y: 14, filter: 'blur(16px)' },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.2, delay, ease: [0.2, 0.7, 0.2, 1] },
  }),
}

export const blurIn = { variants, initial: 'hidden', animate: 'show' }

// The same effect, starting once the element has scrolled a little way up the screen.
export const blurInView = { variants, initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } }
