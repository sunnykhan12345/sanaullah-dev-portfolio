'use client';

import { useState } from 'react';
import { allProjects, projectFilters } from '../data/portfolioData';
import LiveSitePreview from './LiveSitePreview';

const IFRAME_ENABLED_IDS = new Set([
  'reve-projects',
  'via-dom',
  'healthcare-clean',
  'talent-tube',
  'haus-of-axion',
  'jobifyy',
  'marvellex',
  'pak-dev',
  'mustapha-furniture',
  'hicham-furniture',
  'palais-des-fleurs',
  'formakampus',
  'charger-hub',
  'hk-labo',
  'request-to-the-com',
  'dar-expert-energie',
  'smart-library',
  'gennevilliers-website',
  'decosoultane',
  'business-saas-landing',
  'dar-website-landing',
  'kashio',
  'zayterra-ventures',
  'standard-model-school',
]);

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

const PROJECT_LANGUAGES = {
  'reve-projects': 'EN / FR · i18n',
  'via-dom': 'FR · i18n',
  'mustapha-furniture': 'AR / FR · i18n',
  'hicham-furniture': 'FR · i18n',
  'palais-des-fleurs': 'FR · i18n',
  formakampus: 'FR · i18n',
  jobifyy: 'EN / AR · i18n',
  'charger-hub': 'FR · i18n',
  'hk-labo': 'FR · i18n',
  'request-to-the-com': 'FR · i18n',
  'dar-expert-energie': 'FR · i18n',
  'gennevilliers-website': 'FR · i18n',
  decosoultane: 'FR · i18n',
};

  const filteredProjects =
    activeFilter === 'All'
      ? allProjects
      : allProjects.filter((project) => project.categories?.includes(activeFilter));

  return (
    <section className="dev-section" id="projects">
      <div className="dev-container">
        <div className="dev-header">
          <div>
            <div className="dev-kicker">● (01 — KEY PROJECTS)</div>
            <h2 className="dev-title">Production Builds &amp; Live Work</h2>
          </div>
          <div className="filter-row" role="tablist" aria-label="Filter projects">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                className={`filter-btn${activeFilter === filter ? ' is-active' : ''}`}
                type="button"
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid" id="projectsGrid">
          {filteredProjects.map((project, index) => {
            const previewUrl =
              project.liveUrl ||
              (project.caseStudyUrl && project.caseStudyUrl.startsWith('http')
                ? project.caseStudyUrl
                : null);
            const isLive = Boolean(previewUrl);
            const num = String(index + 1).padStart(2, '0');
            const langBadge = PROJECT_LANGUAGES[project.id] || 'EN';

            const useIframe = IFRAME_ENABLED_IDS.has(project.id) && isLive;

            return (
              <article className="project-card" key={project.id}>
                <div>
                  <div className="project-preview-header">
                    <span className="project-preview-meta">
                      {useIframe ? 'Interactive · Scroll inside ↕' : 'Full preview'}
                    </span>
                    <span
                      className={`project-status ${isLive ? 'project-status--live' : 'project-status--private'
                        }`}
                    >
                      <span className="project-status-dot" aria-hidden="true" />
                      {isLive ? 'Live' : 'Private'}
                    </span>
                  </div>
                  <div
                    className={`project-thumb${useIframe ? ' project-thumb--live' : ''}`}
                  >
                    {useIframe ? (
                      <LiveSitePreview
                        url={previewUrl}
                        title={project.title}
                        fallbackImage={project.image}
                        fallbackAlt={project.alt || project.title}
                      />
                    ) : (
                      <img src={project.image} alt={project.alt || project.title} />
                    )}
                  </div>
                  <div className="project-top">
                    <span>
                      {num} · {project.categoryLabel}
                    </span>
                    <span>{langBadge}</span>
                  </div>
                  <h3 className="project-name">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                </div>

                <div className="project-footer">
                  <div className="tag-list">
                    {project.stack?.map((tech) => (
                      <span className="tech-tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  {isLive ? (
                    <a
                      href={previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-live-link"
                    >
                      Live Link ↗
                    </a>
                  ) : (
                    <span className="project-private-pill">Private · NDA</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
