import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaReact, FaNodeJs, FaDatabase, FaCode, FaHtml5, FaCss3Alt, FaWordpress, FaFigma } from 'react-icons/fa'; // Example icons
import { SiExpress, SiMongodb, SiFirebase, SiTailwindcss, SiJavascript, SiTypescript, SiCplusplus, SiPython, SiPostman, SiRender } from 'react-icons/si'; // More specific tech icons

export const personalInfo = {
  name: "Harsh Vyas",
  title: "Final-year B.Tech (Electrical) — Full Stack Developer",
  email: "harshvyas98397916@gmail.com",
  phone: "+91 7355118811",
  location: "Jhansi, Uttar Pradesh, India",
  linkedin: "https://linkedin.com/in/harsh-vyas-22abc",
  github: "https://github.com/harshvyas-22",
  leetcode: "https://leetcode.com/u/harsh_vyas_2003/",
  resumeLink: "https://drive.google.com/file/d/1oOo-zKSZZoMhksYdsJN2LWB_71urBsU-/view?usp=drive_link",
  bio: "Final-year B.Tech (Electrical Engineering) student at NIT Manipur with strong problem-solving skills and a solid foundation in C, C++, Data Structures, Algorithms, and Operating Systems. Experienced in building performant MERN applications and contributing in Agile teams.",
  shortBio: "I build reliable full-stack web applications." // For Hero section
};

export const education = [
  {
    institution: "National Institute of Technology, Manipur",
    degree: "B.Tech in Electrical Engineering",
    duration: "Aug 2022 – May 2026",
    score: "",
  },
  {
    institution: "Rani Laxmi Bai Public School",
    degree: "12th (Higher Secondary)",
    duration: "Completed May 2021",
    score: "",
  },
];

export const projects = [
  
  {
    title: "TalentFlow",
    tech: ["React.js", "IndexDB","React-Query", "Dexie","MSW", "Tailwind CSS"],
    description: "End-to-end recruitment platform with role-based dashboards, resume parsing, candidate management, and integrations for importing profiles from GitHub/LinkedIn.",
    date: "2025",
    githubLink: "https://github.com/harshvyas-22/talentflow-main",
    liveLink: "https://talentflow-main.onrender.com/",
    category: "Full Stack / Recruitment",
    icon: <FaReact size={24} className="text-accent-1" />
  },
  {
    title: "InfoDraft — Real-Time Collaborative Tool",
    tech: ["React.js", "Node.js", "Express.js", "Socket.IO", "MongoDB", "Tailwind CSS"],
    description: "Real-time collaborative editor with low-latency drawing and document syncing, session security, and MongoDB persistence — supports multi-user editing and export features.",
    date: "2024",
    githubLink: "https://github.com/harshvyas-22/infodraft",
    liveLink: "https://infodraft.vercel.app/",
    category: "Real-time / Collaboration",
    icon: <FaReact size={24} className="text-accent-1" />
  },
  {
    title: "eKart — Full Stack E-commerce",
    tech: ["Node.js", "Express.js", "React.js", "Zustand", "MongoDB", "Tailwind CSS"],
    description: "Secure full-stack e-commerce platform with authentication, product management, real-time cart sync, and optimized DB/state for responsive shopping experiences.",
    date: "2024",
    githubLink: "https://github.com/harshvyas-22/ekart",
    liveLink: "https://ekart-3.onrender.com/",
    category: "E-commerce",
    icon: <FaDatabase size={24} className="text-accent-1" />
  }
];

export const experience = [
  {
    role: "Web Developer Intern",
    organization: "Pentair",
    duration: "Jun 2024 – Aug 2024",
    points: [
      "Developed full-stack MERN applications focusing on performance and scalability.",
      "Integrated interactive maps using Leaflet.js and GeoJSON for data visualization.",
      "Built responsive UI components with TailwindCSS and implemented unit tests with Vitest and Jest, improving reliability.",
      "Collaborated in Agile teams on feature development and code reviews."
    ]
    ,
    certificateLink: "https://drive.google.com/file/d/1xlf0ign0q7IxMrKbmgY9QP16Sm1X4grz/view?usp=sharing"
  },
  {
    role: "IT Intern",
    organization: "Toriox Lead",
    duration: "Sep 2023 – Nov 2023",
    points: [
      "Modularized React components to improve frontend reliability and reduce complexity.",
      "Revamped UI designs to boost user satisfaction and reduced delivery cycles by collaborating cross-functionally.",
      "Contributed to GitHub repositories by resolving issues and improving stability."
    ]
    ,
    certificateLink: "https://drive.google.com/file/d/1_E1tTxUiT4lUp7UN6tdSCCJLyGoLrHwF/view?usp=sharing"
  }
];

