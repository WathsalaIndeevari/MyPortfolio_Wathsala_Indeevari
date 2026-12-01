import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import portfolioData from "./data/portfolioData";

describe("Portfolio App", () => {
  test("renders the main portfolio layout, landmarks, and hero section", () => {
    render(<App />);

    expect(
      screen.getByRole("link", { name: /skip to main content/i })
    ).toHaveAttribute("href", "#main-content");
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    const heroSection = screen.getByRole("region", {
      name: portfolioData.hero.name,
    });
    expect(heroSection).toHaveAttribute("id", "about");
    expect(
      within(heroSection).getByRole("heading", {
        level: 1,
        name: portfolioData.hero.name,
      })
    ).toBeInTheDocument();
    expect(
      within(heroSection).getByText(portfolioData.hero.role)
    ).toBeInTheDocument();
    expect(
      within(heroSection).getByRole("img", {
        name: portfolioData.hero.profileImageAlt,
      })
    ).toBeInTheDocument();
    expect(
      within(heroSection).getByRole("link", { name: /view projects/i })
    ).toHaveAttribute("href", "#projects");
    expect(
      within(heroSection).getByRole("link", { name: /hire me/i })
    ).toHaveAttribute("href", "#contact");
  });

  test("renders primary and footer navigation links for all portfolio sections", () => {
    render(<App />);

    const primaryNav = screen.getByRole("navigation", {
      name: /primary navigation/i,
    });
    const footerNav = screen.getByRole("navigation", {
      name: /footer navigation/i,
    });

    portfolioData.navigation.forEach(({ label, href }) => {
      expect(
        within(primaryNav).getByRole("link", { name: label })
      ).toHaveAttribute("href", href);
      expect(
        within(footerNav).getByRole("link", { name: label })
      ).toHaveAttribute("href", href);
    });

    expect(
      screen.getByRole("link", { name: /back to top/i })
    ).toHaveAttribute("href", "#about");
  });

  test("toggles the mobile navigation drawer and closes it on link click or Escape", () => {
    render(<App />);

    const toggleButton = screen.getByRole("button", {
      name: /open navigation menu/i,
    });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("navigation", { name: /mobile navigation/i })
    ).not.toBeInTheDocument();

    fireEvent.click(toggleButton);

    expect(toggleButton).toHaveAttribute("aria-expanded", "true");
    expect(toggleButton).toHaveAccessibleName(/close navigation menu/i);

    const mobileNav = screen.getByRole("navigation", {
      name: /mobile navigation/i,
    });
    portfolioData.navigation.forEach(({ label, href }) => {
      expect(
        within(mobileNav).getByRole("link", { name: label })
      ).toHaveAttribute("href", href);
    });

    fireEvent.click(within(mobileNav).getByRole("link", { name: "Projects" }));
    expect(
      screen.queryByRole("navigation", { name: /mobile navigation/i })
    ).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /open navigation menu/i })
    );
    expect(
      screen.getByRole("navigation", { name: /mobile navigation/i })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByRole("navigation", { name: /mobile navigation/i })
    ).not.toBeInTheDocument();
  });

  test("renders the Skills section with all skill categories and items", () => {
    render(<App />);

    const skillsSection = screen.getByRole("region", { name: /^skills$/i });
    expect(skillsSection).toHaveAttribute("id", "skills");

    portfolioData.skillCategories.forEach((category) => {
      expect(
        within(skillsSection).getByRole("heading", {
          level: 3,
          name: category.title,
        })
      ).toBeInTheDocument();

      category.items.forEach((skill) => {
        expect(within(skillsSection).getByText(skill)).toBeInTheDocument();
      });
    });
  });

  test("renders the Projects section with project cards and tech stacks", () => {
    render(<App />);

    const projectsSection = screen.getByRole("region", { name: /^projects$/i });
    expect(projectsSection).toHaveAttribute("id", "projects");

    portfolioData.projects.forEach((project) => {
      expect(
        within(projectsSection).getByRole("heading", {
          level: 3,
          name: project.title,
        })
      ).toBeInTheDocument();
      expect(
        within(projectsSection).getByText(project.description)
      ).toBeInTheDocument();
      expect(
        within(projectsSection).getByRole("img", {
          name: project.imageAlt || project.title,
        })
      ).toBeInTheDocument();

      const techList = within(projectsSection).getByRole("list", {
        name: `${project.title} technologies`,
      });
      project.techStack.forEach((tech) => {
        expect(within(techList).getByText(tech)).toBeInTheDocument();
      });
    });
  });

  test("renders the Education and Achievements sections", () => {
    render(<App />);

    const educationSection = screen.getByRole("region", {
      name: /^education$/i,
    });
    expect(educationSection).toHaveAttribute("id", "education");
    if (portfolioData.education.length > 0) {
      portfolioData.education.forEach((item) => {
        expect(
          within(educationSection).getByRole("heading", {
            level: 3,
            name: item.program,
          })
        ).toBeInTheDocument();
      });
    } else {
      expect(
        within(educationSection).getByText(
          /academic qualifications and timeline details will be added here soon\./i
        )
      ).toBeInTheDocument();
    }

    const achievementsSection = screen.getByRole("region", {
      name: /^achievements$/i,
    });
    expect(achievementsSection).toHaveAttribute("id", "achievements");
    if (portfolioData.achievements.length > 0) {
      portfolioData.achievements.forEach((item) => {
        expect(
          within(achievementsSection).getByRole("heading", {
            level: 3,
            name: item.title,
          })
        ).toBeInTheDocument();
      });
    } else {
      expect(
        within(achievementsSection).getByText(
          /certifications, competition highlights, and university activities will be added here soon\./i
        )
      ).toBeInTheDocument();
    }
  });

  test("renders the Contact section and footer social links", () => {
    render(<App />);

    const contactSection = screen.getByRole("region", { name: /^contact$/i });
    expect(contactSection).toHaveAttribute("id", "contact");
    expect(
      within(contactSection).getByText(portfolioData.contact.intro)
    ).toBeInTheDocument();

    expect(
      within(contactSection).getByRole("link", {
        name: portfolioData.contact.email,
      })
    ).toHaveAttribute("href", `mailto:${portfolioData.contact.email}`);

    expect(
      within(contactSection).getByRole("link", {
        name: portfolioData.contact.phone,
      })
    ).toHaveAttribute(
      "href",
      `tel:${portfolioData.contact.phone.replace(/[^\d+]/g, "")}`
    );

    expect(
      within(contactSection).getByRole("button", {
        name: /copy email address/i,
      })
    ).toBeInTheDocument();

    ["LinkedIn", "GitHub"].forEach((label) => {
      const social = portfolioData.contact.socials.find(
        (item) => item.label === label
      );
      expect(
        within(contactSection).getByRole("link", { name: label })
      ).toHaveAttribute("href", social.url);
    });

    const footer = screen.getByRole("contentinfo");
    portfolioData.contact.socials.forEach((social) => {
      expect(
        within(footer).getByRole("link", { name: social.label })
      ).toHaveAttribute("href", social.url);
    });
    expect(
      within(footer).getByText(
        new RegExp(`${new Date().getFullYear()} ${portfolioData.siteMeta.copyrightOwner}`)
      )
    ).toBeInTheDocument();
  });
});
