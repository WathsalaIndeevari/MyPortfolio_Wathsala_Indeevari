import proPicIcon from "../assets/proPic.jpeg";
import project2Icon from "../assets/project2.png";

/**
 * Central portfolio content configuration.
 * Edit values here to update text, skills, projects, education, certifications,
 * awards, volunteering, contact links, or CV availability.
 */
const portfolioData = {
  siteMeta: {
    brandName: "Wathsala Indeevari",
    roleTitle: "Software Engineer Intern | Full-Stack Development Intern",
    copyrightOwner: "Wathsala Indeevari",
    repositoryUrl:
      "https://github.com/WathsalaIndeevari/MyPortfolio_Wathsala_Indeevari",
  },

  navigation: [
    { id: "about", label: "About", href: "#about" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "education", label: "Education", href: "#education" },
    { id: "achievements", label: "Awards & Certs", href: "#achievements" },
    { id: "volunteering", label: "Volunteering", href: "#volunteering" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],

  hero: {
    greeting: "Hello,",
    name: "I'm Wathsala Indeevari",
    role: "Software Engineer Intern | Full-Stack Development Intern",
    bio: "I am a BSc (Hons) Computing and Information Systems undergraduate at Sabaragamuwa University of Sri Lanka seeking Software Engineering and Full-Stack Development internship opportunities. Alongside building responsive web interfaces and full-stack applications, I have hands-on project experience applying Artificial Intelligence, Generative AI, Agentic AI (MCP), and Computer Vision to practical, user-focused software.",
    location: "Sri Lanka",
    profileImage: proPicIcon,
    profileImageAlt: "Wathsala Indeevari",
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
    interests: [
      "Reading",
      "Hiking",
      "Graphic Design",
      "Technology Exploration",
    ],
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
      icon: "code",
      items: ["React.js", "Vite", "HTML5", "CSS3", "Responsive UI Design"],
    },
    {
      id: "backend",
      title: "Backend Development & APIs",
      icon: "terminal",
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
      icon: "terminal",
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
      icon: "terminal",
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
      icon: "terminal",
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
      icon: "code",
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
      image: "",
      imageAlt: "Smart MCQ Checker project preview",
      techStack: ["Python", "OpenCV", "NumPy", "JSON", "CSV", "React"],
      repoUrl: "https://github.com/WathsalaIndeevari/SMART_MCQ_CHECKER",
      liveUrl: "",
    },
    {
      id: "hostel-accommodation-management",
      title: "Hostel Accommodation Management System",
      subtitle: "University Hostel Operations Platform",
      status: "Ongoing",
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
      image: "",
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
      status: "Group Capstone",
      projectType: "Group Project",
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
        "Implemented facial liveness detection (blink-based EAR analysis with Python, OpenCV, and MediaPipe) and developed the live-selfie and ID-upload React frontend.",
      image: "",
      imageAlt:
        "Blockchain-Enhanced AI Identity Verification System project preview",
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
      subtitle: "MCP-Based Multi-Agent Travel Planning Application",
      status: "Completed",
      projectType: "Generative AI Course Final Project",
      category: "Generative AI & Agentic AI",
      overview:
        "Multi-agent travel planning application built with FastMCP, LangGraph routing, and FastAPI SSE streaming.",
      description:
        "A completed Generative AI course final project implementing an agentic multi-agent travel planning application. Features a FastMCP server exposing six tools, a LangGraph workflow with intent routing and conditional execution, FastAPI Server-Sent Events (SSE) streaming, a Gradio interface, and deployment on Render.",
      features: [
        "FastMCP server providing six specialized travel-planning tools",
        "LangGraph workflow with intent routing and conditional execution",
        "FastAPI SSE streaming, Gradio interface, and Render deployment",
      ],
      contribution:
        "Developed the FastMCP tool server, LangGraph multi-agent workflow, streaming FastAPI backend, and Gradio interface.",
      image: "",
      imageAlt: "TripWeaver MCP-Based Multi-Agent Travel Planning Application preview",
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
      repoUrl: "",
      liveUrl: "",
    },
    {
      id: "bookwave",
      title: "BookWave",
      subtitle: "Responsive Online Bookstore Website",
      status: "Completed",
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
  ],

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
      title: "AI/ML Engineer",
      issuer: "SLIIT",
      category: "Certification",
      date: "",
      description: "",
      credentialUrl: "",
    },
  ],

  volunteering: [
    {
      id: "ieee-wie-susl",
      organization: "IEEE WIE, Sabaragamuwa University",
      role: "Design Team Member",
      period: "2025 – 2026",
      highlights: [
        "Graphic and visual design contributions for IEEE Women in Engineering initiatives.",
      ],
    },
    {
      id: "rotaract-susl",
      organization: "Rotaract Club of Sabaragamuwa University",
      role: "Member & PR / Content Contributor",
      period: "",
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
      period: "",
      highlights: [
        "Editorial and Mass Media Division",
        "Graphic Designing Division",
      ],
    },
  ],

  contact: {
    intro:
      "Open to Software Engineering and Full-Stack Development internship opportunities. Let’s connect and collaborate.",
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
