import { useEffect, useState } from 'react'
import { codeProjects } from './features/codeProjects.js'
import {
  EMAIL,
  EXPERIENCE,
  GITHUB_URL,
  LINKEDIN_URL,
  RECOGNITION,
  RESUME_URL,
  SKILL_GROUPS,
  TICKER_ITEMS,
} from './links.js'
import './App.css'

const CLOCKS = [
  { label: 'LA', city: 'Los Angeles', timeZone: 'America/Los_Angeles' },
  { label: 'HTX', city: 'Houston', timeZone: 'America/Chicago' },
]

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="ledger-clock">
      {CLOCKS.map((c) => {
        const time = now.toLocaleTimeString('en-US', { timeZone: c.timeZone, hourCycle: 'h23' })
        return (
          <span key={c.label} className="clock-zone" aria-label={`${c.city} time ${time}`}>
            {c.label} <strong>{time}</strong>
          </span>
        )
      })}
    </span>
  )
}

function TickerTape() {
  const track = (hidden) => (
    <div className="tape-group" aria-hidden={hidden || undefined}>
      {TICKER_ITEMS.map((item) => (
        <span key={item.sym} className="tape-item">
          <strong className="tape-sym">{item.sym}</strong>
          <span className="tape-detail">{item.detail}</span>
          <span className={`tape-badge ${item.tone}`}>{item.badge}</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className="ticker-tape" role="region" aria-label="Profile ticker">
      <div className="tape-track">
        {track(false)}
        {track(true)}
      </div>
    </div>
  )
}

export default function App() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="page">
      <header className="top-chrome">
        <TickerTape />
      </header>

      <main className="ledger">
        {/* Identity Header */}
        <section className="identity" aria-label="Introduction">
          <div className="identity-meta">
            <span className="identity-sym">$STAV · STAVYA PALASSERY</span>
            <span className="identity-status">
              <span className="live-dot" aria-hidden="true" />
              SWE · QUANT
            </span>
          </div>

          <div className="identity-main">
            <img
              src="/avatar.jpg"
              alt="Photo of Stavya Palassery"
              width="68"
              height="68"
              decoding="async"
              fetchPriority="high"
              className="identity-avatar"
            />
            <div className="identity-copy">
              <h1>Stavya Palassery</h1>
              <p>
                BS Computer Science &amp; Business Finance minor at the{' '}
                <span className="hl">University of Southern California</span> (Class of 2030).
                From Houston, Texas — building trading engines, local AI tools, compilers, and robot controllers.
              </p>
            </div>
          </div>

          <nav className="action-bar" aria-label="Primary links">
            <a href={RESUME_URL} className="action-primary" target="_blank" rel="noopener noreferrer">
              Résumé (PDF) ↗
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button type="button" className="copy-link" onClick={copyEmail}>
              {copied ? 'Copied ✓' : 'Copy email'}
            </button>
          </nav>
        </section>

        {/* 01 / GitHub Projects */}
        <section className="block" aria-labelledby="sec-projects">
          <div className="block-head">
            <h2 id="sec-projects">01 / GitHub Projects</h2>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">All repos ↗</a>
          </div>
          <ul className="rows">
            {codeProjects.map((p) => (
              <li key={p.name} className="row-project">
                <span className="sym">{p.ticker}</span>
                <div className="row-body">
                  <strong>{p.name}</strong>
                  <p>{p.tagline}</p>
                </div>
                <div className="row-links">
                  <a href={p.repo} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 02 / Experience & Leadership */}
        <section className="block" aria-labelledby="sec-exp">
          <div className="block-head">
            <h2 id="sec-exp">02 / Experience &amp; Leadership</h2>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">Full résumé ↗</a>
          </div>
          <ol className="rows">
            {EXPERIENCE.map((item) => (
              <li key={`${item.role}-${item.org}`} className="row-exp">
                <span className="row-period">{item.period}</span>
                <div className="row-body">
                  <div className="exp-heading">
                    <strong>{item.role}</strong>
                    <span className="exp-org">— {item.org}</span>
                  </div>
                  <p>{item.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 03 / Credentials, Stack & Awards */}
        <section className="block" aria-labelledby="sec-specs">
          <div className="block-head">
            <h2 id="sec-specs">03 / Credentials, Stack &amp; Awards</h2>
          </div>
          <dl className="specs-ledger">
            <div>
              <dt>School</dt>
              <dd>University of Southern California · BS Computer Science, minoring in Business Finance (Expected May 2030)</dd>
            </div>
            <div>
              <dt>Certs</dt>
              <dd>AWS, Microsoft Azure, CompTIA Network+</dd>
            </div>
            {SKILL_GROUPS.map((g) => (
              <div key={g.label}>
                <dt>{g.label}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
            <div>
              <dt>Awards</dt>
              <dd className="awards-inline">
                {RECOGNITION.map((r, i) => (
                  <span key={r.label}>
                    {i > 0 && <span className="sep" aria-hidden="true"> · </span>}
                    <strong className="gold">{r.value}</strong> {r.label}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Outside</dt>
              <dd>Los Angeles / Houston · Violin · Laufey</dd>
            </div>
          </dl>
        </section>

        <footer className="ledger-footer">
          <span><span className="ok">●</span> SYS OK</span>
          <Clock />
          <span className="push">© {new Date().getFullYear()} Stavya Palassery</span>
        </footer>
      </main>
    </div>
  )
}
