export default function TrustSection() {
  const avatars = [
    {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/300f41b1-3de5-4153-afde-06e15e753ad0.webp',
      alt: 'Team collaborator 1',
    },
    {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/bfff4cdf-4fda-4491-ada6-62f3b6236492.webp',
      alt: 'Team collaborator 2',
    },
    {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/943b121e-fe72-479f-93ae-aa8cd1650f69.webp',
      alt: 'Team collaborator 3',
    },
    {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c673306f-2b81-4c3d-a7d2-3df61d481abb.webp',
      alt: 'Team collaborator 4',
    },
    {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/2e4fcf11-d0fc-4f31-8f7a-dfe751777141.webp',
      alt: 'Team collaborator 5',
    },
    {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ab458fcd-4c2c-426f-8213-21cc3c7274be.webp',
      alt: 'Team collaborator 6',
    },
    {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c1fcd833-5ac9-41e9-9352-fead7e64fa24.webp',
      alt: 'Team collaborator 7',
    },
    {
      src: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4c2b3307-e555-4633-949c-efd3b7e09d82.webp',
      alt: 'Team collaborator 8',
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
              src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/addecc7d-666f-4342-8290-ed7f7cbbffd6.webp"
              alt="Side profile portrait"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
