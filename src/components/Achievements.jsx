import './Achievements.css'

const achievements = [
  { icon: '🏆', title: 'Codesprint Challenge Winner', year: '2025', type: 'Competition' },
  { icon: '🥈', title: 'Runner-up in CodeCipher Competition', year: '2025', type: 'Competition' },
  { icon: '🥇', title: '1st Place — Codetantra Coding Hackathon', year: '2025', type: 'Hackathon' },
  { icon: '🥉', title: '3rd Place — CodeKaze by Coding Ninjas', year: '2023', type: 'Competition' },
  { icon: '⚡', title: '400+ LeetCode Problems Solved', year: 'Ongoing', type: 'DSA' },
  { icon: '✓', title: '100+ HackerRank Problems Solved', year: 'Ongoing', type: 'DSA' },
]

const certifications = [
  { name: 'Python Programming', org: 'NPTEL', year: '2023' },
  { name: 'Data Analytics', org: 'NPTEL', year: '2023' },
  { name: 'SQL Certification', org: 'HackerRank', year: '2023' },
  { name: 'Networking Essentials', org: 'Cisco', year: '2024' },
]

export default function Achievements() {
  return (
    <section id="achievements" className="achievements-section">
      <div className="container">
        <p className="section-label">05. Achievements</p>
        <h2 className="section-title">
          Wins & <span>Certs</span>
        </h2>

        <div className="achievements-grid">
          {achievements.map((a, i) => (
            <div key={i} className="achievement-card card">
              <div className="achievement-icon">{a.icon}</div>
              <div className="achievement-body">
                <p className="achievement-title">{a.title}</p>
                <div className="achievement-meta">
                  <span className="tag">{a.type}</span>
                  <span className="achievement-year">{a.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="certs-section">
          <h3 className="certs-title">
            <span className="cert-line" />
            Certifications
            <span className="cert-line" />
          </h3>
          <div className="certs-grid">
            {certifications.map((c, i) => (
              <div key={i} className="cert-card">
                <div className="cert-check">✓</div>
                <div>
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-org">{c.org} · {c.year}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
