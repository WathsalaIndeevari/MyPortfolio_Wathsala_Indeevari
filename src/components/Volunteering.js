import React from "react";
import portfolioData from "../data/portfolioData";
import "../styles/Volunteering.css";

function Volunteering() {
  const { volunteering } = portfolioData;

  return (
    <section
      id="volunteering"
      className="section-shell reveal"
      aria-labelledby="volunteering-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Community &amp; Service</span>
          <h2 id="volunteering-heading" className="section-title">
            Volunteering
          </h2>
          <p className="section-subtitle">
            Creative contributions and community involvement through university
            and service organizations.
          </p>
        </div>

        <div className="volunteering-grid">
          {volunteering.map((item) => (
            <article
              key={item.id}
              className="glass-card volunteering-card"
            >
              <div className="volunteering-card-heading">
                <h3 className="volunteering-organization">
                  {item.organization}
                </h3>
                {item.period && (
                  <span className="volunteering-period">{item.period}</span>
                )}
              </div>
              <p className="volunteering-role">{item.role}</p>
              {item.highlights?.length > 0 && (
                <ul className="volunteering-highlights">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Volunteering;
