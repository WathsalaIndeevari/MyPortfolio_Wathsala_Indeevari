import React, { useState } from "react";
import portfolioData from "../data/portfolioData";
import { ExternalLinkIcon, GitHubIcon } from "./Icons";
import "../styles/Projects.css";

function ProjectPreview({ project, featured = false }) {
  return (
    <div
      className={`project-media${featured ? " project-media-featured" : ""}`}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={project.imageAlt || `${project.title} screenshot`}
          className="project-image"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="project-preview-fallback" aria-hidden="true">
          <span className="project-preview-orb project-preview-orb-one" />
          <span className="project-preview-orb project-preview-orb-two" />
          <span className="project-preview-label">Project preview</span>
        </div>
      )}
    </div>
  );
}

function ProjectMetadata({ project }) {
  return (
    <div className="project-metadata">
      {project.status && (
        <span
          className={`project-status${
            project.status === "Ongoing" ? " is-ongoing" : ""
          }`}
        >
          {project.status}
        </span>
      )}
      {project.classification && (
        <span className="project-classification">{project.classification}</span>
      )}
      {project.category && <span className="tag">{project.category}</span>}
    </div>
  );
}

function ProjectTechnologies({ project, featured = false }) {
  const technologies = project.techStack || [];
  const visibleTechnologies = featured ? technologies : technologies.slice(0, 4);
  const remainingCount = technologies.length - visibleTechnologies.length;

  if (technologies.length === 0) return null;

  return (
    <ul
      className="project-tags"
      aria-label={`${project.title} technologies`}
    >
      {visibleTechnologies.map((technology) => (
        <li key={technology} className="tag">
          {technology}
        </li>
      ))}
      {remainingCount > 0 && (
        <li className="tag project-tech-more" aria-label={`${remainingCount} more technologies`}>
          +{remainingCount}
        </li>
      )}
    </ul>
  );
}

function ProjectDetails({ project, featured = false }) {
  return (
    <details className="project-details">
      <summary>Project details</summary>
      <div className="project-details-content">
        <p className="project-full-description">{project.description}</p>
        {project.whatIBuilt && (
          <div className="project-detail-group">
            <h4>What I Built</h4>
            <p>{project.whatIBuilt}</p>
          </div>
        )}
        {project.features?.length > 0 && (
          <div className="project-detail-group">
            <h4>Key features</h4>
            <ul className="project-feature-list">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        )}
        {project.plannedFeatures?.length > 0 && (
          <div className="project-detail-group">
            <h4>Planned</h4>
            <ul className="project-feature-list">
              {project.plannedFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        )}
        {project.futureScope?.length > 0 && (
          <div className="project-detail-group">
            <h4>Future Scope (Not Implemented)</h4>
            <ul className="project-feature-list">
              {project.futureScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {project.screenshots?.length > 0 && (
          <div className="project-detail-group">
            <h4>Additional Screenshots</h4>
            <div
              className="project-screenshot-gallery"
              role="group"
              aria-label={`${project.title} additional screenshots`}
            >
              {project.screenshots.map((screenshot) => (
                <figure
                  className="project-screenshot"
                  key={screenshot.imageAlt}
                >
                  <img
                    src={screenshot.image}
                    alt={screenshot.imageAlt}
                    className="project-screenshot-image"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{screenshot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
        {!featured && project.techStack?.length > 0 && (
          <div className="project-detail-group">
            <h4>Technology stack</h4>
            <ul className="project-feature-list">
              {project.techStack.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </details>
  );
}

function ProjectLinks({ project }) {
  if (!project.repoUrl && !project.liveUrl) return null;

  return (
    <div className="project-links">
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          <GitHubIcon size={15} />
          <span>Source Code</span>
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link project-link-primary"
        >
          <ExternalLinkIcon size={15} />
          <span>Live Demo</span>
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article
      className="glass-card portfolio-project-card"
      aria-labelledby={`${project.id}-heading`}
    >
      <ProjectPreview project={project} />
      <div className="project-body">
        <h3 id={`${project.id}-heading`} className="project-title">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="project-subtitle">{project.subtitle}</p>
        )}
        <ProjectMetadata project={project} />
        <p className="project-description">
          {project.overview || project.description}
        </p>

        {project.classification === "Group Project" && project.contribution && (
          <p className="project-contribution">
            <span>My Contribution:</span> {project.contribution}
          </p>
        )}

        <ProjectTechnologies project={project} />
        <ProjectDetails project={project} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function FeaturedProject({ project }) {
  return (
    <article
      className="glass-card featured-project-card"
      aria-labelledby={`${project.id}-featured-heading`}
    >
      <ProjectPreview project={project} featured />
      <div className="featured-project-body">
        <span className="featured-project-label">Featured Project</span>
        <h3 id={`${project.id}-featured-heading`} className="project-title">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="project-subtitle">{project.subtitle}</p>
        )}
        <ProjectMetadata project={project} />
        <p className="project-description">
          {project.overview || project.description}
        </p>
        <ProjectTechnologies project={project} featured />
        <ProjectDetails project={project} featured />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function Projects() {
  const { projects, projectShowcase } = portfolioData;
  const [activeFilter, setActiveFilter] = useState("all");
  const featuredProject = projects.find(
    (project) => project.id === projectShowcase.featuredProjectId
  );
  const remainingProjects = projects.filter(
    (project) => project.id !== projectShowcase.featuredProjectId
  );
  const visibleProjects = remainingProjects.filter(
    (project) =>
      activeFilter === "all" || project.filterCategory === activeFilter
  );
  const showFeaturedProject =
    activeFilter === "all" ||
    featuredProject?.filterCategory === activeFilter;
  const resultCount = visibleProjects.length + Number(showFeaturedProject);

  return (
    <section
      id="projects"
      className="section-shell reveal"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Selected Work</span>
          <h2 id="projects-heading" className="section-title">
            Projects
          </h2>
          <p className="section-subtitle">
            A selection of software projects across web development, AI,
            computer vision, and agentic applications.
          </p>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects">
          {projectShowcase.filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`project-filter${
                activeFilter === filter.id ? " is-active" : ""
              }`}
              aria-pressed={activeFilter === filter.id}
              aria-controls="project-results"
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {resultCount} {resultCount === 1 ? "project" : "projects"} shown.
        </p>

        <div id="project-results" className="project-results">
          {showFeaturedProject && featuredProject && (
            <FeaturedProject project={featuredProject} />
          )}

          {visibleProjects.length > 0 ? (
            <div className="projects-grid">
              {visibleProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : !showFeaturedProject ? (
            <p className="project-empty">
              No projects are currently listed in this category.
            </p>
          ) : (
            <p className="project-empty">
              The featured project above is currently the only project in this
              category.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Projects;
