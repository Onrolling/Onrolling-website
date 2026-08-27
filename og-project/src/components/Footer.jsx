import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { BRAND, NAV_LINKS, SIGN_OFF, HOUSE } from '../data/content'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const FOOTER_NAV = NAV_LINKS.filter((l) => l.href !== '#stories' && l.href !== '#contact')

export default function Footer() {
  const rootRef = useRef(null)
  const reduced = usePrefersReducedMotion()
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from('.footer-col, .footer-logo', {
        opacity: 0,
        y: 24,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 90%' },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [reduced])

  return (
    <footer ref={rootRef}>
      <div className="footer-top">
        <div>
          <div className="footer-logo">{BRAND.name}</div>
          <p className="footer-blurb">{SIGN_OFF}</p>
        </div>
        <div className="footer-col">
          <h4>Navigate</h4>
          {FOOTER_NAV.map(({ href, label }) =>
            onHome ? (
              <a key={href} href={href}>{label}</a>
            ) : (
              <Link key={href} to={`/${href}`}>{label}</Link>
            ),
          )}
        </div>
        <div className="footer-col">
          <h4>House</h4>
          <p>{HOUSE.location}</p>
          <a href={`mailto:${HOUSE.email}`}>{HOUSE.email}</a>
          {HOUSE.phones.map(({ display, href }) => (
            <a key={href} href={`tel:${href}`}>{display}</a>
          ))}
        </div>
        <div className="footer-col">
          <h4>Follow</h4>
          {HOUSE.socials.map(({ label, href }) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 ONROLLING. ALL RIGHTS RESERVED.</span>
        <span className="footer-legal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </span>
        <span>DIRECTED BY ONROLLING · SHOT WITH INTENT · CUT TO BE REMEMBERED</span>
      </div>
    </footer>
  )
}
