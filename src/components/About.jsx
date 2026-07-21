import { skills, experience, education } from '../data/content'
import Reveal from './Reveal'
import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      {/* 1. Manifesto / Header */}
      <Reveal className="about__manifesto">
        <div className="about__sys-label">SYS.INIT.ABOUT.EXEC</div>
        <div className="about__manifesto-content">
          <h2 className="about__title">
            Architect &<br />
            <span className="text-accent">Builder.</span>
          </h2>
          <div className="about__mission">
            <p>
              <span className="about__mission-label">&gt;_ MISSION_STATEMENT:</span>
              I learned to build by building — not by following tutorials to completion and calling it done.
              Every project here, I can walk through decision by decision: what I chose, what I rejected, and why.
              Right now that habit shows up as a real documentation practice — decision logs, issue logs, session
              logs — for every project I ship, including the ones on this page.
            </p>
            <div className="about__status-indicator">
              <div className="about__status-led"></div>
              <span>SYSTEM READY_</span>
            </div>
          </div>
        </div>
      </Reveal>

      {/* 2. Experience & Education Grid */}
      <div className="about__grid">
        {/* Experience */}
        <Reveal delay={100} className="about__section-block">
          <div className="about__section-header">
            <h3 className="about__section-title">Experience</h3>
            <span className="about__section-loc">LOC: /USR/WORK_HISTORY</span>
          </div>

          <div className="about__record-list">
            <div className="about__record">
              <div className="about__record-id">#01</div>
              <div className="about__record-row">
                <span className="about__record-key">TIMESTAMP:</span>
                <span className="about__record-val">{experience.period}</span>
              </div>
              <div className="about__record-row">
                <span className="about__record-key">ROLE:</span>
                <span className="about__record-val">{experience.role} @ {experience.company}</span>
              </div>
              <div className="about__record-row">
                <span className="about__record-key">OUTPUT:</span>
                <span className="about__record-desc">{experience.description}</span>
              </div>
              <div className="about__record-row about__record-stack">
                {experience.stack.map(s => (
                  <span key={s} className="about__record-pill">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Education */}
        <Reveal delay={200} className="about__section-block">
          <div className="about__section-header">
            <h3 className="about__section-title">Education</h3>
            <span className="about__section-loc">LOC: /VAR/ACADEMIC</span>
          </div>

          <div className="about__record about__record--edu">
            <div className="about__edu-top">
              <div>
                <h4 className="about__edu-degree">{education.degree}</h4>
                <p className="about__edu-school">{education.school}</p>
              </div>
              <div className="about__edu-meta">
                <p>GRAD: {education.period.replace('Graduating ', '')}</p>
                <p className="about__edu-status">STATUS: IN_PROGRESS</p>
              </div>
            </div>

            <div className="about__edu-details">
              <div className="about__edu-row">
                <div className="about__edu-led about__edu-led--accent"></div>
                <p>CGPA: {education.cgpa}</p>
              </div>
              <div className="about__edu-row">
                <div className="about__edu-led about__edu-led--outline"></div>
                <p>LOC: {education.location}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* 3. Skills Matrix */}
      <Reveal delay={300} className="about__section-block about__skills-section">
        <div className="about__section-header">
          <h3 className="about__section-title">Skills Matrix</h3>
          <span className="about__section-loc">LOC: /BIN/CAPABILITIES</span>
        </div>

        <div className="about__skills-matrix">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="about__skills-row">
              <div className="about__skills-cat">{category.toUpperCase()}</div>
              <div className="about__skills-items">{items.join(', ')}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
