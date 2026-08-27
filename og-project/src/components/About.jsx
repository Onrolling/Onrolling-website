import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { TERMINAL_LINES } from '../data/content'
import useReveal from '../hooks/useReveal'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const CHAR_MS = 16
const LINE_PAUSE_MS = 350
const EMPTY = TERMINAL_LINES.map(() => '')
const FULL = TERMINAL_LINES.map((l) => l.out)

export default function About() {
  const sectionRef = useRef(null)
  const timers = useRef([])
  const titleRef = useReveal()
  const reduced = usePrefersReducedMotion()

  const [typed, setTyped] = useState(EMPTY)
  const [cursorLine, setCursorLine] = useState(-1)

  // reduced motion just shows the finished log, no per-character state
  const lines = reduced ? FULL : typed
  const cursor = reduced ? -1 : cursorLine

  useEffect(() => {
    if (reduced) return

    const clearAll = () => {
      timers.current.forEach((id) => {
        clearInterval(id)
        clearTimeout(id)
      })
      timers.current = []
    }

    const typeLine = (li) => {
      const line = TERMINAL_LINES[li]
      if (!line) {
        setCursorLine(-1)
        return
      }
      setCursorLine(li)

      let ci = 0
      const id = setInterval(() => {
        ci += 1
        setTyped((prev) => {
          const next = [...prev]
          next[li] = line.out.slice(0, ci)
          return next
        })
        if (ci >= line.out.length) {
          clearInterval(id)
          timers.current.push(setTimeout(() => typeLine(li + 1), LINE_PAUSE_MS))
        }
      }, CHAR_MS)
      timers.current.push(id)
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        once: true,
        onEnter: () => typeLine(0),
      })
    }, sectionRef)

    return () => {
      clearAll()
      ctx.revert()
    }
  }, [reduced])

  return (
    <section id="about" ref={sectionRef}>
      <div className="section-inner">
        <div className="section-tag eyebrow">SYSTEM LOG</div>
        <h2 className="section-title reveal" ref={titleRef}>About</h2>
        <div className="terminal">
          <div className="terminal-bar">
            <div className="dot red" />
            <div className="dot" />
            <div className="dot" />
            <div className="terminal-title">onrolling@house: ~/about-us</div>
          </div>
          <div className="terminal-body">
            {TERMINAL_LINES.map((line, i) =>
              lines[i] === '' && cursor < i ? null : (
                <div key={line.prompt}>
                  <div><span className="prompt">{line.prompt}</span></div>
                  <div className="out">
                    {lines[i]}
                    {cursor === i && <span className="terminal-cursor" />}
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
