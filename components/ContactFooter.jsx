export default function ContactFooter() {
  return (
    <footer className="contact-footer" id="contact">
      <div className="dev-container">
        <div className="contact-cta-box">
          <div>
            <div className="dev-kicker">● (07 — GET IN TOUCH)</div>
            <h2 className="contact-headline">Let’s build your next MERN product.</h2>
          </div>
          <div className="contact-actions">
            <button
              type="button"
              className="copy-email-btn btn-lift"
              id="copyEmailBtn"
              data-email="sunnykhansadda@gmail.com"
            >
              <span id="copyEmailLabel">sunnykhansadda@gmail.com</span>
              <span aria-hidden="true">↗</span>
            </button>
            <span style={{ fontSize: 'calc(13 * var(--u))', color: 'var(--grey)' }}>
              Click to copy · +92 308 534 2445
            </span>
          </div>
        </div>

        <div className="contact-form-panel">
          <div className="contact-form-info">
            <div className="dev-kicker">● (PROJECT INQUIRY)</div>
            <h3>Start a conversation</h3>
            <p>
              Available for onsite roles in Islamabad / Rawalpindi or remote MERN Stack opportunities. Share your
              project scope or role details below.
            </p>
          </div>

          <form className="contact-form" id="portfolioContactForm">
            <div className="form-row">
              <div className="form-field">
                <label className="form-label" htmlFor="contactName">
                  Name
                </label>
                <input
                  className="form-input"
                  id="contactName"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="form-field">
                <label className="form-label" htmlFor="contactEmail">
                  Email
                </label>
                <input
                  className="form-input"
                  id="contactEmail"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="contactScope">
                Project Scope / Role
              </label>
              <input
                className="form-input"
                id="contactScope"
                name="scope"
                type="text"
                placeholder="e.g. MERN Stack SaaS, Next.js Frontend, REST APIs"
              />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="contactMessage">
                Message
              </label>
              <textarea
                className="form-textarea"
                id="contactMessage"
                name="message"
                placeholder="Tell me about your product or team..."
                required
              ></textarea>
            </div>
            <div className="form-submit-row">
              <button type="submit" className="form-submit-btn btn-lift">
                <span>Send Message</span>
                <span aria-hidden="true">↗</span>
              </button>
              <span className="form-status" id="formStatus" role="status" aria-live="polite"></span>
            </div>
          </form>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Sana Ullah — Islamabad / Rawalpindi, Pakistan</span>
          <div className="social-links">
            <a href="https://github.com/sunnykhan12345" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
              <a href="https://www.linkedin.com/in/sanaullah-dev/" target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href="https://sanaullah-portfolio-7k15.vercel.app" target="_blank" rel="noopener noreferrer">
                Live Site ↗
              </a>
              <a href="#top">Back to Top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
