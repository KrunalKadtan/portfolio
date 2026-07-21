import { useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { profile, currentLog } from '../data/content'
import './Hero.css'

const FULL_LINE = 'krunal@dev ~ $ whoami'
const TYPE_SPEED = 55

export default function Hero() {
  const [typed, setTyped] = useState('')
  const [showBody, setShowBody] = useState(false)
  const sectionRef = useRef(null)
  // Holds the active interval so we can cancel it on exit
  const intervalRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    function startTyping() {
      // Reset state so the animation plays from scratch
      setTyped('')
      setShowBody(false)

      let i = 0
      // Clear any in-progress animation before starting a new one
      clearInterval(intervalRef.current)

      intervalRef.current = setInterval(() => {
        i += 1
        setTyped(FULL_LINE.slice(0, i))
        if (i >= FULL_LINE.length) {
          clearInterval(intervalRef.current)
          setTimeout(() => setShowBody(true), 250)
        }
      }, TYPE_SPEED)
    }

    // threshold: 0.3 means the animation fires when 30% of the hero is visible.
    // This feels natural — fires when the user has clearly scrolled back to the section.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startTyping()
        } else {
          // Cancel any in-progress typing when the section leaves view
          // so state is clean for the next entry
          clearInterval(intervalRef.current)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(section)
    return () => {
      observer.disconnect()
      clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <section id="top" className="hero" ref={sectionRef}>
      <div className="hero__terminal">
        <div className="hero__sys-bar">
          <span className="hero__sys-label">[ SYS.INIT.0 ] // SECURE.CONNECTION</span>
          <span className="hero__sys-status">UID: KRUNAL_KADTAN</span>
        </div>
        <div className="hero__terminal-body">
          <p className="hero__prompt">
            {typed}
            <span className="hero__cursor" aria-hidden="true">
              &#9608;
            </span>
          </p>

          <div className={`hero__reveal ${showBody ? 'hero__reveal--visible' : ''}`}>
            <h1 className="hero__name">{profile.name}</h1>
            <p className="hero__role">{profile.role} · {profile.location}</p>
            <p className="hero__tagline">{profile.tagline}</p>

            <div className="hero__actions">
              <a 
                href={`${import.meta.env.BASE_URL}Krunal_Kadtan___Resume.pdf`} 
                target="_blank" 
                rel="noreferrer" 
                className="hero__cmd-btn"
              >
                <span className="hero__cmd-prompt">&gt;_</span>
                <span>DOWNLOAD_RESUME</span>
              </a>
            </div>

            <div className="hero__log">
              <p className="hero__log-label"># currently</p>
              {currentLog.map((entry, i) => (
                <p key={i} className="hero__log-line">
                  <span className={`hero__log-tag hero__log-tag--${entry.type}`}>{entry.type}</span>
                  {entry.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <a href="#work" className="hero__scroll" aria-label="Scroll to work">
        <ArrowDown size={16} />
      </a>
    </section>
  )
}
