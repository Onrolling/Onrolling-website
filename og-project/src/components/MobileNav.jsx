import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../data/content'

export default function MobileNav({ open, onClose }) {
  const closeRef = useRef(null)
  const restoreFocusTo = useRef(null)
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  useEffect(() => {
    if (!open) return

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
      if (restoreFocusTo.current instanceof HTMLElement) restoreFocusTo.current.focus()
    }
  }, [open, onClose])

  return (
    <div id="mobile-nav" className={open ? 'open' : ''} aria-hidden={!open}>
      <button className="close-mobile" ref={closeRef} onClick={onClose}>
        CLOSE ✕
      </button>
      {NAV_LINKS.map(({ href, label }) =>
        onHome ? (
          <a key={href} href={href} onClick={onClose} tabIndex={open ? 0 : -1}>
            {label}
          </a>
        ) : (
          <Link key={href} to={`/${href}`} onClick={onClose} tabIndex={open ? 0 : -1}>
            {label}
          </Link>
        ),
      )}
    </div>
  )
}
