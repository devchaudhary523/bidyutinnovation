import { LEGS, OFFICES, START } from './officeData'

const ROUTE = START + LEGS.join('')
const percent = (value, total) => `${(value / total) * 100}%`

// The tour (see Offices.jsx) moves the elements marked data-route and data-marker.
export default function OfficeMap({ active }) {
  return (
    <div className="relative aspect-[9/10] w-[min(100cqw,100cqh*0.9)]" aria-hidden="true">
      <div className="map-grid absolute -inset-[8%]" />
      {/* Its own layer, so the moving parts don't make it redraw */}
      <img src="/offices/india.svg" alt="" className="absolute inset-0 size-full [will-change:transform]" />
      <svg viewBox="0 0 720 800" className="absolute inset-0 size-full overflow-visible">
        <mask id="route-cover" maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="800">
          <path data-route d={ROUTE} fill="none" stroke="#fff" strokeWidth="8" pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />
        </mask>
        <path d={ROUTE} fill="none" strokeWidth="3" strokeDasharray="4 6" strokeLinecap="round" mask="url(#route-cover)" className="stroke-brand" />

        {OFFICES.map(({ id, at }) => (
          <g key={id}>
            {id === 'indore' && <circle cx={at[0]} cy={at[1]} r="17" fill="none" stroke="#4f46e5" strokeOpacity="0.5" />}
            <circle cx={at[0]} cy={at[1]} r="8" strokeWidth="2.5" className="fill-white stroke-brand" />
          </g>
        ))}
        <circle
          cx={OFFICES[active].at[0]}
          cy={OFFICES[active].at[1]}
          r="42"
          fill="none"
          strokeWidth="1.5"
          className="origin-center stroke-brand [transform-box:fill-box] motion-safe:animate-ping motion-safe:[animation-duration:2s]"
        />
      </svg>

      {OFFICES.map(({ id, name, note, place, at, card }, i) => {
        const open = i === active
        const left = card[0] < at[0] // which side of its dot the city sits on
        return (
          <div key={id}>
            {/* Name beside the dot */}
            <p
              className={`absolute -translate-y-1/2 text-[11px] font-semibold tracking-wider text-[#4d4a6b] uppercase transition-opacity duration-500 sm:text-xs ${open ? 'opacity-0' : ''}`}
              style={{ top: percent(at[1], 800), ...(left ? { right: percent(720 - at[0] + 22, 720) } : { left: percent(at[0] + 22, 720) }) }}
            >
              {name}
            </p>
            {/* Photo card of the city being visited */}
            <div
              className={`absolute z-10 w-[29%] min-w-28 sm:min-w-32 overflow-hidden rounded-[10px] border border-brand/15 bg-white shadow-[0_14px_36px_rgb(79_70_229/0.4)] transition-[opacity,scale,visibility] duration-500 ${open ? '' : 'invisible scale-75 opacity-0'}`}
              style={{ top: percent(card[1], 800), left: `min(${percent(card[0], 720)}, 100% - 7rem)` }}
            >
              <img src={`/offices/${id}.jpg`} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
              <div className="px-2.5 py-2 text-[10px] leading-snug sm:text-xs">
                <p className="font-semibold tracking-wider uppercase">{name}</p>
                <p className="text-brand">{note}</p>
                <p className="text-[#4d4a6b]">{place}</p>
              </div>
            </div>
          </div>
        )
      })}

      {/* The Bidyut mark travelling between the cities */}
      <svg viewBox="0 0 720 800" className="pointer-events-none absolute inset-0 z-20 size-full overflow-visible">
        <g data-marker transform={`translate(${OFFICES[0].at})`}>
          <circle r="29" fill="#4f46e5" fillOpacity="0.18" />
          <circle r="22" fill="#fff" stroke="#4f46e5" strokeWidth="2" />
          <image href="/brand/bidyut-logo.png" x="-14" y="-14" width="28" height="28" />
        </g>
      </svg>
    </div>
  )
}
