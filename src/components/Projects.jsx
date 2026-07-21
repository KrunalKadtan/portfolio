import ProjectCard from './ProjectCard'
import { projects } from '../data/content'
import Reveal from './Reveal'
import { useEffect, useRef } from 'react'
import './Projects.css'

export default function Projects() {
  const sortedProjects = [...projects].sort((a, b) => b.year - a.year);
  const containerRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      let progress = (windowHeight / 2 - rect.top) / rect.height;
      progress = Math.max(0, Math.min(1, progress));
      
      containerRef.current.style.setProperty('--scroll-progress', progress);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="work" className="projects">
      <Reveal className="projects__header">
        <p className="projects__eyebrow">// selected works</p>
        <h2 className="projects__title">Project Timeline</h2>
        <p className="projects__subtitle">
          A chronological log of engineering challenges, from distributed systems to real-time interactive interfaces.
        </p>
      </Reveal>

      <div className="projects__timeline-container" ref={containerRef}>
        {/* Central Circuit Line */}
        <div className="projects__timeline-bus"></div>

        <div className="projects__timeline-grid">
          {sortedProjects.map((p, index) => {
            const isLeft = index % 2 === 0;

            return (
              <Reveal key={p.id} delay={100}>
                <div className={`projects__timeline-row ${isLeft ? 'projects__timeline-row--left' : 'projects__timeline-row--right'}`}>
                  
                  {/* Branch Connector (Desktop only) */}
                  <div className="projects__timeline-branch"></div>
                  
                  {/* Card Column */}
                  <div className="projects__timeline-card-col">
                    <ProjectCard p={p} hideYear />
                  </div>

                  {/* Spacer Column */}
                  <div className="projects__timeline-spacer">
                    <div className="projects__timeline-year">{p.year}</div>
                  </div>

                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
