import './About.css'

const stats = [
  { value: '400+', label: 'LeetCode Problems' },
  { value: '7.87', label: 'CGPA' },
  { value: '3+', label: 'Projects Built' },
  { value: '2025', label: 'Graduate' },
]

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-left">
            <p className="section-label">01. About Me</p>
            <h2 className="section-title">
              Crafting Code,<br /><span>Building Solutions</span>
            </h2>
            <div className="about-text">
              <p>
                I'm a Computer Science graduate from Kallam Haranadhareddy Institute of Technology, 
                Guntur (2025), passionate about creating efficient software solutions that make a real impact.
              </p>
              <p>
                With hands-on experience in MERN stack development, I've built full-stack applications 
                from online booking systems to automation pipelines. I thrive on solving complex algorithmic 
                problems — with 400+ LeetCode solutions as proof.
              </p>
              <p>
                Beyond code, I've competed in and won multiple hackathons and coding challenges, 
                including the Codesprint Challenge and Codetantra Hackathon (2025).
              </p>
            </div>
            <div className="about-edu">
              <div className="edu-item">
                <div className="edu-year">2021 – 2025</div>
                <div className="edu-details">
                  <strong>B.Tech – Computer Science & Engineering</strong>
                  <span>Kallam Haranadhareddy Institute of Technology, Guntur · CGPA: 7.87</span>
                </div>
              </div>
              <div className="edu-item">
                <div className="edu-year">2019 – 2021</div>
                <div className="edu-details">
                  <strong>Intermediate (Class XII)</strong>
                  <span>Jayabharathi Junior College, Gurazala · CGPA: 8.39</span>
                </div>
              </div>
            </div>
          </div>

          <div className="about-right">
            <div className="about-avatar">
              <div className="avatar-frame">
                <div className="avatar-inner">
                  <span className="avatar-initials">NI</span>
                </div>
              </div>
              <div className="avatar-decoration">
                <div className="deco-ring" />
                <div className="deco-dot deco-dot-1" />
                <div className="deco-dot deco-dot-2" />
                <div className="deco-dot deco-dot-3" />
              </div>
            </div>

            <div className="stats-grid">
              {stats.map(s => (
                <div key={s.label} className="stat-card">
                  <div className="stat-value grad-text">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
