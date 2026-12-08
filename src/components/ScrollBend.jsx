import { useEffect, useRef, useState } from 'react'

// Only Chromium browsers can bend the page behind an element. The rest get a soft blur.
const CAN_BEND = /Chrome\//.test(navigator.userAgent)

// The bend map: grey leaves a pixel where it is, less green pulls in what is
// above it. So content stretches, then squeezes, as it crosses the lower edge.
const bendMap = (width, height) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
      '<linearGradient id="g" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0.3" stop-color="rgb(128,128,128)"/>' +
      '<stop offset="0.76" stop-color="rgb(128,0,128)"/>' +
      '<stop offset="1" stop-color="rgb(128,128,128)"/>' +
      '</linearGradient><rect width="100%" height="100%" fill="url(#g)"/></svg>',
  )}`

// A strip under the navbar that acts like the edge of a glass lens.
export default function ScrollBend({ shown }) {
  const ref = useRef(null)
  const [size, setSize] = useState(null)

  useEffect(() => {
    if (!CAN_BEND) return
    const observer = new ResizeObserver(() => setSize({ width: ref.current.offsetWidth, height: ref.current.offsetHeight }))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const layer = `absolute inset-0 transition-opacity duration-300 ${shown ? 'opacity-100' : 'opacity-0'}`

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-x-0 top-0 h-[calc(var(--side)+1.25rem)]">
      {CAN_BEND ? (
        size && (
          <>
            <svg width="0" height="0" className="absolute">
              <filter id="nav-bend" x="0" y="0" width={size.width} height={size.height} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feImage href={bendMap(size.width, size.height)} x="0" y="0" width={size.width} height={size.height} result="map" />
                <feDisplacementMap in="SourceGraphic" in2="map" scale="26" xChannelSelector="R" yChannelSelector="G" />
                <feGaussianBlur stdDeviation="0.6" />
              </filter>
            </svg>
            <span className={`${layer} [backdrop-filter:url(#nav-bend)]`} />
          </>
        )
      ) : (
        <>
          <span className={`${layer} backdrop-blur-[3px] [mask-image:linear-gradient(#000_65%,transparent)]`} />
          <span className={`${layer} backdrop-blur-[6px] [mask-image:linear-gradient(#000_40%,transparent_80%)]`} />
        </>
      )}
    </div>
  )
}
