import React from "react";
import portfolioData from "../data/portfolioData";
import {
  ArrowUpIcon,
  ExternalLinkIcon,
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
  MediumIcon,
} from "./Icons";
import "../styles/Footer.css";

const socialIcons = {
  facebook: FacebookIcon,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  medium: MediumIcon,
};

function Footer() {
  const { siteMeta, navigation, contact } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div>
            <p className="footer-brand-name">{siteMeta.brandName}</p>
            <p className="footer-brand-role">{siteMeta.roleTitle}</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.map((item) => (
              <a key={item.id} href={item.href} className="footer-nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials" aria-label="Social links">
            {(contact.socials || []).map((social) => {
              const IconComponent =
                socialIcons[social.id] || ExternalLinkIcon;
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label={social.label}
                  title={social.label}
                >
                  <IconComponent size={18} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} {siteMeta.copyrightOwner}. All rights reserved.
          </p>
          <a href="#hero" className="footer-top-link">
            <span>Back to top</span>
            <ArrowUpIcon size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
