import { useState } from 'react'
import './Projects.css'

const projects = [
  {
    num: '01',
    title: 'Online Movie Ticket Booking',
    description: 'Full-stack movie ticket booking system with user authentication, movie listings, seat selection, and booking management. Built with MERN stack following Agile practices.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Postman'],
    features: [
      'User authentication & authorization',
      'Dynamic seat selection system',
      'Real-time booking management',
      'RESTful API with CRUD operations',
      'End-to-end deployment integration',
    ],
    color: '#00e5ff'
  },
  {
    num: '02',
    title: 'Online Food Ordering System',
    description: 'Comprehensive food ordering platform with restaurant listings, cart management, order tracking, and seamless frontend-backend integration.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    features: [
      'User authentication & profiles',
      'Restaurant & menu management',
      'Shopping cart & order flow',
      'Order tracking system',
      'Efficient MongoDB data management',
    ],
    color: '#7c3aed'
  },
  {
    num: '03',
    title: 'Automation & Utility Projects',
    description: 'Personal automation suite built with n8n, Python, and GPT API — including automated email workflows and an image-to-voice pipeline.',
    tech: ['n8n', 'Python', 'GPT API', 'External APIs'],
    features: [
      'Automated email generation with GPT',
      'Image-to-voice text extraction pipeline',
      'Multi-API orchestration workflows',
      'End-to-end automation pipelines',
      'Productivity enhancement tools',
    ],
    color: '#f59e0b'
  }
]

export default function Projects() {
  const [active, setActive] = useState(0)
  const p = projects[active]

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <p className="section-label">04. Projects</p>
        <h2 className="section-title">
          Things I've <span>Built</span>
        </h2>

        <div className="projects-layout">
          <div className="projects-tabs">
            {projects.map((proj, i) => (
              <button
                key={i}
                className={`project-tab ${active === i ? 'active' : ''}`}
                onClick={() => setActive(i)}
                style={{ '--color': proj.color }}
              >
                <span className="tab-num">{proj.num}</span>
                <span className="tab-title">{proj.title}</span>
              </button>
            ))}
          </div>

          <div className="project-detail card" key={active}>
            <div className="project-detail-header">
              <div className="project-num-large" style={{ color: p.color }}>{p.num}</div>
              <h3 className="project-title">{p.title}</h3>
            </div>
            <p className="project-desc">{p.description}</p>
            <div className="project-features">
              <h4>Key Features</h4>
              <ul>
                {p.features.map((f, i) => (
                  <li key={i}>
                    <span style={{ color: p.color }}>▸</span> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="project-tech">
              {p.tech.map(t => (
                <span key={t} className="tag" style={{ borderColor: p.color + '40', color: p.color }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
