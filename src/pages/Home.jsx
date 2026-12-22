import { Link } from 'react-router-dom'
import CodeProjects from '../components/CodeProjects.jsx'
import { ContactPanel } from '../components/ContactLinks.jsx'
import ProfileHighlights from '../components/ProfileHighlights.jsx'
import Recognition from '../components/Recognition.jsx'
import { features } from '../features/index.js'
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '../links.js'

// Home flow: hero + About profile, GitHub projects, Experience & Skills,
// awards, interactive browser builds, and contact CTA.
export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">whoami</p>
          <h1>Stavya Palassery</h1>
          <p className="tagline">
            <span className="tag-accent">USC CS &apos;30</span>
            <span className="tag-sep" aria-hidden="true">·</span>
            <span>Business Finance minor</span>
            <span className="tag-sep" aria-hidden="true">·</span>
            <span className="tag-live"><span className="live-dot" aria-hidden="true" />Summer 2027 internships</span>
          </p>
          <div className="actions hero-links">
            <a href={RESUME_URL} className="btn" target="_blank" rel="noopener noreferrer">Résumé ↗</a>
            <a href={LINKEDIN_URL} className="btn" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={GITHUB_URL} className="btn" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
          <div className="actions hero-cta">
            <Link to="/features" className="btn primary">Check out my builds</Link>
          </div>
          <p className="contact-line">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>

        <aside className="term-panel hero-about" aria-labelledby="home-about">
          <div className="panel-head">
            <span id="home-about"><b>$STAV</b> · PROFILE</span>
            <Link to="/about">More about me →</Link>
          </div>
          <div className="hero-about-body">
            <div className="hero-about-intro">
              <img src="/avatar.jpg" alt="Photo of Stavya Palassery" width="92" height="92" decoding="async" fetchPriority="high" />
              <div>
                <p>
                  Grew up in Houston, Texas. I build systems you can watch work — trading engines, local AI
                  tools, compilers, and robot controllers — and outside of code I play the violin and listen
                  to Laufey.
                </p>
              </div>
            </div>
            <dl className="kv">
              <div><dt>School</dt><dd>University of Southern California</dd></div>
              <div><dt>Major</dt><dd>BS Computer Science, minoring in Business Finance</dd></div>
              <div><dt>Class</dt><dd>Expected May 2030</dd></div>
              <div><dt>Status</dt><dd className="kv-live">Open to Summer 2027 SWE / Quant internships</dd></div>
              <div><dt>Based</dt><dd>Los Angeles, from Houston</dd></div>
              <div><dt>Certs</dt><dd>AWS, Microsoft Azure, CompTIA Network+</dd></div>
            </dl>
          </div>
        </aside>
      </section>

      <section className="section" aria-labelledby="home-code">
        <div className="section-head">
          <h2 id="home-code">GitHub projects I've been working on</h2>
          <Link to="/features#full-stack">Details →</Link>
        </div>
        <CodeProjects compact />
      </section>

      <section className="section" aria-labelledby="home-experience">
        <div className="section-head">
          <h2 id="home-experience">Experience &amp; skills</h2>
          <Link to="/about">More background →</Link>
        </div>
        <ProfileHighlights />
      </section>

      <section className="section" aria-labelledby="home-awards">
        <div className="section-head">
          <h2 id="home-awards">Awards and recognition</h2>
          <Link to="/about">All background →</Link>
        </div>
        <Recognition />
      </section>

      {features.length > 0 && (
        <section className="section" aria-labelledby="home-builds">
          <div className="section-head">
            <h2 id="home-builds">Interactive browser builds</h2>
            <Link to="/features">All builds →</Link>
          </div>
          <ul className="term-panel builds-strip">
            {features.map((f) => (
              <li key={f.slug}>
                <Link to={`/features/${f.slug}`} className="build-row">
                  <span className="sym">{f.ticker}</span>
                  <span className="build-row-main">
                    <strong>{f.title}</strong>
                    <span className="build-row-summary">{f.summary}</span>
                  </span>
                  <span className="build-row-go" aria-hidden="true">RUN →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="section">
        <ContactPanel />
      </div>
    </>
  )
}
