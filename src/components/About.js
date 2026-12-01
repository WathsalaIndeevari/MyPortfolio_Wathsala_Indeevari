import React from "react";
import portfolioData from "../data/portfolioData";
import "../styles/About.css";

function About() {
  const { about, profileHighlights } = portfolioData;
  const highlightGroups = [
    { label: "Strengths", items: profileHighlights.softSkills.slice(0, 3) },
    { label: "Languages", items: profileHighlights.languages },
    { label: "Interests", items: profileHighlights.interests },
  ];

  return (
    <section
      id="about"
      className="section-shell reveal about-section"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Beyond the Code</span>
          <h2 id="about-heading" className="section-title">
            About
          </h2>
        </div>

        <div className="about-content">
          <div className="about-copy">
            {about.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div
            className="profile-highlights"
            role="group"
            aria-label="Profile highlights"
          >
            {highlightGroups.map(({ label, items }) => (
              <div className="profile-highlight" key={label}>
                <h3>{label}</h3>
                <p>{items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
