/** Film grain, scanlines, and vignette. Purely decorative. */
export default function GlobalFX() {
  return (
    <div aria-hidden="true">
      <div className="grain-overlay" />
      <div className="scanlines" />
      <div className="vignette" />
    </div>
  )
}
