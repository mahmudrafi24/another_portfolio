import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'

type Slide = { image: string; title: string; category: string }

export function ProjectReel({ items }: { items: Slide[] }) {
  const frame = useRef<HTMLDivElement>(null)
  const start = useRef(0)
  const visible = useInView(frame, { amount: 0.1 })
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [index, setIndex] = useState(0)
  const current = items[index]
  const count = items.length

  useEffect(() => {
    if (!visible || paused || reduced || count < 2) return
    const timer = window.setInterval(() => setIndex(i => (i + 1) % count), 5500)
    return () => window.clearInterval(timer)
  }, [visible, paused, reduced, count])

  function select(next: number) {
    setPaused(true)
    setIndex((next + count) % count)
  }

  return <div className="reel" ref={frame} role="region" aria-label="Project slideshow"
    onTouchStart={e => { start.current = e.touches[0].clientX }}
    onTouchEnd={e => {
      const delta = e.changedTouches[0].clientX - start.current
      if (Math.abs(delta) > 48) select(index + (delta < 0 ? 1 : -1))
    }}>
    {items.map((item, i) => <div key={item.image} aria-hidden="true"
      className={'shot' + (i === index && (visible || reduced) ? ' showing' : '')}>
      <img src={item.image} alt="" loading="lazy" />
    </div>)}
    <div className="caption">
      <small>{current.category}</small>
      <h3>{current.title}</h3>
      <a href={'#' + current.image.split('/').pop()?.split('.')[0]} onFocus={() => setPaused(true)}>View details ↓</a>
    </div>
    {count > 1 && <>
      <div className="transport">
        <button aria-label="Previous project" onClick={() => select(index - 1)}><ArrowLeft/></button>
        {!reduced && <button aria-label={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setPaused(!paused)}>
          {paused ? <Play/> : <Pause/>}
        </button>}
        <button aria-label="Next project" onClick={() => select(index + 1)}><ArrowRight/></button>
      </div>
      <div className="markers">{items.map((item, i) =>
        <button key={item.image} aria-label={'Show ' + item.title} aria-pressed={i === index} onClick={() => select(i)}/>)}</div>
    </>}
  </div>
}
