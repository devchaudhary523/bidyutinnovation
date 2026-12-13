import { IconArrowUpRight } from '@tabler/icons-react'
import { MotionConfig, motion } from 'framer-motion'
import { useState } from 'react'
import { blurIn, blurInView } from '../../blurIn'
import Aurora from '../Aurora'
import Constellation from '../Constellation'
import { POSTS } from './posts'

const TABS = ['All content', 'Robotics', 'Education']

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

export default function BlogPage() {
  // /blog#education (the Education menu's Blog link) opens on that tab.
  const [tab, setTab] = useState(() => TABS.find((name) => name.toLowerCase() === window.location.hash.slice(1).toLowerCase()) ?? TABS[0])
  const posts = tab === TABS[0] ? POSTS : POSTS.filter((post) => post.area === tab)

  return (
    <MotionConfig reducedMotion="user">
      {/* Same background as the home hero */}
      <section className="relative flex items-center justify-center overflow-hidden bg-night px-6 pt-32 pb-14 text-center text-white lg:pt-36 lg:pb-16">
        <Aurora />
        <Constellation />
        <div className="relative max-w-3xl">
          <motion.h1 {...blurIn} className="text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.08] font-medium tracking-tight text-balance">
            Robotics &amp; education insights.
          </motion.h1>
          <motion.p {...blurIn} custom={0.2} className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-balance text-white/80 sm:text-lg">
            News, research notes and classroom stories from the Bidyut robotics and education team.
          </motion.p>
        </div>
      </section>

      {/* Listing */}
      <section id="articles" className="bg-white px-5 py-14 text-[#17133a] sm:px-10 lg:px-20 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-2xl font-medium tracking-tight">Type of content</h2>
            <ul className="mt-4 flex gap-2 overflow-x-auto lg:block">
              {TABS.map((name) => (
                <li key={name} className="shrink-0 lg:border-b lg:border-brand/15">
                  <button
                    type="button"
                    aria-pressed={name === tab}
                    onClick={() => setTab(name)}
                    className={`group flex w-full cursor-pointer items-center gap-3 rounded-[4px] border px-4 py-2.5 text-left text-base transition-colors lg:rounded-none lg:border-0 lg:px-0 lg:py-4 ${
                      name === tab ? 'border-brand text-brand' : 'border-brand/15 text-[#6b6b6b] hover:text-brand'
                    }`}
                  >
                    {name === tab && <span aria-hidden="true" className="hidden size-2.5 bg-brand lg:block" />}
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <ul className="grid content-start gap-x-6 gap-y-12 sm:grid-cols-2">
            {posts.map((post, i) => (
              <motion.li key={post.href} {...blurInView} custom={i * 0.12}>
                <a href={post.href} className="group block">
                  {/* Every article shares one cover; its short headline sits in the empty middle. */}
                  <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-[20px] border border-brand/15 bg-white">
                    <img
                      src="/blog/cover-white.jpg"
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <p aria-hidden="true" className="relative max-w-[75%] text-center text-2xl leading-tight font-medium tracking-tight text-balance text-[#17133a] sm:text-3xl lg:text-2xl xl:text-3xl">
                      {post.cover}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="rounded-[4px] bg-brand/10 px-2.5 py-1.5 text-xs font-medium text-brand">{post.topic}</span>
                    <time dateTime={post.date} className="text-sm text-[#6b6b6b]">
                      {formatDate(post.date)}
                    </time>
                    <span className="ml-auto flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <IconArrowUpRight size={18} stroke={1.8} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl leading-snug font-medium text-balance group-hover:text-brand sm:text-2xl">{post.title}</h3>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  )
}
