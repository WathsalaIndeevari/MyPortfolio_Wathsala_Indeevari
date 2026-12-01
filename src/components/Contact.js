import React, { useEffect, useState } from "react";
import portfolioData from "../data/portfolioData";
import {
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "./Icons";
import "../styles/Contact.css";

const socialIconMap = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
};

function Contact() {
  const { contact } = portfolioData;
  const [copied, setCopied] = useState(false);

  const primarySocials = (contact.socials || []).filter(
    (item) => item.id === "linkedin" || item.id === "github"
  );

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    if (!contact.email) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
        setCopied(true);
        return;
      }
    } catch {
      // Fallback below if Clipboard API is unavailable
    }

    const helper = document.createElement("textarea");
    helper.value = contact.email;
    helper.setAttribute("readonly", "");
    helper.style.position = "absolute";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.select();
    try {
      document.execCommand("copy");
      setCopied(true);
    } finally {
      document.body.removeChild(helper);
    }
  };

  const sanitizedPhoneHref = contact.phone
    ? `tel:${contact.phone.replace(/[^\d+]/g, "")}`
    : "";

  return (
    <section
      id="contact"
      className="section-shell reveal"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 id="contact-heading" className="section-title">
            Contact
          </h2>
        </div>

        <div className="contact-grid">
          <div className="glass-card contact-panel">
            <div>
              <p className="contact-intro">{contact.intro}</p>
              <p className="contact-note">
                Reach out directly via email, phone, or connect with me on
                LinkedIn and GitHub.
              </p>
            </div>

            {primarySocials.length > 0 && (
              <div className="contact-socials">
                {primarySocials.map((social, idx) => {
                  const IconComponent =
                    socialIconMap[social.id] || ExternalLinkIcon;
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`contact-social-link${
                        idx === 0 ? " contact-social-primary" : ""
                      }`}
                    >
                      <IconComponent size={18} />
                      <span>{social.label}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div className="contact-methods">
            {contact.email && (
              <div className="glass-card contact-method-card">
                <div className="contact-method-main">
                  <span className="contact-method-icon">
                    <MailIcon size={20} />
                  </span>
                  <div className="contact-method-text">
                    <span className="contact-method-label">Email</span>
                    <a
                      href={`mailto:${contact.email}`}
                      className="contact-method-value"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  className={`copy-btn${copied ? " is-copied" : ""}`}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            )}

            {contact.phone && (
              <div className="glass-card contact-method-card">
                <div className="contact-method-main">
                  <span className="contact-method-icon">
                    <PhoneIcon size={20} />
                  </span>
                  <div className="contact-method-text">
                    <span className="contact-method-label">Phone</span>
                    <a
                      href={sanitizedPhoneHref}
                      className="contact-method-value"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <span className="sr-only" aria-live="polite">
          {copied ? "Email address copied to clipboard." : ""}
        </span>
      </div>
    </section>
  );
}

export default Contact;
