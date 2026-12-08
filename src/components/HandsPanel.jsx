import Aurora from './Aurora'

// A human hand and a robot hand reaching for the Bidyut mark, placed on a 3:4
// stage that always covers the panel.
export default function HandsPanel() {
  return (
    <div
      role="img"
      aria-label="A human hand and a robot hand reaching towards the Bidyut logo"
      className="relative isolate min-h-[28rem] w-full overflow-hidden rounded-[20px] bg-black [container-type:size] sm:min-h-[36rem] lg:min-h-0"
    >
      <Aurora />
      <div className="absolute top-1/2 left-1/2 aspect-[3/4] w-[max(75cqh,60cqw)] -translate-x-1/2 -translate-y-1/2">
        <div className="hand absolute top-[24.7%] left-[41.7%] h-[28.3%] w-[94.5%] [--float:-6%]">
          <img src="/hands/human-hand.webp" alt="" loading="lazy" className="size-full -rotate-[8.8deg] object-cover" />
        </div>
        <div className="hand absolute top-[52.9%] left-[-64.5%] h-[36.2%] w-[112.9%] [--float:4.7%]">
          <img src="/hands/robot-hand.webp" alt="" loading="lazy" className="size-full -rotate-[4deg] object-cover" />
        </div>
        <span className="absolute top-[48%] left-[47.4%] h-[3.9%] w-[5.3%] bg-white [mask-image:url(/brand/bidyut-logo.png)] [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat]" />
      </div>
    </div>
  )
}
