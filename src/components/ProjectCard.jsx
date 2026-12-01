import { ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import { GithubIcon } from './icons'
import { useState, useRef } from 'react'

export default function ProjectCard({ p }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  }

  return (
    <article 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`project-card ${p.featured ? 'project-card--featured' : ''}`}
      onClick={() => p.id !== 'fintrack' && setIsExpanded(!isExpanded)}
    >

      {/* STATUS: FEATURED chip — only on featured cards */}
      {p.featured && (
        <div className="project-card__status-chip">
          <span className="project-card__status-led" />
          STATUS: FEATURED
        </div>
      )}

      {/* 16:9 image / placeholder area */}
      <div className="project-card__image-container">
        {p.image ? (
          <img
            src={`${import.meta.env.BASE_URL}${p.image}`}
            alt={p.name}
            className="project-card__image"
          />
        ) : (
          <div className="project-card__placeholder">
            <div className="project-card__placeholder-grid" />
            <span className="project-card__placeholder-label">{`// ${p.id}`}</span>
          </div>
        )}
      </div>

      <div className="project-card__content">

        {/* Name + year row */}
        <div className="project-card__top">
          <h3 className="project-card__name">{p.name}</h3>
          <div className="project-card__top-right">
            <span className="project-card__year">
              {p.period ? `${p.period} ${p.year}` : p.year}
            </span>
            {p.id !== 'fintrack' && (
              <span className="project-card__mobile-indicator">
                {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            )}
          </div>
        </div>

        {/* Collapsible Details */}
        <div className={`project-card__details ${isExpanded || p.id === 'fintrack' ? 'project-card__details--expanded' : ''}`}>
          {/* One-line tagline */}
          <p className="project-card__tagline">{p.tagline}</p>

          {/* Description */}
          <p className="project-card__description">{p.description}</p>

          {/* Bullet highlights */}
          <ul className="project-card__highlights">
            {p.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>

          {/* Tech stack pills */}
          <div className="project-card__stack">
            {p.stack.map((s) => (
              <span key={s} className="project-card__pill">{s}</span>
            ))}
          </div>

          {/* Links row */}
          {(p.github || p.demo) && (
            <div className="project-card__links" onClick={(e) => e.stopPropagation()}>
              {p.github && (
                <a href={p.github} target="_blank" rel="noreferrer" className="project-card__link">
                  <GithubIcon size={14} /> GITHUB
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className="project-card__link project-card__link--demo">
                  <ExternalLink size={14} /> LIVE DEMO
                </a>
              )}
            </div>
          )}
        </div>

      </div>
    </article>
  )
}
