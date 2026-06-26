import './Projects.css'

const projects = [
  {
    num: '01.',
    badge: 'Full Stack',
    name: 'TravelGo – Full Stack Travel Discovery Platform',
    points: [
      'Built full-stack platform with 30+ REST APIs, JWT auth & bcrypt password hashing',
      'PostgreSQL with SQLAlchemy ORM across 10 relational tables with ForeignKey integrity',
      'React Router v6, Context API, Axios interceptors, protected routes & RBAC',
      'Admin CRUD dashboard managing 7 entities with Pydantic v2 validation',
      'Autocomplete search, day-wise trip planner; deployed on Vercel & Render',
    ],
    stack: ['React.js', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'JWT', 'Python'],
    github: 'https://github.com/Mahima898/travelgo',
    live: 'https://travelgo-beta-azure.vercel.app',
  },
  {
    num: '02.',
    badge: 'Frontend',
    name: 'Smart Room Event Management System',
    points: [
      'Collaborated in a team to build a responsive event management web app',
      'Reusable UI components: Navbar, RoomCard, Modal, ComponentRow',
      'Protected routes & component-based architecture for secure, scalable navigation',
      'Clean code structure enhancing maintainability and team collaboration',
    ],
    stack: ['React.js', 'JavaScript', 'CSS3'],
    github: 'https://github.com/Bhavika1010/smartroommanagement',
    live: 'https://smartroommanagement.vercel.app/',
  },
  {
    num: '03.',
    badge: 'Frontend',
    name: 'Personal Portfolio Website',
    points: [
      'Designed & developed a fully responsive portfolio optimized for all devices',
      'Built reusable React components with clean, modern UI design',
      'Integrated GitHub, LinkedIn, contact info & downloadable resume',
      'Structured for professional visibility and recruiter engagement',
    ],
    stack: ['React.js', 'HTML5', 'CSS3', 'JavaScript'],
    github: '',
    live: '',
  },
]

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013.01-.4c1.02.005 2.05.138 3.01.4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  )
}
function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
    </svg>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="max-w">
        <div className="reveal">
          <h2 className="sec-title">Projects</h2>
          <div className="sec-rule"></div>
        </div>

        <div className="projects-grid">
          {projects.map((proj) => (
            <div className="project-card reveal" key={proj.num}>
              <div className="proj-top">
                <span className="proj-num">{proj.num}</span>
                {proj.badge && <span className="proj-badge">{proj.badge}</span>}
              </div>

              <div className="proj-name">{proj.name}</div>

              <ul className="proj-points">
                {proj.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>

              <div className="proj-stack">
                {proj.stack.map((s) => (
                  <span className="stk" key={s}>{s}</span>
                ))}
              </div>

              <div className="proj-links">
                {proj.github !== null && (
                  <a href={proj.github} className="proj-link" target="_blank" rel="noreferrer">
                    <GithubIcon /> GitHub
                  </a>
                )}
                {proj.live !== null && (
                  <a href={proj.live} className="proj-link" target="_blank" rel="noreferrer">
                    <ExternalIcon /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
