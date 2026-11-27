export default function TechStackSection() {
  return (
    <section className="dev-section" id="stack">
      <div className="dev-container">
        <div className="dev-header">
          <div>
            <div className="dev-kicker">● (02 — TECHNICAL SKILLS)</div>
            <h2 className="dev-title">MERN Stack &amp; Tooling</h2>
          </div>
        </div>

        <div className="stack-panel">
          <div className="stack-col">
            <div>
              <h3 className="stack-col-title">MERN &amp; Frontend</h3>
              <p className="stack-col-desc">
                SSR/SSG routing, mobile-first responsive layouts, and reusable component libraries.
              </p>
            </div>
            <div className="tag-list">
              <span className="tech-tag">React.js</span>
              <span className="tech-tag">Next.js (SSR/SSG)</span>
              <span className="tech-tag">JavaScript (ES6+)</span>
              <span className="tech-tag">Tailwind CSS</span>
              <span className="tech-tag">Bootstrap</span>
              <span className="tech-tag">HTML5 &amp; CSS3</span>
            </div>
          </div>

          <div className="stack-col">
            <div>
              <h3 className="stack-col-title">Backend, DB &amp; Auth</h3>
              <p className="stack-col-desc">
                RESTful API design, schema modeling, JWT authentication, and microservices fundamentals.
              </p>
            </div>
            <div className="tag-list">
              <span className="tech-tag">Node.js</span>
              <span className="tech-tag">Express.js</span>
              <span className="tech-tag">MongoDB</span>
              <span className="tech-tag">PostgreSQL</span>
              <span className="tech-tag">JWT Auth</span>
              <span className="tech-tag">Postman &amp; Swagger</span>
            </div>
          </div>

          <div className="stack-col">
            <div>
              <h3 className="stack-col-title">DevOps &amp; Practices</h3>
              <p className="stack-col-desc">
                Containerized environments, automated CI/CD, role-based access control, and code reviews.
              </p>
            </div>
            <div className="tag-list">
              <span className="tech-tag">Docker &amp; Compose</span>
              <span className="tech-tag">GitHub Actions</span>
              <span className="tech-tag">Git &amp; GitHub</span>
              <span className="tech-tag">Vercel</span>
              <span className="tech-tag">Figma</span>
              <span className="tech-tag">RBAC</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
