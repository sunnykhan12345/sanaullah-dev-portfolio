export default function HeroSection() {
  return (
    <>
      <header className="hero" id="top">
        <div className="hero-canvas">
          <nav className="nav-pill" aria-label="Portfolio navigation" data-hero-nav>
            <div className="nav-slider" aria-hidden="true"></div>
            <a href="#top" className="nav-link is-active is-highlighted">
              Overview
            </a>
            <a href="#projects" className="nav-link">
              Projects
            </a>
            <a href="#experience" className="nav-link">
              Experience
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>

          <div className="hero-date" data-hero-reveal>
            <span>Islamabad · Rawalpindi</span>
            <span>+92 308 534 2445</span>
          </div>

          <a href="#contact" className="contact-btn btn-lift" data-hero-reveal>
            <span className="btn-label">Get In Touch ↗</span>
            <span className="arrow-only" aria-hidden="true">
              ↗
            </span>
          </a>

          <div className="hero-title-group">
            <h1 className="hero-title">
              <span className="title-mask">
                <span className="title-line">MERN STACK</span>
              </span>
              <span className="title-mask">
                <span className="title-line">DEVELOPER</span>
              </span>
            </h1>
          </div>
          <div className="hero-year" data-hero-reveal>
            (’26)
          </div>

          <div className="hero-about-tag" data-hero-reveal>
            <span className="dot">●</span>
            <span>(PROFILE)</span>
          </div>
          <p className="hero-about-copy" data-hero-reveal>
            MERN Stack Developer with 3 years of experience building production-grade React.js, Next.js, Node.js,
            Express.js &amp; MongoDB applications.
          </p>
          <a href="#contact" className="book-call-btn btn-lift" data-hero-reveal>
            <span>Hire Me</span>
            <span aria-hidden="true">↗</span>
          </a>

          <div className="hero-photo-stage">
            <div className="hero-photo-wrap" id="heroPhotoWrap">
              <img
                className="hero-photo"
                src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7dc8b8f3-4ccb-4599-8ce4-7f7c7881bad9.webp"
                alt="Monochrome portrait of Sana Ullah seen from behind in a dark technical jacket"
              />
            </div>

            <div className="brand-plate" data-hero-reveal>
              <svg className="brand-mark" viewBox="0 0 24 22" fill="none" aria-hidden="true">
                <polygon points="1,19 11,3 14,9 6,19" fill="#ffffff" />
                <polygon points="10,19 17,7 23,19" fill="#ffffff" opacity="0.65" />
              </svg>
              <span className="brand-wordmark">SANA ULLAH</span>
              <div className="brand-menu-icon" aria-hidden="true">
                <span></span>
                <span></span>
              </div>
            </div>

            <div className="hero-logos" data-hero-reveal aria-label="Experience and projects">
              <span className="hero-logo-item">Pak Dev Studio</span>
              <span className="hero-logo-dot" aria-hidden="true">
                ·
              </span>
              <span className="hero-logo-item">Marvellex</span>
              <span className="hero-logo-dot" aria-hidden="true">
                ·
              </span>
              <span className="hero-logo-item">DAR SaaS</span>
            </div>
          </div>

          <div className="stats-frame" data-hero-reveal>
            <div className="stat-dark-card">
              <div>
                <div className="stat-dark-num">
                  <span className="counter" data-target="3" data-suffix="+">
                    0+
                  </span>
                </div>
                <div className="stat-dark-label">Years Experience</div>
              </div>

              <div className="skill-marks-grid" aria-label="Core stack">
                <div className="skill-mark">
                  <svg viewBox="0 0 12 12" fill="currentColor">
                    <circle cx="6" cy="6" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="6" cy="6" r="1.5" />
                  </svg>
                  <span>React</span>
                </div>
                <div className="skill-mark">
                  <svg viewBox="0 0 12 12" fill="currentColor">
                    <rect x="2" y="2" width="8" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <span>Next.js</span>
                </div>
                <div className="skill-mark">
                  <svg viewBox="0 0 12 12" fill="currentColor">
                    <polygon points="6,1 11,10 1,10" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                  <span>Node.js</span>
                </div>
                <div className="skill-mark">
                  <svg viewBox="0 0 12 12" fill="currentColor">
                    <path d="M2 9V3l4 4 4-4v6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <span>Express</span>
                </div>
                <div className="skill-mark">
                  <svg viewBox="0 0 12 12" fill="currentColor">
                    <polygon points="6,1 11,6 6,11 1,6" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                  <span>MongoDB</span>
                </div>
                <div className="skill-mark">
                  <svg viewBox="0 0 12 12" fill="currentColor">
                    <path d="M6 1v10M2 5l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <span>Docker</span>
                </div>
              </div>

              <a href="#experience" className="stat-book-bar btn-lift">
                <span>View Experience</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="stat-photo-card">
              <img
                src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/a9d3641f-d629-46e5-8d2d-5f75386b803d.webp"
                alt="Production projects archive"
              />
              <div className="stat-photo-top">Shipped · 2024–26</div>
              <div className="stat-photo-bottom">
                <div className="stat-photo-num">
                  <span className="counter" data-target="15" data-suffix="+">
                    0+
                  </span>
                </div>
                <div className="stat-photo-label">Production-ready web apps &amp; dashboards</div>
              </div>
            </div>
          </div>

          <div className="true-growth-pill" data-hero-reveal>
            <span className="check-disc" aria-hidden="true">
              <svg
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="2.5 7.5 5.5 10.5 11.5 3.5" />
              </svg>
            </span>
            <span>Open to Onsite &amp; Remote</span>
          </div>

          <div className="availability-note" data-hero-reveal>
            <div>Based in Islamabad</div>
            <div className="availability-status">
              <span className="availability-dot" aria-hidden="true"></span>
              <span>Pakistan</span>
            </div>
          </div>

          <div className="out-now-block" id="works" data-hero-reveal>
            <div className="out-now-meta">
              <div className="out-now-meta-left">
                <span className="out-now-sub">Key Project</span>
                <span>DAR SaaS</span>
              </div>
              <span>[2026]</span>
            </div>
            <a href="#projects" className="q-card" aria-label="View DAR SaaS project">
              <img
                className="q-card-img"
                src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/9340eb08-877d-4d08-91fb-b70754541d98.webp"
                alt="DAR SaaS Multi-role Platform"
              />
              <span className="q-card-arrow" aria-hidden="true">
                ↗
              </span>
              <div className="q-progress-track">
                <div className="q-progress-fill" id="qProgressFill"></div>
              </div>
            </a>
          </div>
        </div>
      </header>

      <div className="black-bar">
        <div className="black-bar-inner">
          <div className="bar-est">
            ISLAMABAD <span>PAKISTAN</span>
          </div>
          <a href="#statement" className="bar-scroll">
            <span>SCROLL DOWN</span>
            <span className="bar-scroll-circle" aria-hidden="true">
              ↓
            </span>
          </a>
          <div className="bar-right">MERN STACK ’26</div>
        </div>
      </div>
    </>
  );
}
