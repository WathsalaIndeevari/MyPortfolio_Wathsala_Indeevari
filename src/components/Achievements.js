import React from "react";
import portfolioData from "../data/portfolioData";
import { AwardIcon, ExternalLinkIcon } from "./Icons";
import "../styles/Achievements.css";

function Achievements() {
  const { achievements } = portfolioData;

  return (
    <section
      id="achievements"
      className="section-shell reveal"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Milestones &amp; Recognition</span>
          <h2 id="achievements-heading" className="section-title">
            Certifications &amp; Awards
          </h2>
          <p className="section-subtitle">
            Certifications, competitions, university activities, and key
            milestones.
          </p>
        </div>

        {achievements.length > 0 ? (
          <div className="achievements-grid">
            {achievements.map((item) => (
              <article key={item.id} className="glass-card achievement-card">
                <div className="achievement-header">
                  <span className="achievement-icon-box">
                    <AwardIcon size={20} />
                  </span>
                  <div className="achievement-meta">
                    {item.category && (
                      <span className="tag">{item.category}</span>
                    )}
                    {item.date && (
                      <span className="achievement-date">{item.date}</span>
                    )}
                  </div>
                </div>

                <h3 className="achievement-title">{item.title}</h3>
                {item.issuer && (
                  <p className="achievement-issuer">{item.issuer}</p>
                )}
                {item.description && (
                  <p className="achievement-description">{item.description}</p>
                )}

                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="achievement-link"
                  >
                    <span>View Credential</span>
                    <ExternalLinkIcon size={14} />
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="glass-card section-empty-card">
            <span className="section-empty-icon">
              <AwardIcon size={22} />
            </span>
            <p className="section-empty-text">
              Certifications, competition highlights, and university activities
              will be added here soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Achievements;
