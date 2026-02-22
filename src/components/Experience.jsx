import './Experience.css'

const experiences = [
  {
    role: 'Software Development Intern',
    company: 'Tech Company',
    period: 'Recent',
    type: 'Internship',
    points: [
      'Contributed to backend application development following Agile development practices',
      'Implemented and maintained database functionalities using MySQL and MongoDB',
      'Tested backend services and APIs using Postman to ensure reliability and correctness',
      'Assisted in deployment, configuration management, and debugging of backend components',
      'Participated in code reviews and collaborated with team members to improve code quality',
    ]
  }
]

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <p className="section-label">03. Experience</p>
        <h2 className="section-title">
          Where I've <span>Worked</span>
        </h2>

        <div className="exp-timeline">
          {experiences.map((exp, i) => (
            <div key={i} className="exp-item">
              <div className="exp-marker">
                <div className="exp-dot" />
                <div className="exp-line" />
              </div>
              <div className="exp-content card">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-company">@ {exp.company}</div>
                  </div>
                  <div className="exp-meta">
                    <span className="tag">{exp.type}</span>
                    <span className="exp-period">{exp.period}</span>
                  </div>
                </div>
                <ul className="exp-points">
                  {exp.points.map((p, j) => (
                    <li key={j}>
                      <span className="point-arrow">▸</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
