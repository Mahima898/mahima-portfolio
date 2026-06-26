import './Skills.css'

const skillData = [
  { title: 'Languages', tags: ['Python', 'JavaScript'] },
  { title: 'Frontend', tags: ['React.js', 'HTML5', 'CSS3', 'Vite'] },
  { title: 'Backend', tags: ['FastAPI', 'REST APIs', 'JWT Auth', 'Pydantic v2'] },
  { title: 'Database', tags: ['PostgreSQL', 'SQLAlchemy ORM'] },
  { title: 'Tools', tags: ['Git', 'GitHub', 'VS Code', 'pgAdmin4'] },
  { title: 'Deployment', tags: ['Vercel', 'Render'] },
]

export default function Skills() {
  return (
    <section id="skills">
      <div className="max-w">
        <div className="reveal">
          <h2 className="sec-title">Skills &amp; Technologies</h2>
          <div className="sec-rule"></div>
        </div>

        <div className="skills-grid">
          {skillData.map((cat, i) => (
            <div className="skill-cat reveal" key={i}>
              <div className="skill-cat-title">{cat.title}</div>
              <div className="skill-tags">
                {cat.tags.map((tag) => (
                  <span className="skill-tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
