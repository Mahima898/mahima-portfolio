import { useState, useEffect } from 'react'
import './Hero.css'

const roles = [
  'Full Stack Developer',
  'React.js Developer',
  'FastAPI Developer',
  'Python Developer',
  'SDE | Fresher',
]

export default function Hero() {
  const [text, setText] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const cur = roles[roleIdx]
    let timeout

    if (!deleting) {
      timeout = setTimeout(() => {
        setText(cur.slice(0, charIdx + 1))
        setCharIdx((c) => c + 1)
        if (charIdx + 1 === cur.length) {
          setTimeout(() => setDeleting(true), 1600)
        }
      }, 85)
    } else {
      timeout = setTimeout(() => {
        setText(cur.slice(0, charIdx - 1))
        setCharIdx((c) => c - 1)
        if (charIdx - 1 === 0) {
          setDeleting(false)
          setRoleIdx((r) => (r + 1) % roles.length)
        }
      }, 45)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, charIdx, roleIdx])

  return (
    <section id="hero">
      <div className="hero-shape1"></div>
      <div className="hero-shape2"></div>

      <div className="hero-content">
        <div className="hero-chip">
          <div className="chip-dot"></div>
          Open to full-time SDE roles
        </div>

        <h1 className="hero-name">
          Mahima Madhesiya
        </h1>

        <p className="hero-role">
          {text}<span className="cursor">|</span>
        </p>

        <p className="hero-desc">
          Full Stack Developer building production-ready web applications with
          React.js, FastAPI &amp; PostgreSQL. Clean code, scalable systems,
          great user experience.
        </p>

        <div className="hero-btns">
          <a href="#projects" className="btn-dark" onClick={(e) => {
            e.preventDefault()
            document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
          }}>View Projects</a>
          <a href="#contact" className="btn-ghost" onClick={(e) => {
            e.preventDefault()
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
          }}>Contact Me</a>
        </div>

        <div className="hero-links">
          <a href="https://github.com/Mahima898" className="hero-link" target="_blank" rel="noreferrer">
            <GithubIcon /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/mahima-madhesiya-255329387" className="hero-link" target="_blank" rel="noreferrer">
            <LinkedinIcon /> LinkedIn
          </a>
          <a href="mailto:mahimamadh898@gmail.com" className="hero-link">
            <MailIcon /> mahimamadh898@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013.01-.4c1.02.005 2.05.138 3.01.4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  )
}
function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM3.56 20.45h3.55V9H3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/>
    </svg>
  )
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="M2 7l10 7 10-7"/>
    </svg>
  )
}
