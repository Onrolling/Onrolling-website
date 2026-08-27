import { useEffect, useRef, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')

/**
 * Single running timecode shared by the HUD and the hero cam strip, so the
 * two can no longer disagree the way they did in the original.
 */
export default function useTimecode(active = true) {
  const [timecode, setTimecode] = useState('00:00:00')
  const startedAt = useRef(null)

  useEffect(() => {
    if (!active) return
    if (startedAt.current === null) startedAt.current = Date.now()

    const tick = () => {
      const elapsed = Math.floor((Date.now() - startedAt.current) / 1000)
      setTimecode(
        `${pad(Math.floor(elapsed / 3600))}:${pad(Math.floor((elapsed % 3600) / 60))}:${pad(elapsed % 60)}`,
      )
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [active])

  return timecode
}
