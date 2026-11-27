export default function TestimonialsSection() {
  return (
    <section className="dev-section" id="testimonials">
      <div className="dev-container">
        <div className="dev-header">
          <div>
            <div className="dev-kicker">● (06 — TESTIMONIALS)</div>
            <h2 className="dev-title">Team &amp; Client Feedback</h2>
          </div>
        </div>

        <div className="testimonials-grid">
          <article className="testimonial-card">
            <p className="testimonial-quote">
              “Sana Ullah’s 20+ reusable React and Next.js components cut our UI delivery time by nearly 30% across our
              7-role DAR SaaS platform.”
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">
                <img
                  src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/300f41b1-3de5-4153-afde-06e15e753ad0.webp"
                  alt="Product Lead at Pak Dev Studio"
                />
              </div>
              <div>
                <div className="testimonial-name">Product Lead</div>
                <div className="testimonial-role">Pak Dev Studio · Pakistan</div>
              </div>
            </div>
          </article>

          <article className="testimonial-card">
            <p className="testimonial-quote">
              “Across 15+ production web apps and CRM dashboards, Sana maintained a zero-missed-deadline record while
              keeping API integrations rock solid.”
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">
                <img
                  src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/bfff4cdf-4fda-4491-ada6-62f3b6236492.webp"
                  alt="Engineering Manager at Marvellex"
                />
              </div>
              <div>
                <div className="testimonial-name">Engineering Manager</div>
                <div className="testimonial-role">Marvellex Software Solutions · Islamabad</div>
              </div>
            </div>
          </article>

          <article className="testimonial-card">
            <p className="testimonial-quote">
              “Clean MongoDB schemas, reliable Express REST APIs, and Dockerized CI/CD pipelines—Sana turns complex
              requirements into maintainable code.”
            </p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">
                <img
                  src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/943b121e-fe72-479f-93ae-aa8cd1650f69.webp"
                  alt="Backend Architect"
                />
              </div>
              <div>
                <div className="testimonial-name">Backend Lead</div>
                <div className="testimonial-role">Cross-Functional SaaS Team</div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
