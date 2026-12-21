import { Link } from 'react-router-dom'
import CodeProjects from '../components/CodeProjects.jsx'
import { ContactLine, ContactPanel } from '../components/ContactLinks.jsx'
import ProfileHighlights from '../components/ProfileHighlights.jsx'
import Recognition from '../components/Recognition.jsx'
import { features } from '../features/index.js'
import { RESUME_URL } from '../links.js'

// Home follows an inverted-pyramid flow: intro + About profile, compact interactive
// builds strip, Experience & Skills, GitHub projects, awards, and contact CTA.
export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">whoami</p>
          <h1>Stavya Palassery</h1>
          <p className="tagline">
            <span>CS @ USC</span>
            <span>Minor in finance</span>
            <span>Full-stack · quant · robotics</span>
          </p>
          <p className="lede">
            Live builds you can run right here in your browser: market simulators, control systems,
            and audio tools, each with the story of how it works.
          </p>
          <div className="actions">
            <Link to="/features" className="btn primary">Browse builds</Link>
            <a href={RESUME_URL} className="btn" target="_blank" rel="noopener noreferrer">Résumé (PDF) ↗</a>
            <Link to="/contact" className="btn">Get in touch</Link>
          </div>
          <ContactLine />
        </div>

        <aside className="term-panel hero-about" aria-labelledby="home-about">
          <div className="panel-head">
            <span id="home-about"><b>ABOUT</b> · PROFILE</span>
            <Link to="/about">More about me →</Link>
          </div>
          <div className="hero-about-body">
            <div className="hero-about-intro">
              <img src="/avatar.jpg" alt="Photo of Stavya Palassery" width="92" height="92" decoding="async" fetchPriority="high" />
              <div>
                <p>
                  I'm a Computer Science freshman at the <span className="highlight">University of Southern California</span>,
                  minoring in finance. I grew up in Houston, Texas, and I'm into full-stack development, quantitative
                  finance, Laufey, and playing the violin.
                </p>
                <p>
                  I like building things you can watch work: trading simulators, robot controllers, and audio tools
                  that run right in the browser.
                </p>
              </div>
            </div>
            <dl className="kv">
              <div><dt>School</dt><dd>USC · B.S. CS, 2030</dd></div>
              <div><dt>Minor</dt><dd>Finance</dd></div>
              <div><dt>Based</dt><dd>Los Angeles, from Houston</dd></div>
              <div><dt>Cert</dt><dd>AWS Cloud Practitioner</dd></div>
              <div><dt>Languages</dt><dd>Python, Java, C++, JS, C</dd></div>
            </dl>
          </div>
        </aside>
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

      <section className="section" aria-labelledby="home-experience">
        <div className="section-head">
          <h2 id="home-experience">Experience &amp; skills</h2>
          <Link to="/about">More background →</Link>
        </div>
        <ProfileHighlights />
      </section>

      <section className="section" aria-labelledby="home-code">
        <div className="section-head">
          <h2 id="home-code">GitHub projects I've been working on</h2>
          <Link to="/features#full-stack">Details →</Link>
        </div>
        <CodeProjects compact />
      </section>

      <section className="section" aria-labelledby="home-awards">
        <div className="section-head">
          <h2 id="home-awards">Awards and recognition</h2>
          <Link to="/about">All background →</Link>
        </div>
        <Recognition />
      </section>

      <div className="section">
        <ContactPanel />
      </div>
    </>
  )
}
