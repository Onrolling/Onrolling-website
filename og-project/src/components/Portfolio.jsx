import { useEffect, useMemo, useRef, useState } from 'react'
import { REELS, REELS_COPY } from '../data/content'
import { useLightbox } from '../context/lightbox'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'
import useReveal from '../hooks/useReveal'
import Clip from './Clip'

const SPEED = 40       // px per second the film travels through the gate
const PERF_PITCH = 60  // px between sprocket holes; must match the CSS gradient
const DRAG_SLOP = 6    // px of travel before a drag stops counting as a click
const RESUME_MS = 1400

export default function Portfolio() {
  const { open } = useLightbox()
  const reduced = usePrefersReducedMotion()
  const titleRef = useReveal()

  const gateRef = useRef(null)
  const runRef = useRef(null)
  const perfRefs = useRef([])
  const frameRefs = useRef([])

  const hoverPaused = useRef(false)
  const dragPaused = useRef(false)
  const dragDistance = useRef(0)

  const [live, setLive] = useState(() => new Set())

  /* The reel list twice over, so wrapping by one set width is invisible. */
  const frames = useMemo(
    () => [...REELS, ...REELS].map((reel, i) => ({
      reel,
      key: i,
      number: String((i % REELS.length) + 1).padStart(2, '0'),
      duplicate: i >= REELS.length,
    })),
    [],
  )

  /**
   * One source of truth: gate.scrollLeft. The film advances by adding to it,
   * the sprocket holes translate by its remainder against the hole pitch, and
   * dragging writes the same value — so nothing can drift out of sync.
   */
  useEffect(() => {
    const gate = gateRef.current
    const run = runRef.current
    if (!gate || !run) return

    let frame = 0
    let last = 0
    let setWidth = run.scrollWidth / 2

    const measure = () => { setWidth = run.scrollWidth / 2 }

    const tick = (now) => {
      const delta = last ? Math.min(64, now - last) : 16
      last = now

      const held = hoverPaused.current || dragPaused.current
      if (!held && !reduced) gate.scrollLeft += (SPEED * delta) / 1000

      if (setWidth > 0) {
        if (gate.scrollLeft >= setWidth) gate.scrollLeft -= setWidth
        else if (gate.scrollLeft < 0) gate.scrollLeft += setWidth
      }

      const offset = -(gate.scrollLeft % PERF_PITCH)
      perfRefs.current.forEach((node) => {
        if (node) node.style.transform = `translate3d(${offset}px,0,0)`
      })

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', measure)
    }
  }, [reduced])

  /* Drag the film through the gate, either direction. */
  useEffect(() => {
    const gate = gateRef.current
    if (!gate) return

    let dragging = false
    let startX = 0
    let startScroll = 0
    let resume

    const holdBriefly = () => {
      dragPaused.current = true
      clearTimeout(resume)
      resume = setTimeout(() => { dragPaused.current = false }, RESUME_MS)
    }

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch') return // native touch scrolling is better
      dragging = true
      dragPaused.current = true
      dragDistance.current = 0
      startX = e.clientX
      startScroll = gate.scrollLeft
      gate.classList.add('dragging')
      clearTimeout(resume)
    }
    const onPointerMove = (e) => {
      if (!dragging) return
      const dx = e.clientX - startX
      dragDistance.current = Math.max(dragDistance.current, Math.abs(dx))
      gate.scrollLeft = startScroll - dx
    }
    const onPointerUp = () => {
      if (!dragging) return
      dragging = false
      gate.classList.remove('dragging')
      holdBriefly()
    }
    /* Horizontal trackpad gestures belong to the film, not to Lenis. */
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.stopPropagation()
        holdBriefly()
      }
    }

    gate.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    gate.addEventListener('wheel', onWheel, { passive: true })

    return () => {
      gate.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      gate.removeEventListener('wheel', onWheel)
      clearTimeout(resume)
    }
  }, [])

  /* Only frames inside the gate hold a decoding <video>. */
  useEffect(() => {
    const gate = gateRef.current
    const nodes = frameRefs.current.filter(Boolean)
    if (!gate || !nodes.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        setLive((prev) => {
          const next = new Set(prev)
          let changed = false
          entries.forEach((entry) => {
            const key = Number(entry.target.dataset.key)
            if (entry.isIntersecting && !next.has(key)) {
              next.add(key)
              changed = true
            } else if (!entry.isIntersecting && next.has(key)) {
              next.delete(key)
              changed = true
            }
          })
          return changed ? next : prev
        })
      },
      { root: gate, rootMargin: '0px 8% 0px 8%', threshold: 0 },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const handleOpen = (reel) => {
    if (dragDistance.current > DRAG_SLOP) return
    open(reel)
  }

  return (
    <section id="portfolio">
      <div className="section-inner">
        <div className="section-tag eyebrow">NOW PLAYING</div>
        <h2 className="section-title reveal" ref={titleRef}>Portfolio</h2>

        
        {/* spec sheet: labels are column heads, so every value shares an edge */}
       
      </div>

      {/* full-bleed: the stock runs past both edges of the viewport */}
      <div
        className="filmstrip"
        onMouseEnter={() => { hoverPaused.current = true }}
        onMouseLeave={() => { hoverPaused.current = false }}
      >
        <div className="film-perf top" aria-hidden="true">
          <div className="film-perf-run" ref={(el) => { perfRefs.current[0] = el }} />
        </div>

        <div className="film-gate" ref={gateRef} role="region" aria-label="Portfolio film strip">
          <div className="film-run" ref={runRef}>
            {frames.map(({ reel, key, number, duplicate }) => (
              <Clip
                key={key}
                frameKey={key}
                reel={reel}
                number={number}
                duplicate={duplicate}
                isLive={live.has(key)}
                onOpen={handleOpen}
                frameRef={(node) => { frameRefs.current[key] = node }}
              />
            ))}
          </div>
        </div>

        <div className="film-perf bottom" aria-hidden="true">
          <div className="film-perf-run" ref={(el) => { perfRefs.current[1] = el }} />
        </div>
      </div>

      <div className="section-inner">
        <div className="filmstrip-legend">
          <span><b>{String(REELS.length).padStart(2, '0')}</b> clips</span>
          <span>{reduced ? 'Drag the strip' : 'Continuous loop'}</span>
          <span>Hover to hold · drag either way</span>
          <span>Click to play full frame</span>
        </div>
      </div>
    </section>
  )
}
