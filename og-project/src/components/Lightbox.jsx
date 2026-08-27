import { useEffect, useRef } from 'react'

export default function Lightbox({ reel, onClose }) {
  const closeRef = useRef(null)
  const videoRef = useRef(null)
  const restoreFocusTo = useRef(null)

  const isOpen = Boolean(reel)

  useEffect(() => {
    if (!isOpen) return

    restoreFocusTo.current = document.activeElement
    document.body.classList.add('no-scroll')
    closeRef.current?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('no-scroll')
      // hand focus back to whatever opened the player
      if (restoreFocusTo.current instanceof HTMLElement) restoreFocusTo.current.focus()
    }
  }, [isOpen, onClose])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !reel) return
    video.play().catch(() => {})
    // stop the download when the player closes rather than leaving it buffering
    return () => {
      video.pause()
      video.removeAttribute('src')
      video.load()
    }
  }, [reel])

  if (!reel) return null

  return (
    <div
      id="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={reel.kind ? `${reel.kind} — ${reel.title}` : reel.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <button id="lightbox-close" ref={closeRef} onClick={onClose}>
        CLOSE ✕
      </button>
      <video ref={videoRef} src={reel.src} muted loop playsInline controls />
    </div>
  )
}
