export default function TrustSection() {
  const avatars = [
    {
      src: '/assets/projects/dar-website.png',
      alt: 'DAR SaaS UI component',
    },
    {
      src: '/assets/projects/tele.png',
      alt: 'Tele Prospecting CRM UI',
    },
    {
      src: '/assets/projects/via-dom-hero.jpeg',
      alt: 'Vi’à Dom UI component',
    },
    {
      src: '/assets/projects/mustafafurniture.png',
      alt: 'Mustapha Furniture UI',
    },
    {
      src: '/assets/projects/jobify.png',
      alt: 'Jobifyy UI component',
    },
    {
      src: '/assets/projects/marvellex.png',
      alt: 'Marvellex UI component',
    },
    {
      src: '/assets/projects/house_of_axion.png',
      alt: 'Haus of Axion UI',
    },
    {
      src: '/assets/projects/talent_tube.png',
      alt: 'Talent Tube UI component',
    },
  ];

  return (
    <section className="trust-section" id="trust">
      <div className="trust-panel" id="trustPanel">
        <div className="trust-left">
          <h2 className="trust-heading">
            <span>Production</span>
            <span>Apps &amp;</span>
            <span>Reusable</span>
            <span>Systems</span>
          </h2>

          <div className="glass-tile glass-tile--asterisk" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="16" y1="4" x2="16" y2="28" />
              <line x1="5.6" y1="10" x2="26.4" y2="22" />
              <line x1="26.4" y1="10" x2="5.6" y2="22" />
            </svg>
          </div>

          <div className="glass-tile glass-tile--dots" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="currentColor">
              <circle cx="10.5" cy="10.5" r="3" />
              <circle cx="21.5" cy="10.5" r="3" />
              <circle cx="10.5" cy="21.5" r="3" />
              <circle cx="21.5" cy="21.5" r="3" />
            </svg>
          </div>

          <p className="trust-copy">
            Comfortable working onsite with cross-functional teams of designers, product managers, and backend
            engineers—maintaining zero missed deadlines.
          </p>
        </div>

        <div className="trust-cards">
          <div className="trust-card avatar-card">
            <div className="avatar-grid" id="avatarGrid">
              {avatars.map((avatar) => (
                <div className="avatar-item" key={avatar.alt}>
                  <img src={avatar.src} alt={avatar.alt} />
                </div>
              ))}
            </div>
            <div>
              <div className="avatar-stat-num">
                <span className="trust-counter" data-target="20" data-suffix="+">
                  0+
                </span>
              </div>
              <div className="avatar-stat-label">Reusable UI Components</div>
            </div>
          </div>

          <div className="trust-card awards-card" id="awardsCard">
            <div>
              <div className="awards-num">
                <span className="trust-counter" data-target="30" data-suffix="%">
                  0%
                </span>
              </div>
              <div className="awards-label">Faster UI Delivery</div>
            </div>

            <div className="laurel-badge" aria-label="Zero Missed Deadlines">
              <svg viewBox="0 0 32 56" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d="M24 48C14 42 9 30 12 14" />
                <path d="M12 14C8 15 6 19 9 21C12 22 14 18 12 14Z" fill="currentColor" opacity="0.8" />
                <path d="M10 23C6 25 5 29 8 31C11 31 12 27 10 23Z" fill="currentColor" opacity="0.8" />
                <path d="M11 33C7 35 7 39 10 40C13 40 14 36 11 33Z" fill="currentColor" opacity="0.8" />
                <path d="M16 42C13 44 13 48 16 49C19 48 19 44 16 42Z" fill="currentColor" opacity="0.8" />
              </svg>
              <div className="laurel-text">
                ZERO MISSED
                <br />
                DEADLINES
                <br />
                2024—26
              </div>
              <svg
                viewBox="0 0 32 56"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                style={{ transform: 'scaleX(-1)' }}
              >
                <path d="M24 48C14 42 9 30 12 14" />
                <path d="M12 14C8 15 6 19 9 21C12 22 14 18 12 14Z" fill="currentColor" opacity="0.8" />
                <path d="M10 23C6 25 5 29 8 31C11 31 12 27 10 23Z" fill="currentColor" opacity="0.8" />
                <path d="M11 33C7 35 7 39 10 40C13 40 14 36 11 33Z" fill="currentColor" opacity="0.8" />
                <path d="M16 42C13 44 13 48 16 49C19 48 19 44 16 42Z" fill="currentColor" opacity="0.8" />
              </svg>
            </div>

            <p className="awards-note">
              Integrated 10+ REST APIs with JWT authentication, RBAC, and Dockerized CI/CD pipelines.
            </p>
          </div>

          <div className="trust-card portrait-card">
            <img
              src="/images/coding-setup.jpg"
              alt="Monochrome developer coding workstation"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
