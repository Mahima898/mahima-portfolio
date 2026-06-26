import './Footer.css'
export default function Footer() {
  const navLinks = ['About', 'Skills', 'Projects', 'Education', 'Contact']

  const scrollTo = (id) => {
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="footer">

      <div className="footer-inner">

        {/* Left — Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            Mahima
          </div>
          <p className="footer-desc">
            Full Stack Developer  ·  React.js · FastAPI · PostgreSQL
          </p>
          <div className="footer-badge">
            <span className="badge-dot"></span> Open to Work
          </div>
        </div>

        {/* Middle — Quick Links */}
        <div className="footer-col">
          <div className="footer-col-title">Quick Links</div>

          {navLinks.map((link) => (
            <button
              key={link}
              className="footer-link"
              onClick={() => scrollTo(link.toLowerCase())}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Right — Connect */}
        <div className="footer-col">
          <div className="footer-col-title">Connect</div>

          <a
            href="mailto:mahimamadh898@gmail.com"
            className="footer-link"
          >
            ✉ mahimamadh898@gmail.com
          </a>

          <a
            href="https://www.linkedin.com/in/mahima-madhesiya-255329387"
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            ◈ LinkedIn
          </a>

          <a
            href="https://github.com/Mahima898"
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            ⌥ GitHub
          </a>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
  <p>© {new Date().getFullYear()} Mahima Madhesiya. All rights reserved.</p>
</div>

    </div>
  )
}