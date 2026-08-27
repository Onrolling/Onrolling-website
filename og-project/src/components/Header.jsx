import { Link, useLocation } from 'react-router-dom'
import { BRAND, NAV_LINKS } from '../data/content'
import useScrolled from '../hooks/useScrolled'

export default function Header({ onOpenMenu }) {
  const scrolled = useScrolled(40)
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  /* Section anchors only resolve on the home page; elsewhere route home first. */
  const sectionHref = (hash) => (onHome ? hash : `/${hash}`)

  return (
    <header id="site-header" className={scrolled ? 'scrolled' : ''}>
      <Link to="/" className="logo">
        <span className="rec-mini" aria-hidden="true" />
        {BRAND.name}
      </Link>
      <nav className="desktop-nav" aria-label="Primary">
        {NAV_LINKS.map(({ href, label }) =>
          onHome ? (
            <a key={href} href={href}>{label}</a>
          ) : (
            <Link key={href} to={sectionHref(href)}>{label}</Link>
          ),
        )}
      </nav>
      {onHome ? (
        <a href="#contact" className="btn-rec">Start Recording</a>
      ) : (
        <Link to="/#contact" className="btn-rec">Start Recording</Link>
      )}
      <button className="menu-toggle" onClick={onOpenMenu} aria-expanded={false} aria-controls="mobile-nav">
        MENU
      </button>
    </header>
  )
}
