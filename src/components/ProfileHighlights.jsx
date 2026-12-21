import { EXPERIENCE, RESUME_URL, SKILL_GROUPS } from '../links.js'

// Scannable Experience & Leadership log paired with grouped skill chips.
export default function ProfileHighlights() {
  return (
    <div className="highlights-grid">
      <div className="term-panel exp-panel">
        <div className="panel-head">
          <span><b>EXPERIENCE</b> · LEADERSHIP</span>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">Full résumé ↗</a>
        </div>
        <ol className="exp-list">
          {EXPERIENCE.map((item) => (
            <li key={`${item.role}-${item.org}`}>
              <div className="exp-top">
                <div className="exp-title">
                  <strong>{item.role}</strong>
                  <span className="exp-org">{item.org}</span>
                </div>
                <span className="exp-period">{item.period}</span>
              </div>
              <p className="exp-summary">{item.summary}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="term-panel skills-panel">
        <div className="panel-head">
          <span><b>STACK</b> · SKILLS</span>
          <span>CORE TOOLS</span>
        </div>
        <div className="skills-body">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className="skill-group">
              <h3>{group.label}</h3>
              <div className="tags">
                {group.items.map((item) => <span key={item} className="tag">{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
