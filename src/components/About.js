import React from "react";
import portfolioData from "../data/portfolioData";
import { ArrowRightIcon, DownloadIcon } from "./Icons";
import "../styles/About.css";

function About() {
  const { hero, cv } = portfolioData;
  const showCvButton = Boolean(cv?.enabled && cv?.filePath);

  return (
    <section id="about" className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-greeting">{hero.greeting}</p>
          <h1 id="hero-heading" className="hero-name">
            {hero.name}
          </h1>
          <p className="hero-role">{hero.role}</p>
          <p className="hero-bio">{hero.bio}</p>
          {hero.location ? (
            <p className="hero-location">{hero.location}</p>
          ) : null}

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRightIcon size={17} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Hire Me</span>
            </a>
            {showCvButton ? (
              <a
                href={cv.filePath}
                download={cv.fileName || true}
                className="btn btn-secondary"
              >
                <DownloadIcon size={17} />
                <span>{cv.label || "Download CV"}</span>
              </a>
            ) : null}
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-portrait-wrap">
            <div className="hero-portrait-glow" aria-hidden="true" />
            <div className="hero-portrait-ring">
              <div className="hero-portrait-inner">
                <img
                  src={hero.profileImage}
                  alt={hero.profileImageAlt}
                  className="hero-portrait-img"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
