import React, { useEffect, useState } from "react";
import portfolioData from "../data/portfolioData";
import { CloseIcon, MenuIcon } from "./Icons";
import "../styles/Header.css";

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function Header() {
  const { siteMeta, navigation } = portfolioData;
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState(navigation[0]?.id || "about");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const scrollMarker = window.scrollY + 130;
      let currentActive = navigation[0]?.id || "about";

      for (const item of navigation) {
        const sectionEl = document.getElementById(item.id);
        if (sectionEl && sectionEl.offsetTop <= scrollMarker) {
          currentActive = item.id;
        }
      }

      setActiveId(currentActive);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navigation]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 860) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("resize", handleResize);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
        <div className="container header-inner">
          <a
            href="#about"
            className="site-logo"
            onClick={() => handleLinkClick("about")}
          >
            <span className="logo-mark" aria-hidden="true">
              {getInitials(siteMeta.brandName)}
            </span>
            <span>{siteMeta.brandName}</span>
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`site-nav-link${
                  activeId === item.id ? " is-active" : ""
                }`}
                aria-current={activeId === item.id ? "location" : undefined}
                onClick={() => handleLinkClick(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <>
          <div
            className="mobile-backdrop"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="mobile-nav-drawer"
            className="mobile-drawer"
            aria-label="Mobile navigation"
          >
            <ul className="mobile-nav-list">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`mobile-nav-link${
                      activeId === item.id ? " is-active" : ""
                    }`}
                    aria-current={activeId === item.id ? "location" : undefined}
                    onClick={() => handleLinkClick(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </>
  );
}

export default Header;
