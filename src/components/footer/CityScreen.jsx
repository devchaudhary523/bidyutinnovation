import { useEffect, useRef, useState } from 'react'

const CLIPS = ['/engineering/robot-video.mp4', '/engineering/robot-retail.mp4', '/education/robotics-lab.mp4']

// The screen on the tall building: the clips play one after another, muted,
// and only while the screen is in view.
export default function CityScreen() {
  const ref = useRef(null)
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(false)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (entry.isIntersecting) setSeen(true)
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = ref.current
    if (visible && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {})
    else video.pause()
  }, [visible, index])

  return (
    <div className="bi-overlay bi-par-2" aria-hidden="true">
      <div className="bi-screen">
        <video
          ref={ref}
          // Nothing downloads until the screen has been seen once.
          src={seen ? CLIPS[index] : undefined}
          muted
          playsInline
          preload="auto"
          onEnded={() => setIndex((i) => (i + 1) % CLIPS.length)}
        />
      </div>
    </div>
  )
}
