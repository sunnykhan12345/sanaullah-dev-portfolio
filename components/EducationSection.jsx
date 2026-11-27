export default function EducationSection() {
  return (
    <section className="dev-section" id="education">
      <div className="dev-container">
        <div className="oss-writing-grid">
          <div className="oss-box">
            <div className="dev-kicker">● (04 — EDUCATION)</div>
            <h3 className="stack-col-title" style={{ marginBottom: 'calc(16 * var(--u))' }}>
              Academic Background
            </h3>
            <div>
              <div className="oss-item">
                <div>
                  <div className="oss-name">BSc Computer Science</div>
                  <div className="oss-meta">
                    University of Agriculture, Peshawar · Software Engineering, Database Systems, Web Development
                  </div>
                </div>
                <span className="oss-badge">2020 – 2024</span>
              </div>
            </div>
          </div>

          <div className="oss-box">
            <div className="dev-kicker">● (05 — CERTIFICATIONS &amp; PRACTICES)</div>
            <h3 className="stack-col-title" style={{ marginBottom: 'calc(16 * var(--u))' }}>
              Credentials &amp; Standards
            </h3>
            <div>
              <div className="oss-item">
                <div>
                  <div className="oss-name">Frontend Web Designing</div>
                  <div className="oss-meta">Responsive, mobile-first UI architecture &amp; modern CSS systems</div>
                </div>
                <span className="oss-badge">Certified</span>
              </div>
              <div className="oss-item">
                <div>
                  <div className="oss-name">Engineering Practices</div>
                  <div className="oss-meta">RBAC, REST Error Handling, Code Reviews &amp; Performance Optimization</div>
                </div>
                <span className="oss-badge">3+ Yrs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
