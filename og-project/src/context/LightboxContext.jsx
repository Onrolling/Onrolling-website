import { useCallback, useMemo, useState } from 'react'
import Lightbox from '../components/Lightbox'
import { LightboxContext } from './lightbox'

/**
 * Holds the single fullscreen player. Both the hero showreel button and every
 * reel card open it, so the state lives above both rather than being wired
 * through props.
 */
export function LightboxProvider({ children }) {
  const [reel, setReel] = useState(null)

  const open = useCallback((next) => setReel(next), [])
  const close = useCallback(() => setReel(null), [])

  const value = useMemo(() => ({ open, close, reel }), [open, close, reel])

  return (
    <LightboxContext.Provider value={value}>
      {children}
      <Lightbox reel={reel} onClose={close} />
    </LightboxContext.Provider>
  )
}
