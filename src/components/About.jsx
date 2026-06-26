import './About.css'

export default function About() {
  return (
    <section id="about">
      <div className="max-w">
        <div className="reveal">
          <p className="sec-eyebrow">About me</p>
          <h2 className="sec-title">Who I Am</h2>
          <div className="sec-rule"></div>
        </div>

        <div className="about-grid">
          <div className="about-text reveal">
            <p>
              I'm a passionate fresher Software Developer from Noida, Uttar Pradesh,
              focused on building full-stack web applications that solve real problems.
              My core expertise lies in the React.js + FastAPI + PostgreSQL stack.
            </p>
            <p>
              I've independently architected and shipped production-ready projects including
              a travel discovery platform with 30+ REST APIs, JWT authentication, and
              role-based access control — from design to deployment on Vercel and Render.
            </p>
            <p>
              I designed and developed this fully responsive portfolio with a clean, modern UI
              optimized across mobile, tablet, and desktop — built with reusable React
              components and integrated with GitHub, LinkedIn, and resume access to enhance
              professional visibility.
            </p>

            <div className="about-stats">
              <div className="stat-box">
                <div className="num">Full Stack Developer</div>
                <div className="lbl"></div>
              </div>
              <div className="stat-box">
                <div className="num">30+</div>
                <div className="lbl">REST APIs</div>
              </div>
              <div className="stat-box">
                <div className="num">10+</div>
                <div className="lbl">Technologies</div>
              </div>
            </div>
          </div>

          <div className="code-card reveal">
            <div className="code-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <div className="code-body">
              
              <span className="kw">const </span>
              <span className="fn">developer</span> = {'{'}{'\n'}
              {'  '}name: <span className="str">"Mahima Madhesiya"</span>,{'\n'}
              {'  '}role: <span className="str">"Full Stack Developer"</span>,{'\n'}
              {'  '}location: <span className="str">"Noida, UP"</span>,{'\n'}
              {'  '}stack: [{'\n'}
              {'    '}<span className="str">"React.js"</span>,{'\n'}
              {'    '}<span className="str">"FastAPI"</span>,{'\n'}
              {'    '}<span className="str">"PostgreSQL"</span>,{'\n'}
              {'    '}<span className="str">"Python"</span>{'\n'}
              {'  '}],{'\n'}
              {'  '}available: <span className="bool">true</span>,{'\n'}
              
              {'}'};
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
