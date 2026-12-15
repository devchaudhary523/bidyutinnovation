import { useEffect, useRef, useState } from 'react'

// A framed player that runs through the clips one after another.
export default function VideoReel({ clips, index, onChange }) {
  const frameRef = useRef(null)
  const videoRef = useRef(null)
  const barRefs = useRef([])
  const [visible, setVisible] = useState(false)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(frameRef.current)
    return () => observer.disconnect()
  }, [])

  // Only play while on screen.
  useEffect(() => {
    const video = videoRef.current
    if (visible && !paused) video.play().catch(() => {})
    else video.pause()
  }, [visible, paused, index])

  // Fill the progress bar of the current clip.
  useEffect(() => {
    let frame
    const draw = () => {
      const video = videoRef.current
      barRefs.current.forEach((bar, i) => {
        const done = i < index ? 1 : i > index ? 0 : video.currentTime / video.duration || 0
        bar.style.transform = `scaleX(${done})`
      })
      frame = requestAnimationFrame(draw)
    }
    if (visible) draw()
    return () => cancelAnimationFrame(frame)
  }, [visible, index])

  return (
    <div ref={frameRef} className="relative aspect-video w-full lg:aspect-auto lg:min-h-80 lg:flex-1 pinned:min-h-0">
      <span aria-hidden="true" className="chamfer-line" />
      <div className="chamfer absolute inset-0 overflow-hidden bg-[#0b0a14]">
        <video
          ref={videoRef}
          key={clips[index].src}
          src={`${clips[index].src}#t=0.1`}
          aria-label={clips[index].label}
          muted
          playsInline
          preload="auto"
          onLoadedData={(e) => visible && !paused && e.currentTarget.play().catch(() => {})}
          onError={() => clips.length > 1 && onChange((index + 1) % clips.length)}
          onEnded={() => onChange((index + 1) % clips.length)}
          className="absolute inset-0 size-full object-cover"
        />

        <div className="absolute right-[4.25rem] bottom-5 left-5 flex h-8 items-center gap-2 bg-[#1c2d3b]/55 px-3 backdrop-blur-md">
          {clips.map((clip, i) => (
            <button
              key={clip.src}
              type="button"
              aria-label={`Video ${i + 1} of ${clips.length}: ${clip.label}`}
              aria-current={i === index}
              onClick={() => {
                if (i === index) videoRef.current.currentTime = 0
                else onChange(i)
              }}
              className="group flex h-full flex-1 cursor-pointer items-center"
            >
              <span className="relative block h-[3px] w-full overflow-hidden bg-white/35 group-hover:h-[5px]">
                <span ref={(el) => (barRefs.current[i] = el)} className="absolute inset-0 origin-left bg-white" style={{ transform: 'scaleX(0)' }} />
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label={paused ? 'Play video' : 'Pause video'}
          onClick={() => setPaused((v) => !v)}
          className="absolute right-5 bottom-5 flex size-8 cursor-pointer items-center justify-center bg-[#1c2d3b]/55 text-white backdrop-blur-md hover:bg-[#1c2d3b]/80"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" fill="currentColor">
            <path d={paused ? 'M2 1l7 4-7 4z' : 'M2 1h2v8H2zM6 1h2v8H6z'} />
          </svg>
        </button>
      </div>
    </div>
  )
}
