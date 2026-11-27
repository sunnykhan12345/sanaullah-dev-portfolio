'use client';

import { useState } from 'react';
import { allProjects, projectFilters } from '../data/portfolioData';

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

const PROJECT_LANGUAGES = {
  'via-dom': 'FR · i18n',
  'mustapha-furniture': 'AR / FR · i18n',
  'hicham-furniture': 'FR · i18n',
  'palais-des-fleurs': 'FR · i18n',
  formakampus: 'FR · i18n',
  jobifyy: 'EN / AR · i18n',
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

            return (
              <article className="project-card" key={project.id}>
                <div>
                  <div className="project-thumb">
                    <img src={project.image} alt={project.alt || project.title} />
                    <span
                      className={`project-status ${isLive ? 'project-status--live' : 'project-status--private'
                        }`}
                    >
                      ● {isLive ? 'Live' : 'Private'}
                    </span>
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
