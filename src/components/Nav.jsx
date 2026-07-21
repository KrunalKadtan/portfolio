import { useEffect, useState } from 'react'
import './Nav.css'

const LINKS = [
  { href: '#work', label: '/work' },
  { href: '#about', label: '/about' },
  { href: '#contact', label: '/contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <a href="#top" className="nav__mark">
        <span className="nav__mark-user"><span className="hide-on-mobile">root@</span>krunal<span className="hide-on-mobile">.dev</span></span>
        <span className="nav__mark-path">:~#</span>
      </a>
      <div className="nav__links">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} className="nav__link">
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
