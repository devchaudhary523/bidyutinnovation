import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import Aurora from './Aurora'

const DURATION = 1.4
const BLUR = 24 // px at its strongest

const reset = (image, shown) => {
  Object.assign(image.style, { opacity: shown ? 1 : 0, zIndex: shown ? 1 : 0, filter: '', transform: '', maskImage: '' })
}

// When `index` changes, a soft edge sweeps down the panel: the old picture blurs
// away and the new one comes into focus behind the edge.
// With `cutout` the pictures are see-through and sit on the hero's moving light.
export default function BlurPortrait({ slides, index, cutout = false }) {
  const imageRefs = useRef([])
  const shown = useRef(0)

  useEffect(() => {
    const previous = shown.current
    if (previous === index) return
    shown.current = index
    const from = imageRefs.current[previous]
    const to = imageRefs.current[index]
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    Object.assign(from.style, { opacity: 1, zIndex: 1 })
    Object.assign(to.style, { opacity: reduced ? 0 : 1, zIndex: 2 })

    const state = { p: 0 }
    const draw = () => {
      const { p } = state
      if (reduced) {
        to.style.opacity = p
        return
      }
      // The edge is 45% of the panel tall and travels from above it to below it.
      const edge = p * 145
      to.style.maskImage = `linear-gradient(to bottom, #000 ${edge - 45}%, transparent ${edge}%)`
      // Slightly enlarged while blurred, so the borders stay solid.
      to.style.filter = `blur(${(1 - p) * BLUR}px)`
      to.style.transform = `scale(${1 + (1 - p) * 0.08})`
      from.style.filter = `blur(${p * BLUR}px)`
      from.style.transform = `scale(${1 + p * 0.08})`
      // A see-through picture would otherwise show the old one behind the new.
      if (cutout) from.style.maskImage = `linear-gradient(to bottom, transparent ${edge - 45}%, #000 ${edge}%)`
    }
    draw()

    const finish = () => {
      reset(from, false)
      reset(to, true)
    }
    const tween = gsap.to(state, { p: 1, duration: DURATION, ease: 'power2.inOut', onUpdate: draw, onComplete: finish })

    return () => {
      tween.kill()
      finish()
    }
  }, [index, cutout])

  return (
    <div className="relative isolate min-h-[28rem] w-full overflow-hidden rounded-[20px] bg-black sm:min-h-[36rem] lg:min-h-0">
      {cutout && <Aurora />}
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          ref={(el) => (imageRefs.current[i] = el)}
          src={slide.src}
          alt={slide.alt}
          aria-hidden={i !== index}
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: `${slide.focus[0] * 100}% ${slide.focus[1] * 100}%`, opacity: i === 0 ? 1 : 0 }}
        />
      ))}
    </div>
  )
}
