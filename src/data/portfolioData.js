import proPicIcon from "../assets/proPic.jpeg";
import project2Icon from "../assets/project2.png";
import smartMCQImage from "../assets/SmartMCQ Checker.png";
import tripWeaverImage from "../assets/TripWeaver.jpeg";
import identityVerificationImage from "../assets/IdentityVerificationSystem.jpeg";
import hostelManagementImage from "../assets/HostelAccommodation.jpeg";
import skillsInternationalWelcomeImage from "../assets/desktop1 (1).jpeg";
import skillsInternationalDashboardImage from "../assets/desktop1 (2).jpeg";
import skillsInternationalLoginImage from "../assets/desktop1 (3).jpeg";
/**
 * Central portfolio content configuration.
 * Edit values here to update text, skills, projects, education, certifications,
 * awards, volunteering, contact links, or CV availability.
 */
const portfolioData = {
  siteMeta: {
    brandName: "Wathsala Indeevari",
    roleTitle: "Computing Undergraduate | Software Engineering & AI Enthusiast",
    copyrightOwner: "Wathsala Indeevari",
    repositoryUrl:
      "https://github.com/WathsalaIndeevari/MyPortfolio_Wathsala_Indeevari",
  },

  navigation: [
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "education", label: "Education", href: "#education" },
    {
      id: "achievements",
      label: "Certifications & Awards",
      href: "#achievements",
    },
    { id: "volunteering", label: "Volunteering", href: "#volunteering" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],

  hero: {
    name: "Hi, I'm Wathsala Indeevari.",
    role: "Computing Undergraduate | Software Engineering & AI Enthusiast",
    introduction: [
      "I'm a BSc (Hons) Computing and Information Systems undergraduate at Sabaragamuwa University of Sri Lanka, passionate about building practical software solutions and exploring emerging technologies.",
      "My interests span full-stack development, Artificial Intelligence, Machine Learning, Generative AI, Agentic AI, and Computer Vision. Through individual and collaborative projects, I enjoy turning ideas into functional applications while continuously learning and experimenting with new technologies.",
      "Currently exploring opportunities in Software Engineering, Full-Stack Development, and AI-related fields.",
    ],
    profileImage: proPicIcon,
    profileImageAlt: "Wathsala Indeevari",
  },

  about: {
    description: [
      "I'm a curious and motivated Computing undergraduate who enjoys exploring how technology can solve real-world problems. I have a particular interest in software engineering and the intersection of Artificial Intelligence and application development.",
      "Through academic and personal projects, I've explored responsive web development, backend integration, computer vision, machine learning, and AI-powered applications. I'm especially interested in Generative AI and Agentic AI, and how emerging technologies can be transformed into useful software solutions.",
      "I value continuous learning, creative problem-solving, and collaboration. I'm always looking for opportunities to strengthen my technical skills, work on meaningful projects, and grow as a developer.",
    ],
  },

  profileHighlights: {
    softSkills: [
      "Problem Solving",
      "Adaptability",
      "Teamwork",
      "Time Management",
      "Communication",
    ],
    languages: ["Sinhala", "English"],
    interests: ["Reading", "Hiking", "Technology Exploration"],
  },

  /**
   * Set `enabled: true` and `filePath` (e.g., `${process.env.PUBLIC_URL}/Wathsala_Indeevari_CV.pdf`)
   * once a real CV PDF is placed inside the `public/` folder.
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
      id: "programming-languages",
      title: "Programming Languages",
      icon: "code",
      items: ["Python", "JavaScript", "Java", "C#"],
    },
    {
      id: "frontend",
      title: "Frontend Development",
      icon: "monitor",
      items: ["React.js", "Vite", "HTML5", "CSS3", "Responsive UI Design"],
    },
    {
      id: "backend",
      title: "Backend Development & APIs",
      icon: "server",
      items: [
        "Node.js",
        "Express.js",
        "Flask",
        "FastAPI",
        "REST APIs",
        "WebRTC",
        "Server-Sent Events (SSE)",
      ],
    },
    {
      id: "genai-agentic",
      title: "Generative AI & Agentic AI",
      icon: "brain",
      items: [
        "Generative AI",
        "Agentic AI",
        "Model Context Protocol (MCP)",
        "FastMCP",
        "LangGraph",
        "LangChain",
      ],
    },
    {
      id: "ai-computer-vision",
      title: "AI & Computer Vision",
      icon: "eye",
      items: [
        "Machine Learning",
        "Computer Vision",
        "OpenCV",
        "MediaPipe",
        "NumPy",
        "Facial Liveness Detection",
      ],
    },
    {
      id: "databases-cloud",
      title: "Databases & Cloud",
      icon: "database",
      items: [
        "SQL",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Cloud Firestore",
        "SQL Server (SSMS)",
        "Cloudinary",
        "Render",
      ],
    },
    {
      id: "tools-platforms",
      title: "Development Tools & Platforms",
      icon: "wrench",
      items: [
        "Git",
        "GitHub",
        "Postman",
        "Figma",
        "Visual Studio",
        "Gradio",
        "JIRA",
      ],
    },
    {
      id: "se-fundamentals",
      title: "Software Engineering Fundamentals",
      icon: "layers",
      items: [
        "Full-Stack Web Development",
        "UI/UX Prototyping",
        "JSON & CSV Data Handling",
        "Image Preprocessing Pipelines",
        "Version Control Workflows",
      ],
    },
  ],

  projects: [
    {
      id: "smart-mcq-checker",
      title: "Smart MCQ Checker",
      subtitle: "Computer Vision-Based MCQ Evaluation System",
      status: "Ongoing",
      classification: "Individual Project",
      filterCategory: "ai-computer-vision",
      projectType: "Individual Project",
      category: "Computer Vision & Full-Stack",
      overview:
        "Individual computer vision application for automated MCQ sheet scanning, bubble detection, and score calculation.",
      description:
        "An ongoing individual project automating multiple-choice question (MCQ) answer sheet evaluation. Implemented OpenCV image preprocessing, perspective correction, bubble detection, answer evaluation, and score calculation using Python, NumPy, JSON, and CSV, with a React web interface currently in development.",
      features: [
        "OpenCV image preprocessing and perspective correction",
        "Bubble detection and automated answer key evaluation",
        "Score calculation with JSON and CSV output",
      ],
      plannedFeatures: ["React-based web interface for sheet upload and reporting"],
      contribution:
        "Individually designed and implemented the computer vision preprocessing, bubble detection, and scoring pipeline, and developing the React frontend.",
      image: smartMCQImage,
      imageAlt:
        "Smart MCQ Checker workstation displaying answer-sheet detection and scoring results",
      techStack: ["Python", "OpenCV", "NumPy", "JSON", "CSV", "React"],
      repoUrl: "https://github.com/WathsalaIndeevari/SMART_MCQ_CHECKER",
      liveUrl: "",
    },
    {
      id: "hostel-accommodation-management",
      title: "Hostel Accommodation Management System",
      subtitle: "University Hostel Operations Platform",
      status: "Ongoing",
      classification: "Group Project",
      filterCategory: "web-development",
      projectType: "Group Project",
      category: "Full-Stack Web Development",
      overview:
        "Ongoing group project streamlining hostel applications, room allocation, payments, complaints, and maintenance workflows.",
      description:
        "An ongoing group project built to digitize hostel accommodation management across student applications, room allocation, payments, complaints, and maintenance requests. My contribution focuses on setting up the React and Vite frontend and building user interfaces for core hostel modules while backend integration is planned.",
      features: [
        "React and Vite frontend setup and routing structure",
        "Interfaces for applications, room allocation, payments, complaints, and maintenance requests",
      ],
      plannedFeatures: ["Backend API and database persistence integration"],
      contribution:
        "Set up the React/Vite frontend and developed interfaces for hostel-related workflows.",
      image: hostelManagementImage,
      imageAlt: "Hostel Accommodation Management System project preview",
      techStack: ["React", "Vite", "JavaScript"],
      repoUrl:
        "https://github.com/WathsalaIndeevari/Hostel_Accomodation_Management-system",
      liveUrl: "",
    },
    {
      id: "blockchain-ai-identity-verification",
      title: "Blockchain-Enhanced AI Identity Verification System",
      subtitle: "University Group Capstone Project",
      status: "Ongoing",
      classification: "Group Project",
      filterCategory: "ai-computer-vision",
      projectType: "University Group Capstone Project",
      category: "AI, Computer Vision & Frontend",
      overview:
        "University group capstone combining AI facial liveness verification with blockchain-backed verification records.",
      description:
        "A university group capstone project integrating AI-based identity verification with blockchain-backed verification records on Polygon. My main contributions focus on facial liveness detection using blink-based Eye Aspect Ratio (EAR) analysis with Python, OpenCV, and MediaPipe, as well as React and WebRTC frontend development for live selfie capture and ID upload.",
      features: [
        "Blink-based Eye Aspect Ratio (EAR) facial liveness detection",
        "Live selfie capture via WebRTC and ID document upload UI",
        "AI verification workflow integrated with blockchain-backed records",
      ],
      contribution:
        "Contributed facial liveness detection using blink-based EAR analysis and frontend development for live selfie capture and ID upload.",
      image: identityVerificationImage,
      imageAlt:
        "Identity verification system registration screen with account form and AI verification features",
      techStack: [
        "Python",
        "OpenCV",
        "MediaPipe",
        "React",
        "WebRTC",
        "Flask",
        "Node.js",
        "Firestore",
        "Cloudinary",
        "Polygon",
      ],
      repoUrl: "https://github.com/DARajapaksha/capstone-project",
      liveUrl: "",
    },
    {
      id: "tripweaver",
      title: "TripWeaver",
      subtitle: "MCP-Based Multi-Agent Travel Planner",
      status: "Completed",
      classification: "Individual Project",
      filterCategory: "generative-ai",
      projectType: "Generative AI Course Final Project",
      category: "Generative AI & Agentic AI",
      overview:
        "AI-powered travel planner for hotel and flight searches, travel questions, and mock bookings through specialized agents.",
      description:
        "TripWeaver is an AI-powered travel planning assistant built using FastAPI, LangGraph, Model Context Protocol (MCP), and Gradio. It understands travel requests, routes them to specialized AI agents, and supports hotel and flight searches, general travel questions, and mock bookings. The backend streams responses in real time using Server-Sent Events (SSE), while the Gradio frontend provides an interactive chat interface.",
      features: [
        "MCP server with six tools for structured travel-related operations",
        "LangGraph workflow with intent routing and specialized AI agents",
        "Hotel and flight search operations",
        "General travel question answering",
        "Mock booking functionality without real-world reservations",
        "Real-time response streaming using Server-Sent Events (SSE)",
        "Interactive Gradio chat interface",
        "Frontend and backend deployed on Render",
      ],
      contribution:
        "Developed the FastMCP tool server, LangGraph multi-agent workflow, streaming FastAPI backend, and Gradio interface.",
      image: tripWeaverImage,
      imageAlt:
        "TripWeaver travel-planning chat interface with hotel and flight search prompts",
      techStack: [
        "Python",
        "MCP",
        "FastMCP",
        "LangGraph",
        "LangChain",
        "FastAPI",
        "Gradio",
        "SSE",
        "Render",
      ],
      repoUrl:
        "https://github.com/WathsalaIndeevari/TripWeaver-MCP-Based_Multi-Agent_Travel_Planner",
      liveUrl:
        "https://tripweaver-mcp-based-multi-agent-travel-pltr.onrender.com",
    },
    {
      id: "bookwave",
      title: "BookWave",
      subtitle: "Responsive Online Bookstore Website",
      status: "Completed",
      classification: "Individual Project",
      filterCategory: "web-development",
      projectType: "Frontend & UI Design Project",
      category: "Frontend Development & UI Design",
      overview:
        "Responsive online bookstore web interface with categorized browsing, theme switching, and interactive cart and login modals.",
      description:
        "A completed responsive online bookstore website built using HTML5, CSS3, and JavaScript. Features categorized book listings, featured books, bestsellers, discount sections, dark and light theme modes, responsive navigation, and interactive cart and login interfaces.",
      features: [
        "Categorized listings, featured books, bestsellers, and discount sections",
        "Dark and light theme toggle with responsive navigation",
        "Interactive shopping cart and login modal interfaces",
      ],
      contribution: "Frontend development and responsive UI design.",
      image: project2Icon,
      imageAlt: "BookWave responsive online bookstore website screenshot",
      techStack: ["HTML5", "CSS3", "JavaScript"],
      repoUrl:
        "https://github.com/WathsalaIndeevari/Bookstore_website-BookWave",
      liveUrl: "",
    },
    {
      id: "skills-international-student-management",
      title: "Skills International Student Management System",
      subtitle: "Desktop Student Administration & Records Application",
      status: "Completed",
      classification: "Individual Project",
      filterCategory: "desktop-application-development",
      projectType: "Individual Project",
      category: "Desktop Application Development",
      overview:
        "A Windows desktop application developed to streamline student registration, records maintenance, and demographic statistics for Skills International School using C# Windows Forms and SQL Server.",
      description:
        "A Windows desktop application developed to modernize student information management at Skills International School. The system replaces manual record-keeping with a centralized graphical interface supporting administrator login, student record management, gender-based filtering, and demographic statistics backed by a relational SQL Server database.",
      whatIBuilt:
        "Designed and developed the complete Windows Forms user interface, relational database schema, and backend C# database connectivity across all application modules.",
      features: [
        "Welcome screen and administrator credential verification, followed by a centralized dashboard for navigating application modules.",
        "Add, update, and delete student profiles with personal, contact, parent or guardian, and NIC details, with form clearing and confirmation prompts.",
        "DataGridView student directory with dynamic All, Male, and Female filters.",
        "Dashboard statistics for total registered students and male/female enrollment counts.",
        "Parameterized SQL queries using SqlConnection and SqlCommand connected to the local SQL Server Student database.",
      ],
      futureScope: [
        "Course management",
        "Exam scoring",
        "Attendance tracking",
        "Class timetables",
      ],
      screenshots: [
        {
          image: skillsInternationalWelcomeImage,
          imageAlt:
            "Skills International Student Management System welcome screen with the school's branding and a Next button",
          caption: "Welcome screen",
        },
        {
          image: skillsInternationalLoginImage,
          imageAlt:
            "Skills International administrator login screen with username and password fields",
          caption: "Administrator login",
        },
      ],
      image: skillsInternationalDashboardImage,
      imageAlt:
        "Skills International student management dashboard with student registration, student list, statistics, and module navigation",
      techStack: [
        "C#",
        ".NET Framework",
        "Windows Forms",
        "Microsoft SQL Server",
        "SQL Server Management Studio (SSMS)",
        "ADO.NET (System.Data.SqlClient)",
        "Visual Studio 2022",
      ],
      repoUrl:
        "https://github.com/WathsalaIndeevari/SkillsInternational-Student-Management-System-desktop-application",
      liveUrl: "",
    },
  ],

  projectShowcase: {
    featuredProjectId: "tripweaver",
    filters: [
      { id: "all", label: "All Projects" },
      { id: "web-development", label: "Web Development" },
      { id: "ai-computer-vision", label: "AI & Computer Vision" },
      { id: "generative-ai", label: "Generative AI" },
      {
        id: "desktop-application-development",
        label: "Desktop Application Development",
      },
    ],
  },

  education: [
    {
      id: "sabaragamuwa-bsc",
      institution: "Sabaragamuwa University of Sri Lanka",
      program: "BSc (Hons) Computing and Information Systems",
      field: "",
      period: "2024 – Present",
      highlights: [],
    },
    {
      id: "esoft-diploma",
      institution: "ESOFT Metro Campus",
      program: "Level 3 Diploma in Information Technology",
      field: "Pearson Assured",
      period: "2023 – 2024",
      highlights: [],
    },
    {
      id: "pushpadana-college",
      institution: "Pushpadana Girls' College, Kandy",
      program: "Secondary Education (GCE A/L & GCE O/L)",
      field: "Physical Science Stream",
      period: "2013 – 2022",
      highlights: [
        "GCE Advanced Level – Physical Science Stream",
        "GCE Ordinary Level – 9 A passes",
      ],
    },
  ],

  achievements: [
    {
      id: "presidents-girl-guide-award",
      title: "President's Girl Guide Award",
      issuer: "Sri Lanka Girl Guide Association",
      category: "Award",
      date: "2021",
      description:
        "Sri Lanka's highest Girl Guide recognition, awarded for leadership, community service, and personal development.",
      credentialUrl: "",
    },
    {
      id: "stem-link-genai",
      title: "Generative AI Course Certificate",
      issuer: "STEM Link",
      category: "Certification",
      date: "",
      description: "",
      credentialUrl: "",
    },
    {
      id: "skyrek-aiml",
      title: "Artificial Intelligence and Machine Learning Course Certificate",
      issuer: "SKYREK Academy",
      category: "Certification",
      date: "",
      description: "",
      credentialUrl: "",
    },
    {
      id: "aws-cloud-101",
      title: "AWS Educate Introduction to Cloud 101",
      issuer: "AWS Educate",
      category: "Training Badge",
      date: "",
      description: "",
      credentialUrl: "",
    },
    {
      id: "aws-ml-foundations",
      title: "AWS Educate Machine Learning Foundations",
      issuer: "AWS Educate",
      category: "Training Badge",
      date: "",
      description: "",
      credentialUrl: "",
    },
    {
      id: "simplilearn-ai-agents",
      title: "AI Agents for Beginners",
      issuer: "Simplilearn",
      category: "Certification",
      date: "",
      description: "",
      credentialUrl: "",
    },
    {
      id: "simplilearn-jira",
      title: "Introduction to JIRA",
      issuer: "Simplilearn",
      category: "Certification",
      date: "",
      description: "",
      credentialUrl: "",
    },
    {
      id: "simplilearn-cyber-security",
      title: "Introduction to Cyber Security",
      issuer: "Simplilearn",
      category: "Certification",
      date: "",
      description: "",
      credentialUrl: "",
    },
    {
      id: "simplilearn-digital-marketing",
      title: "Introduction to Digital Marketing Fundamentals",
      issuer: "Simplilearn",
      category: "Certification",
      date: "",
      description: "",
      credentialUrl: "",
    },
    {
      id: "sliit-aiml-engineer",
      title: "AI/ML Engineer Program",
      issuer: "SLIIT",
      category: "Program",
      date: "",
      description: "",
      credentialUrl: "",
    },
  ],

  volunteering: [
    {
      id: "ieee-wie-susl",
      organization:
        "IEEE Women in Engineering (WIE) Affinity Group, Sabaragamuwa University of Sri Lanka",
      role: "Design Team Member",
      period: "2025 – Present",
      highlights: [
        "Created graphic and visual design materials for IEEE WIE initiatives.",
      ],
    },
    {
      id: "rotaract-susl",
      organization: "Rotaract Club of Sabaragamuwa University",
      role: "Member & PR / Content Contributor",
      period: "2025 – Present",
      highlights: [
        "Digital content creation",
        "SDG 6 initiative and SDG 1 volunteering",
        "Embrace Project PR and Outreach contributions",
      ],
    },
    {
      id: "leo-susl",
      organization: "LEO Club of Sabaragamuwa University",
      role: "Member",
      period: "",
      highlights: [
        "Club member participating in university and community service activities.",
      ],
    },
    {
      id: "sasnaka-sansada",
      organization: "Sasnaka Sansada Foundation",
      role: "Volunteer Contributor",
      period: "2026 – Present",
      highlights: [
        "Editorial and Mass Media Division",
        "Graphic Designing Division",
      ],
    },
  ],

  contact: {
    heading: "Let's Connect",
    subheading: "Have an opportunity or an interesting idea? Let's talk.",
    description: [
      "I'm open to Software Engineering, Full-Stack Development, and AI-related internship opportunities, as well as collaborations on meaningful technology projects.",
      "Feel free to reach out through email or connect with me on LinkedIn, GitHub, and Medium. I'd be happy to connect and exchange ideas.",
    ],
    email: "indeevaripg@gmail.com",
    phone: "+94 71 365 8316",
    socials: [
      {
        id: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/wathsala-indeevari-667100317/",
        primary: true,
      },
      {
        id: "github",
        label: "GitHub",
        url: "https://github.com/WathsalaIndeevari",
        primary: true,
      },
      {
        id: "medium",
        label: "Medium",
        url: "https://medium.com/@indeevaripgwui",
        primary: true,
      },
      {
        id: "facebook",
        label: "Facebook",
        url: "https://www.facebook.com/profile.php?id=61563047348908",
        primary: false,
      },
    ],
  },
};

export default portfolioData;
