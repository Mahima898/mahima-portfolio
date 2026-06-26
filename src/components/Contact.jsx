import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSend = () => {
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact">
      <div className="max-w">
        <div className="reveal">
          <h2 className="sec-title">Contact Me</h2>
          <div className="sec-rule"></div>
        </div>

        <div className="contact-grid">
          <div className="reveal">
            <p className="contact-intro">
              I'm actively looking for full-time SDE and Full Stack Developer roles.
              If you have an opportunity or just want to connect — feel free to reach out!
            </p>

            <div className="contact-cards">
              <a href="mailto:mahimamadh898@gmail.com" className="contact-card">
                <div className="cc-icon">✉</div>
                <div>
                  <div className="cc-label">Email</div>
                  <div className="cc-val">mahimamadh898@gmail.com</div>
                </div>
              </a>

              <a href="tel:+916389557858" className="contact-card">
                <div className="cc-icon">☎</div>
                <div>
                  <div className="cc-label">Phone</div>
                  <div className="cc-val">+91 6389557858</div>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/mahima-madhesiya-255329387" target="_blank" rel="noreferrer" className="contact-card">
                <div className="cc-icon">in</div>
                <div>
                  <div className="cc-label">LinkedIn</div>
                  <div className="cc-val">mahima-madhesiya</div>
                </div>
              </a>

              <a href="https://github.com/Mahima898" target="_blank" rel="noreferrer" className="contact-card">
                <div className="cc-icon">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013.01-.4c1.02.005 2.05.138 3.01.4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </div>
                <div>
                  <div className="cc-label">GitHub</div>
                  <div className="cc-val">github.com/Mahima898</div>
                </div>
              </a>
            </div>
          </div>

          <div className="contact-form reveal">
            <div className="form-row">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
            </div>
            <input type="text" placeholder="Subject" />
            <textarea placeholder="Your message..." rows="5"></textarea>
            <button
              className={`btn-dark send-btn ${sent ? 'sent' : ''}`}
              onClick={handleSend}
            >
              {sent ? '✓ Message Sent!' : 'Send Message'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
