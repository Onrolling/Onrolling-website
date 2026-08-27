import { useEffect, useState } from 'react'
import { SECTION_LABELS } from '../data/content'
import useSectionLabel from '../hooks/useSectionLabel'
import useTimecode from '../hooks/useTimecode'
import Loader from '../components/Loader'
import Hud from '../components/Hud'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Services from '../components/Services'
import Portfolio from '../components/Portfolio'
import About from '../components/About'
import Contact from '../components/Contact'

/* Longest the boot sequence may withhold the page before we reveal it anyway. */
const REVEAL_FAILSAFE_MS = 4500

/* Module scope on purpose: coming back to "/" from a legal page should not
   replay the whole camera boot sequence. A real page load resets this. */
let introPlayed = false

export default function Home() {
  const [revealed, setRevealed] = useState(introPlayed)
  const [booted, setBooted] = useState(introPlayed)

  const timecode = useTimecode(revealed)
  const sectionLabel = useSectionLabel(SECTION_LABELS, revealed)

  /* The hero intro is triggered by the loader timeline. If that ever fails to
     fire, the headline would sit hidden forever — so reveal on a timer too. */
  useEffect(() => {
    if (revealed) return
    const id = setTimeout(() => setRevealed(true), REVEAL_FAILSAFE_MS)
    return () => clearTimeout(id)
  }, [revealed])

  const finishBoot = () => {
    introPlayed = true
    setBooted(true)
  }

  return (
    <>
      {!booted && <Loader onReveal={() => setRevealed(true)} onComplete={finishBoot} />}
      <Hud visible={revealed} timecode={timecode} sectionLabel={sectionLabel} />

      <main id="main-content">
        <Hero introReady={revealed} timecode={timecode} />
        <Marquee />
        <Services />
        <Portfolio />
        <About />
        <Contact />
      </main>
    </>
  )
}
