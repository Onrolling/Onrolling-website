import { useEffect, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Drives the HUD filename readout from whichever section is under the
 * viewport line. `sections` is [{ id, label }].
 */
export default function useSectionLabel(sections, ready) {
  const [label, setLabel] = useState(sections[0]?.label ?? '')

  useEffect(() => {
    if (!ready) return

    const ctx = gsap.context(() => {
      sections.forEach(({ id, label: value }) => {
        const el = document.getElementById(id)
        if (!el) return
        ScrollTrigger.create({
          trigger: el,
          start: 'top 60%',
          end: 'bottom 60%',
          onEnter: () => setLabel(value),
          onEnterBack: () => setLabel(value),
        })
      })
    })

    return () => ctx.revert()
  }, [sections, ready])

  return label
}
