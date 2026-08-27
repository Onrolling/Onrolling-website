import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

/**
 * Boot sequence. Unlike the original this does NOT wait on window 'load' —
 * that made a single stalled video (or a slow CDN) hang the whole page behind
 * a 0% progress bar with no way out. The timeline is self-contained.
 */
export default function Loader({ onReveal, onComplete }) {
  const rootRef = useRef(null)
  const fillRef = useRef(null)
  const pctRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) {
      onReveal()
      onComplete()
      return
    }

    const ctx = gsap.context(() => {
      const counter = { v: 0 }

      gsap
        .timeline({ onComplete })
        .to(counter, {
          v: 100,
          duration: 2.1,
          ease: 'power1.inOut',
          onUpdate: () => {
            const val = Math.floor(counter.v)
            if (fillRef.current) fillRef.current.style.width = `${val}%`
            if (pctRef.current) pctRef.current.textContent = `${val}%`
          },
        })
        .to('#loader-rec', { opacity: 1, duration: 0.2 })
        .to({}, { duration: 0.35 })
        .to('#loader', { opacity: 0, duration: 0.35, ease: 'power1.in' })
        .set('#loader', { display: 'none' })
        .to('#shutter-top', { yPercent: -100, duration: 0.7, ease: 'power4.inOut' }, '-=0.1')
        .to('#shutter-bottom', { yPercent: 100, duration: 0.7, ease: 'power4.inOut' }, '<')
        .call(onReveal, [], '-=0.4')
    }, rootRef)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  return (
    <div ref={rootRef}>
      <div id="loader" role="status" aria-live="polite">
        <div className="loader-cam-frame">
          <div className="loader-corner tl" />
          <div className="loader-corner tr" />
          <div className="loader-corner bl" />
          <div className="loader-corner br" />
        </div>
        <div id="loader-text">INITIALIZING CAMERA...</div>
        <div id="loader-bar-track">
          <div id="loader-bar-fill" ref={fillRef} />
        </div>
        <div id="loader-pct" ref={pctRef}>0%</div>
        <div id="loader-rec">
          <span className="dot" /> REC ● STANDBY
        </div>
      </div>
      <div className="shutter-half" id="shutter-top" />
      <div className="shutter-half" id="shutter-bottom" />
    </div>
  )
}
