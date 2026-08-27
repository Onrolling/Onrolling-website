import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { SERVICES } from '../data/content'
import useReveal from '../hooks/useReveal'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export default function Services() {
  const [openIndex, setOpenIndex] = useState(null)
  const listRef = useRef(null)
  const titleRef = useReveal()
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.svc-item').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          x: -30,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%' },
        })
      })
    }, listRef)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="services">
      <div className="section-inner">
        <div className="section-tag eyebrow">WHAT WE DO</div>
        <h2 className="section-title reveal" ref={titleRef}>From Idea to Final Cut</h2>
        <div className="svc-list" ref={listRef}>
          {SERVICES.map((service, i) => {
            const isOpen = openIndex === i
            const panelId = `svc-panel-${i}`
            return (
              <div className={`svc-item${isOpen ? ' open' : ''}`} key={service.name}>
                <button
                  className="svc-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                >
                  <span className="svc-index">{String(i + 1).padStart(2, '0')}</span>
                  <span className="svc-name">{service.name}</span>
                  <span className="svc-desc">{service.desc}</span>
                  <span className="svc-arrow" aria-hidden="true">+</span>
                </button>
                <div className="svc-panel" id={panelId} role="region" aria-label={service.name}>
                  <div>
                    <p className="svc-panel-text">{service.detail}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
