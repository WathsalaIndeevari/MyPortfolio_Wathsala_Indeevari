import React from "react";
import portfolioData from "../data/portfolioData";
import { ExternalLinkIcon, GitHubIcon } from "./Icons";
import "../styles/Projects.css";

function Projects() {
  const { projects } = portfolioData;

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
            Web and desktop software projects built with React, JavaScript, C#,
            and SQL Server.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const hasLinks = Boolean(project.repoUrl || project.liveUrl);

            return (
              <article
                key={project.id}
                className="glass-card portfolio-project-card"
              >
                <div className="project-media">
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    className="project-image"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  {project.techStack?.length > 0 && (
                    <ul
                      className="project-tags"
                      aria-label={`${project.title} technologies`}
                    >
                      {project.techStack.map((tech) => (
                        <li key={tech} className="tag">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}

                  {hasLinks && (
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

export default Projects;
