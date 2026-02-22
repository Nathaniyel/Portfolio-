import { useState } from 'react'
import axios from 'axios'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await axios.post('/api/contact', form)
      setStatus({ ok: true, msg: data.message })
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus({ ok: false, msg: 'Something went wrong. Please try again.' })
    }
    setLoading(false)
    setTimeout(() => setStatus(null), 4000)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <p className="section-label">06. Contact</p>
        <h2 className="section-title">
          Get In <span>Touch</span>
        </h2>
        <p className="contact-desc">
          I'm currently open to new opportunities. Whether you have a question, 
          a project, or just want to say hello — my inbox is always open!
        </p>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon">✉</span>
              <div>
                <div className="contact-label">Email</div>
                <a href="mailto:nathaniyeluinjamuri@gmail.com" className="contact-value">
                  nathaniyeluinjamuri@gmail.com
                </a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">☎</span>
              <div>
                <div className="contact-label">Phone</div>
                <a href="tel:+919912906214" className="contact-value">+91 9912906214</a>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon">◈</span>
              <div>
                <div className="contact-label">Location</div>
                <span className="contact-value">Hyderabad, Telangana, India</span>
              </div>
            </div>

            <div className="contact-links">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="contact-link-btn">GitHub ↗</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="contact-link-btn">LinkedIn ↗</a>
              <a href="https://leetcode.com" target="_blank" rel="noreferrer" className="contact-link-btn">LeetCode ↗</a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="What's on your mind?"
                rows={6}
                required
              />
            </div>
            {status && (
              <div className={`form-status ${status.ok ? 'ok' : 'err'}`}>
                {status.msg}
              </div>
            )}
            <button type="submit" className="btn-primary" disabled={loading} style={{ cursor: 'none' }}>
              {loading ? 'Sending...' : 'Send Message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
