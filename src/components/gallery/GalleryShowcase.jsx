import { useCallback, useMemo, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'
import { CATEGORIES, GALLERY } from './galleryData'
import Coverflow from './Coverflow'
import Viewer from './Viewer'

const COUNT = (key) => (key === 'all' ? GALLERY.length : GALLERY.filter((g) => g.cat === key).length)
const label = (key) => CATEGORIES.find((c) => c.key === key)?.label

// The two tracks of the old page: platforms and labs first, then people and projects.
const TRACKS = [
  { num: '01', title: 'Robotics platforms & lab facilities', cats: ['events', 'robots', 'labs'] },
  { num: '02', title: 'Student projects & engineering exhibitions', cats: ['projects', 'training', 'students'] },
]

export default function GalleryShowcase() {
  const [filter, setFilter] = useState('all')
  const [view, setView] = useState(null) // { track, index }

  const tracks = useMemo(
    () =>
      TRACKS.map((t) => ({ ...t, items: GALLERY.filter((g) => t.cats.includes(g.cat) && (filter === 'all' || g.cat === filter)) })).filter((t) => t.items.length > 0),
    [filter],
  )

  const close = useCallback(() => setView(null), [])
  const viewItems = view ? tracks[view.track]?.items ?? [] : []
  const step = useCallback((d) => setView((v) => (v ? { ...v, index: (v.index + d + viewItems.length) % viewItems.length } : v)), [viewItems.length])

  return (
    <MotionConfig reducedMotion="user">
      <section id="archive" className="bg-[#f7f7f7] px-5 pt-14 pb-20 text-[#111] sm:px-10 lg:px-16 lg:pb-28">
        <div className="mx-auto max-w-[80rem]">
          <motion.div {...blurInView} className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e1e1ea] pb-6">
            <div role="tablist" aria-label="Filter the gallery" className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => {
                const on = filter === c.key
                return (
                  <button
                    key={c.key}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setFilter(c.key)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-[10.5px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                      on ? 'border-[#4f46e5] bg-[#4f46e5] text-white' : 'border-[#e1e1ea] bg-white text-[#3a3b4a] hover:border-[#c7c3ff]'
                    }`}
                  >
                    {c.label}
                    <span className={`grid min-w-6 place-items-center rounded-full px-1.5 py-0.5 text-[10px] ${on ? 'bg-white/20 text-white' : 'bg-[#f1f1f4] text-[#6b6b7b]'}`}>{COUNT(c.key)}</span>
                  </button>
                )
              })}
            </div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#e1e1ea] bg-white px-3.5 py-2 text-[10.5px] font-semibold tracking-[0.12em] text-[#3a3b4a] uppercase">
              <span aria-hidden="true" className="size-2 rounded-full bg-[#4f46e5]" />
              3D layered showcase <span className="text-[#9a9aa8]">·</span> <span className="font-normal">{tracks.reduce((a, t) => a + t.items.length, 0)} archives</span>
            </p>
          </motion.div>

          <div className="mt-12 space-y-20">
            {tracks.map((t, ti) => (
              <motion.div key={`${filter}-${t.num}`} {...blurInView}>
                <Coverflow items={t.items} num={t.num} title={t.title} labelOf={label} onOpen={(index) => setView({ track: ti, index })} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Viewer items={viewItems} index={view ? view.index : null} onClose={close} onStep={step} labelOf={label} />
    </MotionConfig>
  )
}