export const achievements = [
  {
    title: "Winner — Waste Reduction Hackathon",
    detail: "Designed a sustainability-focused system with 200+ unique users in first 2 weeks.",
    certificateLink: "https://drive.google.com/file/d/1G_gAmN59QMFDympMGybufQPxtL7Tz5NH/view?usp=sharing"
  },
  {
    title: "Winner — Hackventure Hackathon",
    detail: "Developed a support chatbot handling 100+ conversation flows, reducing response time by 30%.",
    certificateLink: "https://drive.google.com/file/d/1fzxgGLugkSQXH1qCuNCuSH4li2ZSsvt9/view?usp=sharing"
  },
  {
    title: "Hacktoberfest Contributor",
    detail: "Contributed 11+ merged pull requests to open-source repositories.",
    certificateLink: "https://drive.google.com/file/d/1mHvaBcIET4-1hGo5gEHNLYJ0yZg5knHi/view?usp=sharing"
  },
   {
    title: "LeetCode — Problem Solving",
    detail: "Solved 600+ problems with a 1700+ rating (LeetCode)."
  }
];

export const skills = {
  languages: [
    { name: "C", icon: <SiCplusplus /> },
    { name: "C++", icon: <SiCplusplus /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "HTML5", icon: <FaHtml5 /> },
    { name: "CSS3", icon: <FaCss3Alt /> },
    { name: "SQL", icon: <FaDatabase /> },
  ],
  frameworksAndLibraries: [
    { name: "React.js", icon: <FaReact /> },
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Express.js", icon: <SiExpress /> },
    { name: "Redux / Zustand", icon: <FaReact /> },
    { name: "jQuery", icon: <FaCode /> },
    { name: "Bootstrap", icon: <FaCss3Alt /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> }, // You are using it!
  ],
  toolsAndPlatforms: [
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "MySQL", icon: <FaDatabase /> },
    { name: "Git & GitHub", icon: <FaGithub /> },
    { name: "Postman", icon: <SiPostman /> },
    { name: "Render", icon: <SiRender /> },
    { name: "RESTful APIs", icon: <FaCode /> },
    { name: "Responsive UI/UX", icon: <FaCode /> },
    { name: "Testing (Vitest, Jest)", icon: <FaCode /> },
  ],
  coreCompetencies: [
    "Operating Systems",
    "OOPs",
    "DBMS",
    "Data Structures & Algorithms",
    "Problem Solving",
    "Agile Methodologies"
  ]
};

export const leadershipAndInvolvement = [
  {
    role: "Class Representative",
    organization: "NIT Manipur",
    duration: "Sep 2023 – Present",
    points: [
      "Represented class in academic and administrative matters.",
      "Coordinated events and communication between students and faculty."
    ],
    certificateLink: "",
  },
  {
    role: "IEEE Student Branch Secretary",
    organization: "NIT Manipur",
    duration: "Apr 2023 –  Apr 2024",
    points: [
      "Organized technical events and volunteering activities.",
      "Awarded 'Best Student Volunteer' at ICIDeA 2023 for technical contributions and teamwork."
    ],
    certificateLink: "",
  },
];

export const socialLinks = {
  linkedin: { url: personalInfo.linkedin || "", icon: <FaLinkedin size={24} /> },
  github: { url: personalInfo.github || "", icon: <FaGithub size={24} /> },
  email: { url: `mailto:${personalInfo.email}`, icon: <FaEnvelope size={24} /> },
  phone: { url: `tel:${personalInfo.phone}`, icon: <FaPhone size={24} /> },
};