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
    expect(heroSection).toHaveAttribute("id", "hero");
    expect(
      within(heroSection).getByRole("heading", {
        level: 1,
        name: portfolioData.hero.name,
      })
    ).toBeInTheDocument();
    expect(within(heroSection).getByText(portfolioData.hero.role)).toBeInTheDocument();
    portfolioData.hero.introduction.forEach((paragraph) => {
      expect(within(heroSection).getByText(paragraph)).toBeInTheDocument();
    });
    expect(
      within(heroSection).getByRole("img", {
        name: portfolioData.hero.profileImageAlt,
      })
    ).toBeInTheDocument();
    expect(
      within(heroSection).getByRole("link", { name: /explore projects/i })
    ).toHaveAttribute("href", "#projects");
    expect(
      within(heroSection).getByRole("link", { name: /^contact$/i })
    ).toHaveAttribute("href", "#contact");
  });

  test("renders the distinct About description and compact profile highlights", () => {
    render(<App />);

    const aboutSection = screen.getByRole("region", { name: /^about$/i });
    expect(aboutSection).toHaveAttribute("id", "about");
    portfolioData.about.description.forEach((paragraph) => {
      expect(within(aboutSection).getByText(paragraph)).toBeInTheDocument();
    });

    const highlights = within(aboutSection).getByRole("group", {
      name: /profile highlights/i,
    });
    expect(within(highlights).getByText("Problem Solving · Adaptability · Teamwork")).toBeInTheDocument();
    expect(within(highlights).getByText("Sinhala · English")).toBeInTheDocument();
    expect(
      within(highlights).getByText("Reading · Hiking · Technology Exploration")
    ).toBeInTheDocument();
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
    ).toHaveAttribute("href", "#hero");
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

  test("renders volunteering organizations and their provided periods", () => {
    render(<App />);

    const volunteeringSection = screen.getByRole("region", {
      name: /^volunteering$/i,
    });
    expect(volunteeringSection).toHaveAttribute("id", "volunteering");
    portfolioData.volunteering.forEach((item) => {
      const organizationHeading = within(volunteeringSection).getByRole(
        "heading",
        {
          level: 3,
          name: item.organization,
        }
      );
      expect(organizationHeading).toBeInTheDocument();
      const itemCard = within(organizationHeading.closest("article"));
      expect(itemCard.getByText(item.role)).toBeInTheDocument();
      if (item.period) {
        expect(itemCard.getByText(item.period)).toBeInTheDocument();
      } else {
        expect(itemCard.queryByText(/202\d\s*[–-]/)).not.toBeInTheDocument();
      }
    });
  });

  test("renders the featured project and classified project cards", () => {
    render(<App />);

    const projectsSection = screen.getByRole("region", { name: /^projects$/i });
    expect(projectsSection).toHaveAttribute("id", "projects");
    expect(portfolioData.projects).toHaveLength(6);
    expect(projectsSection.querySelectorAll("article")).toHaveLength(6);

    portfolioData.projects.forEach((project) => {
      const projectHeading = within(projectsSection).getByRole("heading", {
        level: 3,
        name: project.title,
      });
      const projectCard = projectHeading.closest("article");
      expect(projectCard).not.toBeNull();
      const projectCardQueries = within(projectCard);
      const projectMetadata = within(
        projectCard.querySelector(".project-metadata")
      );

      expect(projectMetadata.getByText(project.status)).toBeInTheDocument();
      expect(
        projectMetadata.getByText(project.classification)
      ).toBeInTheDocument();
      expect(projectMetadata.getByText(project.category)).toBeInTheDocument();
      expect(projectCard.textContent).toContain(
        project.overview || project.description
      );
      if (project.classification === "Group Project") {
        expect(projectCard.textContent).toContain("My Contribution:");
        expect(projectCard.textContent).toContain(project.contribution);
      } else {
        expect(projectCard.textContent).not.toContain("My Contribution:");
        expect(projectCard.textContent).not.toContain("My Role:");
      }

      if (project.image) {
        const projectImage = projectCardQueries.getByRole("img", {
          name: project.imageAlt || `${project.title} screenshot`,
        });
        expect(projectImage).toBeInTheDocument();
        expect(projectImage).toHaveAttribute("src", project.image);
        expect(projectImage.getAttribute("src")).not.toBe("");
      } else {
        expect(projectCardQueries.queryByRole("img")).not.toBeInTheDocument();
      }

      expect(
        projectCardQueries.getByRole("list", {
          name: `${project.title} technologies`,
        })
      ).toBeInTheDocument();

      if (project.repoUrl) {
        expect(
          projectCardQueries.getByRole("link", { name: /source code/i })
        ).toHaveAttribute("href", project.repoUrl);
      }
      if (project.liveUrl) {
        expect(
          projectCardQueries.getByRole("link", { name: /live demo/i })
        ).toHaveAttribute("href", project.liveUrl);
      } else {
        expect(
          projectCardQueries.queryByRole("link", { name: /live demo/i })
        ).not.toBeInTheDocument();
      }

      if (project.whatIBuilt) {
        expect(
          projectCardQueries.getByRole("heading", {
            level: 4,
            name: "What I Built",
          })
        ).toBeInTheDocument();
        expect(projectCard.textContent).toContain(project.whatIBuilt);
      }
      if (project.futureScope?.length) {
        expect(
          projectCardQueries.getByRole("heading", {
            level: 4,
            name: "Future Scope (Not Implemented)",
          })
        ).toBeInTheDocument();
        project.futureScope.forEach((item) => {
          expect(projectCardQueries.getByText(item)).toBeInTheDocument();
        });
      }
      if (project.screenshots?.length) {
        const screenshotGallery = projectCardQueries.getByRole("group", {
          name: `${project.title} additional screenshots`,
        });
        project.screenshots.forEach((screenshot) => {
          const galleryImage = within(screenshotGallery).getByRole("img", {
            name: screenshot.imageAlt,
          });
          expect(galleryImage).toHaveAttribute("src", screenshot.image);
          expect(galleryImage.getAttribute("src")).not.toBe("");
          expect(
            within(screenshotGallery).getByText(screenshot.caption)
          ).toBeInTheDocument();
        });
      }

      fireEvent.click(projectCardQueries.getByText("Project details"));
      expect(
        projectCardQueries.getByText(project.description)
      ).toBeInTheDocument();
      project.techStack.forEach((technology) => {
        expect(projectCard.textContent).toContain(technology);
      });
      project.features.forEach((feature) => {
        expect(projectCardQueries.getByText(feature)).toBeInTheDocument();
      });
    });

    const featuredProject = portfolioData.projects.find(
      (project) => project.id === portfolioData.projectShowcase.featuredProjectId
    );
    expect(
      within(projectsSection).getByRole("heading", {
        level: 3,
        name: featuredProject.title,
      }).closest("article")
    ).toHaveClass("featured-project-card");
  });

  test("filters projects by category with a clear selected state", () => {
    render(<App />);

    const allProjectsButton = screen.getByRole("button", {
      name: "All Projects",
    });
    expect(allProjectsButton).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "Generative AI" }));
    expect(
      screen.getByRole("button", { name: "Generative AI" })
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("heading", { level: 3, name: "TripWeaver" })
    ).toBeInTheDocument();
    expect(screen.getByText(/only project in this category/i)).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", {
        level: 3,
        name: "Smart MCQ Checker",
      })
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Web Development" }));
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Hostel Accommodation Management System",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "BookWave" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { level: 3, name: "TripWeaver" })
    ).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "AI & Computer Vision" })
    );
    expect(
      screen.getByRole("heading", { level: 3, name: "Smart MCQ Checker" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Blockchain-Enhanced AI Identity Verification System",
      })
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Desktop Application Development",
      })
    );
    expect(
      screen.getByRole("button", {
        name: "Desktop Application Development",
      })
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Skills International Student Management System",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: /^projects$/i }).querySelectorAll("article")
    ).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: "All Projects" }));
    expect(
      screen.getByRole("region", { name: /^projects$/i }).querySelectorAll("article")
    ).toHaveLength(6);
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
      name: /^certifications & awards$/i,
    });
    expect(achievementsSection).toHaveAttribute("id", "achievements");
    expect(
      within(achievementsSection).getByRole("heading", {
        level: 2,
        name: "Certifications & Awards",
      })
    ).toBeInTheDocument();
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

    const contactSection = screen.getByRole("region", {
      name: /^let's connect$/i,
    });
    expect(contactSection).toHaveAttribute("id", "contact");
    expect(
      within(contactSection).getByText(portfolioData.contact.subheading)
    ).toBeInTheDocument();
    portfolioData.contact.description.forEach((paragraph) => {
      expect(within(contactSection).getByText(paragraph)).toBeInTheDocument();
    });
    expect(
      within(contactSection).getByRole("link", { name: /send me an email/i })
    ).toHaveAttribute("href", `mailto:${portfolioData.contact.email}`);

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

    ["LinkedIn", "GitHub", "Medium"].forEach((label) => {
      const social = portfolioData.contact.socials.find(
        (item) => item.label === label
      );
      expect(
        within(contactSection).getByRole("link", { name: label })
      ).toHaveAttribute("href", social.url);
    });
    expect(
      within(contactSection).queryByRole("link", { name: "Facebook" })
    ).not.toBeInTheDocument();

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
