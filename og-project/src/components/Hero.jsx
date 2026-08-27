import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { CAM_READOUT, HERO_VIDEO, REELS } from '../data/content'
import { useLightbox } from '../context/lightbox'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const TITLE_LINES = ["WE DON'T MAKE VIDEOS.", 'WE CREATE STORIES', 'PEOPLE REMEMBER.']
const LINE_SELECTOR = '.hero-title .line span'

export default function Hero({ introReady, timecode }) {
  const rootRef = useRef(null)
  const { open } = useLightbox()
  const reduced = usePrefersReducedMotion()

  /**
   * Park the lines below their mask with GSAP rather than CSS.
   *
   * The prototype hid them with `transform: translateY(110%)` in the
   * stylesheet and then tweened `yPercent: 0`. GSAP reads the *computed*
   * transform, which resolves that percentage to a pixel matrix — so it starts
   * the tween believing yPercent is already 0, animates 0 -> 0, and the
   * headline never leaves the mask. Setting it here means GSAP owns the value
   * it is about to animate. If this never runs, the text simply shows.
   */
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.set(LINE_SELECTOR, { yPercent: 110 })
    }, rootRef)
    return () => ctx.revert()
  }, [reduced])

  useEffect(() => {
    if (!introReady) return

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(LINE_SELECTOR, { yPercent: 0 })
        return
      }
      gsap.to(LINE_SELECTOR, {
        yPercent: 0,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.12,
      })
      gsap.from('.hero-sub, .hero-actions, .hero-cam-strip', {
        opacity: 0,
        y: 20,
        duration: 0.9,
        ease: 'power2.out',
        stagger: 0.1,
        delay: 0.5,
      })
    }, rootRef)

    return () => ctx.revert()
  }, [introReady, reduced])

  return (
    <section id="hero" ref={rootRef}>
      <video
        id="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>
      <div className="hero-scrim" />
      <div className="hero-content">
        <div className="hero-cam-strip">
          <span>● REC</span>
          <span>{timecode}</span>
          {CAM_READOUT.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <h1 className="hero-title">
          {TITLE_LINES.map((line) => (
            <span className="line" key={line}>
              <span>{line}</span>
            </span>
          ))}
        </h1>
        <p className="hero-sub">
          ONROLLING is a video production house for brands that would rather be felt than
          forgotten — from first idea to final frame.
        </p>
        <div className="hero-actions">
          <button className="btn-ghost" onClick={() => open(REELS[0])}>
            ▶ Watch Showreel
          </button>
          <a href="#contact" className="btn-solid">Book a Shoot</a>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">SCROLL</div>
    </section>
  )
}
