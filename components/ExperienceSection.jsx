export default function ExperienceSection() {
  return (
    <section className="dev-section" id="experience">
      <div className="dev-container">
        <div className="dev-header">
          <div>
            <div className="dev-kicker">● (03 — PROFESSIONAL EXPERIENCE)</div>
            <h2 className="dev-title">Work History</h2>
          </div>
        </div>

        <div className="exp-list">
          <div className="exp-row">
            <div className="exp-period">Jan 2026 — Present</div>
            <div>
              <h3 className="exp-role">MERN Stack Developer</h3>
              <p className="exp-summary">
                Developing full-stack features for a multi-role SaaS platform serving 7+ user types. Integrated 10+ REST
                APIs, built 20+ reusable React/Next.js components (~30% faster UI dev), designed MongoDB schemas, and
                containerized workflows with Docker &amp; GitHub Actions CI/CD.
              </p>
            </div>
            <div className="exp-company">Pak Dev Studio · Pakistan</div>
          </div>

          <div className="exp-row">
            <div className="exp-period">Jan 2024 — Dec 2025</div>
            <div>
              <h3 className="exp-role">Frontend Developer</h3>
              <p className="exp-summary">
                Shipped 15+ production-ready web apps and dashboards using React.js, Next.js, Tailwind CSS, and
                Bootstrap. Built reusable UI libraries cutting setup time by ~25%, and integrated APIs across 5+
                product types with zero missed deadlines.
              </p>
            </div>
            <div className="exp-company">Marvellex Software Solutions · Islamabad</div>
          </div>
        </div>
      </div>
    </section>
  );
}
