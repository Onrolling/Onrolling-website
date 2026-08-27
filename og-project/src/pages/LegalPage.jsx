import { Fragment, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { HOUSE } from '../data/content'
import { LEGAL_ENTITY } from '../data/legal'

const slugify = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/* "6. Data Security" -> { num: '06', label: 'Data Security' } */
function splitHeading(heading) {
  const match = heading.match(/^(\d+)\.\s*(.*)$/)
  if (!match) return { num: '', label: heading }
  return { num: match[1].padStart(2, '0'), label: match[2] }
}

function ContactBlock() {
  const website = typeof window !== 'undefined' ? window.location.origin : ''
  return (
    <div className="legal-contact">
      <strong>{LEGAL_ENTITY}</strong>
      <span>Email: <a href={`mailto:${HOUSE.email}`}>{HOUSE.email}</a></span>
      <span>
        Phone:{' '}
        {HOUSE.phones.map(({ display, href }, i) => (
          <Fragment key={href}>
            {i > 0 && ' · '}
            <a href={`tel:${href}`}>{display}</a>
          </Fragment>
        ))}
      </span>
      {website && <span>Website: <a href={website}>{website}</a></span>}
    </div>
  )
}

/* A paragraph may name another document; that phrase becomes a route link. */
function Paragraph({ block }) {
  if (!block.link) return <p>{block.text}</p>

  const { label, to } = block.link
  const at = block.text.indexOf(label)
  if (at === -1) return <p>{block.text}</p>

  return (
    <p>
      {block.text.slice(0, at)}
      <Link to={to}>{label}</Link>
      {block.text.slice(at + label.length)}
    </p>
  )
}

export default function LegalPage({ doc }) {
  const sections = useMemo(
    () => doc.sections.map((s) => ({ ...s, id: slugify(s.heading), ...splitHeading(s.heading) })),
    [doc],
  )
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '')

  useEffect(() => {
    const previous = document.title
    document.title = `${doc.title} — ONROLLING`
    return () => {
      document.title = previous
    }
  }, [doc.title])

  /* Highlight whichever section is crossing the reading line near the top. */
  useEffect(() => {
    const nodes = sections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)
    if (!nodes.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-130px 0px -68% 0px', threshold: 0 },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [sections])

  return (
    <main id="main-content">
      <section className="legal">
        <div className="section-inner">
          <header className="legal-head">
            <div className="eyebrow">LEGAL</div>
            <h1 className="legal-title">{doc.title}</h1>

            <dl className="legal-slate">
              <div>
                <dt>Document</dt>
                <dd>{doc.title.toUpperCase()}</dd>
              </div>
              <div>
                <dt>Last Updated</dt>
                <dd>{doc.updated.toUpperCase()}</dd>
              </div>
              <div>
                <dt>Sections</dt>
                <dd>{String(sections.length).padStart(2, '0')}</dd>
              </div>
            </dl>
          </header>

          <div className="legal-shell">
            <aside className="legal-index">
              <nav aria-label={`${doc.title} contents`}>
                <div className="legal-index-label">Contents</div>
                <ol>
                  {sections.map(({ id, num, label }) => (
                    <li key={id}>
                      <a href={`#${id}`} className={activeId === id ? 'active' : ''}>
                        <i>{num}</i>
                        <span>{label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="legal-doc">
              <div className="legal-intro">
                {doc.intro.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>

              {sections.map(({ id, num, label, blocks }) => (
                <section className="legal-section" key={id} id={id} aria-labelledby={`${id}-h`}>
                  <div className="legal-section-head">
                    <span className="legal-num" aria-hidden="true">{num}</span>
                    <h2 id={`${id}-h`}>{label}</h2>
                  </div>
                  {blocks.map((block, i) => {
                    if (block.type === 'contact') return <ContactBlock key={i} />
                    if (block.type === 'ul') {
                      return (
                        <ul key={i}>
                          {block.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )
                    }
                    return <Paragraph key={i} block={block} />
                  })}
                </section>
              ))}

              <div className="legal-end">End of document</div>
              <div className="legal-back">
                <Link to="/" className="btn-ghost">← Back to site</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
