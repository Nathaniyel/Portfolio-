import './Skills.css'

const skillGroups = [
  {
    category: 'Languages',
    icon: '{ }',
    skills: [
      { name: 'Python', level: 85 },
      { name: 'Java', level: 80 },
      { name: 'JavaScript', level: 82 },
    ]
  },
  {
    category: 'Frontend',
    icon: '◈',
    skills: [
      { name: 'React.js', level: 78 },
      { name: 'HTML5 / CSS3', level: 85 },
    ]
  },
  {
    category: 'Backend',
    icon: '⚙',
    skills: [
      { name: 'Node.js', level: 75 },
      { name: 'Express.js', level: 75 },
      { name: 'RESTful APIs', level: 80 },
    ]
  },
  {
    category: 'Databases',
    icon: '▣',
    skills: [
      { name: 'MongoDB', level: 78 },
      { name: 'MySQL', level: 80 },
    ]
  },
  {
    category: 'Tools & DevOps',
    icon: '⊕',
    skills: [
      { name: 'Git / GitHub', level: 82 },
      { name: 'Postman', level: 80 },
      { name: 'CI/CD', level: 65 },
      { name: 'n8n Automation', level: 70 },
    ]
  },
  {
    category: 'CS Fundamentals',
    icon: '∑',
    skills: [
      { name: 'Data Structures', level: 85 },
      { name: 'Algorithms', level: 85 },
      { name: 'OOP', level: 88 },
      { name: 'SDLC / Agile', level: 75 },
    ]
  }
]

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <p className="section-label">02. Skills</p>
        <h2 className="section-title">
          Tech <span>Arsenal</span>
        </h2>

        <div className="skills-grid">
          {skillGroups.map(group => (
            <div key={group.category} className="skill-group card">
              <div className="skill-group-header">
                <span className="skill-icon">{group.icon}</span>
                <h3>{group.category}</h3>
              </div>
              <div className="skill-bars">
                {group.skills.map(skill => (
                  <div key={skill.name} className="skill-bar-item">
                    <div className="skill-bar-top">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-pct">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-track">
                      <div 
                        className="skill-bar-fill"
                        style={{ '--width': skill.level + '%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
