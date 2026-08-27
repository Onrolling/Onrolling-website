import { Fragment } from 'react'
import { MARQUEE_ITEMS } from '../data/content'

/* Fragments keep the flat <i>●</i>TEXT structure the flex row expects. */
const Row = () => (
  <span>
    {MARQUEE_ITEMS.map((item) => (
      <Fragment key={item}>
        <i>●</i>
        {item}
      </Fragment>
    ))}
  </span>
)

export default function Marquee() {
  return (
    <div className="marquee-wrap" id="stories" aria-hidden="true">
      {/* duplicated once so the -50% keyframe loops seamlessly */}
      <div className="marquee-track">
        <Row />
        <Row />
      </div>
    </div>
  )
}
