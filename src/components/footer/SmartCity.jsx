import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { blurInView } from '../../blurIn'
import CityScreen from './CityScreen'
import './city.css'

// The artwork is large, so it is only fetched once the footer is getting close.
// It animates while on screen and shifts slightly with the mouse for depth.
export default function SmartCity() {
  const ref = useRef(null)
  const [art, setArt] = useState('')

  useEffect(() => {
    const city = ref.current
    let wanted = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        city.classList.toggle('bi-paused', !entry.isIntersecting)
        if (!entry.isIntersecting || wanted) return
        wanted = true
        import('./city.svg?raw').then((file) => setArt(file.default))
      },
      { rootMargin: '600px 0px' },
    )
    observer.observe(city)

    const still = window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches
    const lean = (x, y) => {
      city.style.setProperty('--bi-px', x.toFixed(3))
      city.style.setProperty('--bi-py', y.toFixed(3))
    }
    const onMove = (e) => {
      const box = city.getBoundingClientRect()
      lean(((e.clientX - box.left) / box.width - 0.5) * 2, ((e.clientY - box.top) / box.height - 0.5) * 2)
    }
    const onLeave = () => lean(0, 0)
    if (!still) {
      city.addEventListener('pointermove', onMove, { passive: true })
      city.addEventListener('pointerleave', onLeave)
    }

    return () => {
      observer.disconnect()
      city.removeEventListener('pointermove', onMove)
      city.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className="bi-city bi-paused">
      {/* Our own static file, so it is safe to insert as markup */}
      <div className="bi-city-stage" dangerouslySetInnerHTML={{ __html: art }} />
      {art && <CityScreen />}
      <div className="bi-city-headline">
        <motion.p {...blurInView}>
          Smart City <span className="bi-grad">Bidyut Innovation</span>
        </motion.p>
      </div>
      <div className="bi-city-fade" aria-hidden="true" />
    </div>
  )
}
