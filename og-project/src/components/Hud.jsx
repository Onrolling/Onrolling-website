import { CAM_READOUT } from '../data/content'

export default function Hud({ visible, timecode, sectionLabel }) {
  return (
    <div id="hud" className={visible ? 'visible' : ''} aria-hidden="true">
      <div className="hud-corner tl" />
      <div className="hud-corner tr" />
      <div className="hud-corner bl" />
      <div className="hud-corner br" />
      <div className="hud-row hud-top-right">
        <span>{timecode}</span>
      </div>
      <div className="hud-row hud-bottom-left">
        <span id="hud-section-label">{sectionLabel}</span>
      </div>
      <div className="hud-row hud-bottom-right">
        {CAM_READOUT.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  )
}
