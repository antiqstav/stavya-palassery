import { Link } from 'react-router-dom'
import Recognition from '../components/Recognition.jsx'
import { GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '../links.js'

export default function About() {
  return (
    <>
      <p className="eyebrow">cat about.txt</p>
      <div className="about-layout">
        <figure className="about-image-wrap">
          <img className="about-image" src="/IMG_7538.jpeg" alt="Photo of Stavya Palassery" width="640" height="854" decoding="async" fetchPriority="high" />
        </figure>
        <div className="about-copy">
          <h1 className="page-title">About</h1>
          <p>
            I'm Stavya Palassery, a Computer Science freshman at the{' '}
            <span className="highlight">University of Southern California</span> (Class of 2030), minoring in Business
            Finance. Fight On! I grew up in Houston, Texas, and I'm into systems engineering, quantitative finance,
            full-stack development, Laufey, and playing the violin.
          </p>
          <p>
            I mostly write Python, Java, C++, TypeScript, JavaScript, and C, and I've built with React, FastAPI,
            Flask, Electron, PostgreSQL/pgvector, scikit-learn, and OpenAI's Whisper. I hold certifications in AWS,
            Microsoft Azure, and CompTIA Network+. As a technology intern at Zentech, I moved hundreds of gigabytes of
            employee data to Azure Blob Storage and set up about 20 Docker environments, replacing a multi-hour ticket
            process with self-service access.
          </p>
          <p>
            Lately I've been focused on three main builds:{' '}
            <a href="https://github.com/antiqstav/hft-simulator" target="_blank" rel="noopener noreferrer">HFT Simulator</a>{' '}
            (a Java limit order book and latency-aware market-making simulator you can{' '}
            <Link to="/features/hft-simulator">try in your browser</Link>),{' '}
            <a href="https://github.com/antiqstav/notra" target="_blank" rel="noopener noreferrer">Notra</a>{' '}
            (a 100% local macOS AI study app with hybrid search and Apple Vision OCR), and{' '}
            <a href="https://github.com/antiqstav/tavs" target="_blank" rel="noopener noreferrer">Tavs</a>{' '}
            (a statically typed C++20 financial computing language with a bytecode VM and x86-64 JIT runtime).
          </p>
          <p>
            Outside of class, I led the vision subteam on my FRC robotics team, founded my high school's ACSL
            competitive programming team, and I'm an Eagle Scout.
          </p>

          <div className="actions">
            <a href={GITHUB_URL} className="btn primary" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={LINKEDIN_URL} className="btn primary" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={RESUME_URL} className="btn" target="_blank" rel="noopener noreferrer">Résumé (PDF)</a>
          </div>
        </div>
      </div>

      <section className="section" aria-labelledby="about-awards">
        <div className="section-head"><h2 id="about-awards">Awards and results</h2></div>
        <Recognition />
      </section>

      <section className="section" aria-labelledby="about-stack">
        <div className="section-head"><h2 id="about-stack">Under the hood</h2></div>
        <dl className="specs">
          <div><dt>Framework</dt><dd>React 19</dd></div>
          <div><dt>Build tool</dt><dd>Vite 8</dd></div>
          <div><dt>Routing</dt><dd>React Router 7</dd></div>
          <div><dt>Styling</dt><dd>Plain CSS, no UI library</dd></div>
          <div><dt>Fonts</dt><dd>IBM Plex Sans for text, IBM Plex Mono for numbers and labels</dd></div>
        </dl>
      </section>

      <div className="actions">
        <Link to="/contact" className="btn primary">Get in touch</Link>
      </div>
    </>
  )
}
