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
    <span className="term-clock">
      <span className="live-dot" aria-hidden="true" />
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
    <div className="shell">
      <header className="term-header">
        <TickerTape />
        <div className="wrap term-bar">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">SP</span>
            <span className="brand-name">STAVYA PALASSERY</span>
            <span className="brand-sym" aria-hidden="true">$STAV</span>
          </div>
          <nav className="top-links" aria-label="Quick links">
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">Résumé ↗</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </nav>
          <Clock />
        </div>
      </header>

      <main className="wrap sheet">
        {/* Top Tear-Sheet Split: Profile Intro + Key Specs Table */}
        <section className="sheet-top" aria-label="Overview">
          <div className="sheet-intro">
            <p className="eyebrow">EQUITY PROFILE · $STAV</p>
            <div className="intro-head">
              <img
                src="/avatar.jpg"
                alt="Photo of Stavya Palassery"
                width="72"
                height="72"
                decoding="async"
                fetchPriority="high"
                className="intro-avatar"
              />
              <div>
                <h1>Stavya Palassery</h1>
                <p className="intro-sub">USC CS &apos;30 · Business Finance minor</p>
              </div>
            </div>
            <p className="intro-copy">
              Systems, quant, and full-stack builder from Houston, Texas. I build trading engines,
              local AI tools, compilers, and robot controllers.
            </p>
            <div className="actions">
              <a href={RESUME_URL} className="btn primary" target="_blank" rel="noopener noreferrer">
                Résumé (PDF) ↗
              </a>
              <a href={LINKEDIN_URL} className="btn" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href={GITHUB_URL} className="btn" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            </div>
            <div className="email-row">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button type="button" className="copy-link" onClick={copyEmail}>
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
          </div>

          <aside className="term-panel" aria-labelledby="specs-head">
            <div className="panel-head">
              <span id="specs-head"><b>$STAV</b> · KEY SPECS</span>
              <span className="status-ok">● SWE · QUANT</span>
            </div>
            <dl className="kv-panel">
              <div><dt>School</dt><dd>University of Southern California</dd></div>
              <div><dt>Major</dt><dd>BS Computer Science, minoring in Business Finance</dd></div>
              <div><dt>Class</dt><dd>Expected May 2030</dd></div>
              <div><dt>Certs</dt><dd>AWS, Microsoft Azure, CompTIA Network+</dd></div>
              <div><dt>Based</dt><dd>Los Angeles / Houston</dd></div>
            </dl>
          </aside>
        </section>

        {/* Full-Width GitHub Projects Quote Table */}
        <section className="term-panel" aria-labelledby="proj-head">
          <div className="panel-head">
            <span id="proj-head"><b>■</b> GITHUB PROJECTS</span>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">All repos ↗</a>
          </div>
          <ul className="quote-rows">
            {codeProjects.map((p) => (
              <li key={p.name} className="quote-row">
                <span className="sym">{p.ticker}</span>
                <div className="quote-body">
                  <strong>{p.name}</strong>
                  <p>{p.tagline}</p>
                </div>
                <a href={p.repo} className="quote-link" target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Bottom 2-Column Institutional Ledger: Experience + Stack & Awards */}
        <section className="sheet-bottom" aria-label="Experience, stack, and awards">
          <div className="term-panel">
            <div className="panel-head">
              <span><b>■</b> EXPERIENCE &amp; LEADERSHIP</span>
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">Full résumé ↗</a>
            </div>
            <ol className="exp-rows">
              {EXPERIENCE.map((item) => (
                <li key={`${item.role}-${item.org}`}>
                  <div className="exp-top">
                    <div className="exp-title">
                      <strong>{item.role}</strong>
                      <span className="exp-org">· {item.org}</span>
                    </div>
                    <span className="exp-period">{item.period}</span>
                  </div>
                  <p>{item.summary}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="term-panel">
            <div className="panel-head">
              <span><b>■</b> STACK &amp; AWARDS</span>
              <span>CORE</span>
            </div>
            <dl className="stack-rows">
              {SKILL_GROUPS.map((g) => (
                <div key={g.label}>
                  <dt>{g.label}</dt>
                  <dd>{g.items.join(', ')}</dd>
                </div>
              ))}
              <div>
                <dt>Awards</dt>
                <dd className="awards-list">
                  {RECOGNITION.map((r) => (
                    <span key={r.label} className="award-line">
                      <strong className="gold">{r.value}</strong> {r.label}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Outside</dt>
                <dd>Violin · Laufey</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Reach Out */}
        <section className="term-panel reach-panel" aria-labelledby="reach-head">
          <div className="panel-head">
            <span id="reach-head"><b>■</b> REACH OUT</span>
            <span className="status-ok">● DIRECT</span>
          </div>
          <div className="reach-body">
            <div className="reach-copy">
              <h2>Let&apos;s Talk</h2>
              <p>
                Always happy to connect on internships, systems/quant builds, or anything interesting — email is fastest.
              </p>
              <div className="email-row">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <button type="button" className="copy-link" onClick={copyEmail}>
                  {copied ? 'Copied ✓' : 'Copy'}
                </button>
              </div>
            </div>
            <div className="reach-actions">
              <a href={`mailto:${EMAIL}`} className="btn primary">Email me</a>
              <a href={RESUME_URL} className="btn" target="_blank" rel="noopener noreferrer">Résumé (PDF) ↗</a>
              <a href={LINKEDIN_URL} className="btn" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href={GITHUB_URL} className="btn" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="status-bar">
        <div className="wrap">
          <span><span className="status-ok">●</span> SYS OK</span>
          <span>$STAV · EQUITY TEAR SHEET</span>
          <span className="push">© {new Date().getFullYear()} Stavya Palassery</span>
        </div>
      </footer>
    </div>
  )
}
