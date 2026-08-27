import { useEffect, useRef } from 'react'

const FORMAT_LABEL = { wide: '16:9', vertical: '9:16' }

/**
 * One portrait frame punched into the film stock. Every frame is identical —
 * a real strip has a fixed gate. The <video> only mounts while the frame is
 * inside that gate.
 */
export default function Clip({ reel, number, isLive, duplicate, onOpen, frameRef, frameKey }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (isLive) video.play().catch(() => {})
    else video.pause()
  }, [isLive])

  return (
    <button
      ref={frameRef}
      data-key={frameKey}
      className="film-frame"
      onClick={() => onOpen(reel)}
      tabIndex={duplicate ? -1 : 0}
      aria-hidden={duplicate || undefined}
      aria-label={`Play ${reel.kind} ${reel.title} fullscreen`}
    >
      <span className="film-window">
        {isLive ? (
          <video ref={videoRef} src={reel.src} muted loop playsInline preload="metadata" />
        ) : (
          <span className="film-standby" aria-hidden="true">● STANDBY</span>
        )}
        <span className="film-badge" aria-hidden="true">{FORMAT_LABEL[reel.format]}</span>
        <span className="film-rec" aria-hidden="true"><span />REC</span>
        <span className="film-play" aria-hidden="true">▶</span>
      </span>

      <span className="film-slug" aria-hidden="true">
        <b>{number}</b>
        <span className="film-slug-name">{reel.kind} — {reel.title}</span>
        <span className="film-slug-dur">{reel.duration}</span>
      </span>
    </button>
  )
}
