import { useState, useEffect } from 'react'
import './Navbar.css'

const links = ['About', 'Skills', 'Projects', 'Education', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      let cur = ''
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 80) cur = s.id
      })
      setActive(cur)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (e, href) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <a href="#hero" className="nav-logo" onClick={(e) => handleNav(e, '#hero')}>
        Mahima
      </a>

      <ul className={`nav-links ${open ? 'open' : ''}`}>
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className={active === link.toLowerCase() ? 'nav-active' : ''}
              onClick={(e) => handleNav(e, `#${link.toLowerCase()}`)}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <button
        className="hamburger"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span className={open ? 'bar open1' : 'bar'}></span>
        <span className={open ? 'bar open2' : 'bar'}></span>
        <span className={open ? 'bar open3' : 'bar'}></span>
      </button>
    </nav>
  )
}
