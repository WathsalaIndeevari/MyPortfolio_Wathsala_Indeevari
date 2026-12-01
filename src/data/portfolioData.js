import proPicIcon from "../assets/proPic.jpeg";
import project1Icon from "../assets/Project1.jpeg";
import project2Icon from "../assets/project2.png";
import project3Icon from "../assets/project3.jpeg";

/**
 * Central portfolio content configuration.
 * Edit values here to update text, skills, projects, education, achievements,
 * contact links, or CV availability without modifying component code.
 */
const portfolioData = {
  siteMeta: {
    brandName: "Wathsala Indeevari",
    roleTitle: "Aspiring Software & Web Developer",
    copyrightOwner: "Wathsala Indeevari",
    repositoryUrl:
      "https://github.com/WathsalaIndeevari/MyPortfolio_Wathsala_Indeevari",
  },

  navigation: [
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "education", label: "Education", href: "#education" },
    { id: "achievements", label: "Achievements", href: "#achievements" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],

  hero: {
    greeting: "Hello,",
    name: "I'm Wathsala Indeevari",
    role: "Aspiring Software & Web Developer",
    bio: "I am a developer passionate about building modern, clean, and responsive web applications using React, JavaScript, and other web technologies. My goal is to continuously learn and grow while creating impactful projects.",
    location: "",
    profileImage: proPicIcon,
    profileImageAlt: "Wathsala Indeevari",
  },

  /**
   * Set `enabled: true` and `filePath` (e.g., `${process.env.PUBLIC_URL}/Wathsala_Indeevari_CV.pdf`)
   * once you place your real CV PDF inside the `public/` folder.
   * While `enabled` is false or `filePath` is empty, the CV download button remains hidden.
   */
  cv: {
    enabled: false,
    filePath: "",
    fileName: "Wathsala_Indeevari_CV.pdf",
    label: "Download CV",
  },

  skillCategories: [
    {
      id: "frontend",
      title: "Frontend Development",
      icon: "code",
      items: ["HTML", "CSS", "JavaScript", "React.js"],
    },
    {
      id: "backend",
      title: "Programming & Backend",
      icon: "terminal",
      items: ["Java", "Python", "C#"],
    },
    {
      id: "data-tools",
      title: "Databases & Tools",
      icon: "database",
      items: ["SQL", "SSMS", "Git & GitHub"],
    },
  ],

  projects: [
    {
      id: "portfolio-website",
      title: "Portfolio Website",
      description:
        "A personal portfolio showcasing my skills, projects, and contact information. Built with React and CSS for smooth transitions and animations.",
      image: project1Icon,
      imageAlt: "Portfolio Website",
      techStack: ["React", "CSS"],
      repoUrl: "",
      liveUrl: "",
    },
    {
      id: "bookstore-website",
      title: "Bookstore Website",
      description:
        "A fully responsive bookstore website developed using HTML, CSS, and JavaScript, with support for both dark and light modes. The site includes interactive book listings, category filtering, and a clean UI design that adapts to all devices for an enhanced user experience.",
      image: project2Icon,
      imageAlt: "Bookstore Website",
      techStack: ["HTML", "CSS", "JavaScript"],
      repoUrl: "",
      liveUrl: "",
    },
    {
      id: "desktop-app",
      title: "Desktop App",
      description:
        "A C# desktop application built in Visual Studio with SQL Server Management Studio (SSMS) as the backend database. The application supports CRUD (Create, Read, Update, Delete) operations, user-friendly forms, and efficient data management, demonstrating practical desktop software development skills.",
      image: project3Icon,
      imageAlt: "Desktop App",
      techStack: ["C#", "Visual Studio", "SSMS"],
      repoUrl: "",
      liveUrl: "",
    },
  ],

  /**
   * Add verified academic entries here using the shape:
   * {
   *   id: "unique-id",
   *   institution: "University / Institute Name",
   *   program: "Degree or Diploma Title",
   *   field: "Field of Study",
   *   period: "YYYY – YYYY",
   *   highlights: ["Optional detail"]
   * }
   */
  education: [],

  /**
   * Add verified achievements or certifications here using the shape:
   * {
   *   id: "unique-id",
   *   title: "Achievement or Certificate Title",
   *   issuer: "Issuing Organization or Event",
   *   date: "YYYY or Month YYYY",
   *   description: "Short factual summary",
   *   credentialUrl: ""
   * }
   */
  achievements: [],

  contact: {
    intro:
      "Have a project in mind? Let’s collaborate and create something amazing.",
    email: "indeevaripg@gmail.com",
    phone: "+94 71 365 8316",
    socials: [
      {
        id: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/wathsala-indeevari-667100317/",
      },
      {
        id: "github",
        label: "GitHub",
        url: "https://github.com/WathsalaIndeevari",
      },
      {
        id: "facebook",
        label: "Facebook",
        url: "https://www.facebook.com/profile.php?id=61563047348908",
      },
    ],
  },
};

export default portfolioData;
