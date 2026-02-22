import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-logo">
            <span style={{ color: 'var(--accent)' }}>&lt;</span>
            <span style={{ color: 'var(--accent2)' }}>NI</span>
            <span style={{ color: 'var(--accent)' }}> /&gt;</span>
          </div>
          <p className="footer-text">
            Designed & Built by <span className="grad-text">Nathaniyelu Injamuri</span>
          </p>
          <p className="footer-stack">
            Built with React · Node.js · Express · MongoDB
          </p>
        </div>
      </div>
    </footer>
  )
}
