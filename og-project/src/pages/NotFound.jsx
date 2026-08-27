import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main id="main-content">
      <section className="legal">
        <div className="section-inner">
          <div className="eyebrow">404</div>
          <h1 className="legal-title">Cut. That page is not in the edit.</h1>
          <div className="legal-back">
            <Link to="/" className="btn-ghost">← Back to site</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
