import { profile } from '../data/content'
import Reveal from './Reveal'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <Reveal delay={100} className="contact__content">
        <p className="contact__eyebrow">// contact</p>
        <h2 className="contact__title">Let's build something worth documenting</h2>
        <p className="contact__body">
          Open to software development roles where I can own real problems end to end. Reach out directly —
          I read everything myself.
        </p>

        <div className="contact__links">
          <a href={`mailto:${profile.email}`} className="contact__cmd">
            <span className="contact__cmd-prompt">&gt;_</span>
            <span>EMAIL_INIT</span>
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="contact__cmd">
            <span className="contact__cmd-prompt">&gt;_</span>
            <span>GITHUB_LINK</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact__cmd">
            <span className="contact__cmd-prompt">&gt;_</span>
            <span>LINKEDIN_LINK</span>
          </a>
        </div>
      </Reveal>

      <footer className="contact__footer">
        <div className="contact__footer-brand">
          KRUNAL KADTAN // ARCHITECT
        </div>
        <p className="contact__footer-copy">
          © {new Date().getFullYear()} // BUILT WITH PRECISION // v1.0.4-STABLE
        </p>
      </footer>
    </section>
  )
}
