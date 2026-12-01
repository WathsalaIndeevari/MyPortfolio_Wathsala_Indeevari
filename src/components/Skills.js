import React from "react";
import portfolioData from "../data/portfolioData";
import {
  BrainIcon,
  CodeIcon,
  DatabaseIcon,
  EyeIcon,
  LayersIcon,
  MonitorIcon,
  ServerIcon,
  WrenchIcon,
} from "./Icons";
import "../styles/Skills.css";

const categoryIcons = {
  code: CodeIcon,
  monitor: MonitorIcon,
  server: ServerIcon,
  brain: BrainIcon,
  eye: EyeIcon,
  database: DatabaseIcon,
  wrench: WrenchIcon,
  layers: LayersIcon,
};

function Skills() {
  const { skillCategories } = portfolioData;

  return (
    <section
      id="skills"
      className="section-shell reveal"
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technical Toolkit</span>
          <h2 id="skills-heading" className="section-title">
            Skills
          </h2>
          <p className="section-subtitle">
            Languages, frameworks, and tools spanning frontend and backend
            development, AI, computer vision, databases, and software
            engineering.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => {
            const IconComponent = categoryIcons[category.icon] || CodeIcon;
            return (
              <article
                key={category.id}
                className="glass-card skill-category-card"
              >
                <div className="skill-category-top">
                  <div className="skill-category-heading">
                    <span className="skill-icon-box">
                      <IconComponent size={20} />
                    </span>
                    <h3 className="skill-category-title">{category.title}</h3>
                  </div>
                  <span
                    className="skill-count"
                    aria-label={`${category.items.length} skills`}
                  >
                    {category.items.length}
                  </span>
                </div>

                <ul className="skill-list">
                  {category.items.map((skill) => (
                    <li key={skill} className="skill-item">
                      <span className="skill-dot" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
