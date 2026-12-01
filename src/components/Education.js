import React from "react";
import portfolioData from "../data/portfolioData";
import { GraduationCapIcon } from "./Icons";
import "../styles/Education.css";

function Education() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="section-shell reveal"
      aria-labelledby="education-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Academic Background</span>
          <h2 id="education-heading" className="section-title">
            Education
          </h2>
          <p className="section-subtitle">
            Academic qualifications, coursework, and formal training.
          </p>
        </div>

        {education.length > 0 ? (
          <ol className="education-timeline">
            {education.map((item) => (
              <li key={item.id} className="education-item">
                <span className="education-marker" aria-hidden="true" />
                <article className="glass-card education-card">
                  <div className="education-top">
                    <h3 className="education-program">{item.program}</h3>
                    {item.period && (
                      <span className="education-period">{item.period}</span>
                    )}
                  </div>

                  <p className="education-institution">{item.institution}</p>
                  {item.field && (
                    <p className="education-field">{item.field}</p>
                  )}

                  {item.highlights?.length > 0 && (
                    <ul className="education-highlights">
                      {item.highlights.map((detail, idx) => (
                        <li key={idx}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            ))}
          </ol>
        ) : (
          <div className="glass-card section-empty-card">
            <span className="section-empty-icon">
              <GraduationCapIcon size={22} />
            </span>
            <p className="section-empty-text">
              Academic qualifications and timeline details will be added here
              soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Education;
