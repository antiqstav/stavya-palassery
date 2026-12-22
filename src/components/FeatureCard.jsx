import { Link } from 'react-router-dom'

// A "quote card" for one build: ticker symbol, name, and summary.
export default function FeatureCard({ feature }) {
  return (
    <Link to={`/features/${feature.slug}`} className="card">
      <span className="sym">{feature.ticker}</span>
      <h3>{feature.title}</h3>
      <p>{feature.summary}</p>
      <span className="card-go" aria-hidden="true">OPEN DEMO →</span>
    </Link>
  )
}
