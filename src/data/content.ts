/**
 * ALL PORTFOLIO CONTENT LIVES HERE.
 * Edit this file to update text, skills, projects, links, photo and CV.
 * Fields marked PLACEHOLDER are empty on purpose: buttons only appear when a real link is filled in.
 */

export type ProjectStatus = "completed" | "in-development" | "concept" | "portfolio" | "placeholder";
export type ProjectCategory = "AI" | "Web" | "Productivity";

export interface Project {
  id: string;
  title: string;
  summary: string;
  overview: string;
  features: string[];
  technologies: string[];
  status: ProjectStatus;
  statusLabel: string;
  category: ProjectCategory;
  /** Which illustrated preview to draw. */
  preview: "assistant" | "study" | "document" | "portfolio" | "tasks" | "custom";
  /** PLACEHOLDER: add real URLs only when they exist. */
  links: { project?: string; github?: string; demo?: string };
}

export const profile = {
  name: "Hammad Jameel",
  firstName: "Hammad",
  role: "Software Developer | AI Enthusiast | Creative Problem Solver",
  greeting: "HEY, I'M HAMMAD JAMEEL",
  headline: "Building Digital Experiences Through Code & Intelligence.",
  intro:
    "I explore the intersection of software engineering, modern web technologies, and artificial intelligence to create thoughtful digital experiences and intelligent applications.",
  photo: "/profile.jpg",
  photoAlt: "Portrait of Hammad Jameel",
  /** PLACEHOLDER: put your CV in /public (e.g. /public/Hammad_Jameel_CV.pdf) and set "/Hammad_Jameel_CV.pdf". Empty hides the button. */
  cv: "",
};

export const links = {
  email: "gujjarhammad0145@gmail.com",
  linkedin: "https://www.linkedin.com/in/hammad-jameel-6a13643b7/",
  github: "https://github.com/hammadgujjar0145-eng/web-basics",
  instagram: "https://www.instagram.com/ch__hammad_gujjar/",
};

export const about = {
  title: "About me",
  paragraphs: [
    "I'm a software development enthusiast focused on building modern web experiences, intelligent applications, and practical digital solutions.",
    "My interests span frontend engineering, backend development, artificial intelligence, and emerging technologies. I enjoy exploring new tools, turning ideas into functional applications, and continuously improving the way software is designed, developed, and experienced.",
  ],
  focus: [
    { label: "Frontend engineering", note: "React, TypeScript and responsive interfaces" },
    { label: "Backend development", note: "Node.js, REST APIs and Firebase" },
    { label: "Applied AI", note: "Speech, translation and generative AI integration" },
  ],
};

export interface SkillGroup {
  id: string;
  title: string;
  icon: "code" | "layout" | "server" | "brain" | "wrench" | "blocks";
  blurb: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming languages",
    icon: "code",
    blurb: "The languages I write and read most.",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "C", "C++", "SQL"],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "layout",
    blurb: "Interfaces that are responsive and accessible.",
    skills: ["HTML5", "CSS3", "React", "Next.js", "Tailwind CSS", "Responsive Web Design", "Framer Motion"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "server",
    blurb: "Server logic, data and sign-in.",
    skills: ["Node.js", "Express.js", "REST APIs", "Firebase", "Authentication", "Database Integration"],
  },
  {
    id: "ai",
    title: "AI & intelligent systems",
    icon: "brain",
    blurb: "Adding language and voice features to apps.",
    skills: [
      "Artificial Intelligence",
      "Generative AI Integration",
      "AI API Integration",
      "Natural Language Processing Fundamentals",
      "Speech Recognition Integration",
      "Text-to-Speech Integration",
      "Multilingual Translation",
      "Prompt Engineering",
    ],
  },
  {
    id: "tools",
    title: "Tools & development",
    icon: "wrench",
    blurb: "Everyday tooling and automation.",
    skills: ["Git", "GitHub", "VS Code", "Firebase", "CI/CD Fundamentals", "GitHub Actions"],
  },
  {
    id: "engineering",
    title: "Software engineering",
    icon: "blocks",
    blurb: "The foundations behind clean software.",
    skills: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Software Design",
      "UML",
      "Agile Fundamentals",
      "Software Testing Fundamentals",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "ai-multilingual-assistant",
    title: "AI Multilingual Assistant",
    summary:
      "Speech input, speech-to-text, multilingual translation, AI conversation, text scanning and voice-based search in one app.",
    overview:
      "An intelligent application that combines speech input, speech-to-text, multilingual translation, AI conversation, text scanning, and voice-based search. It is a concept under active development; features are being built step by step.",
    features: [
      "Speech input and speech-to-text",
      "Multilingual translation",
      "AI conversation",
      "Text scanning",
      "Voice-based search",
    ],
    technologies: ["React", "TypeScript", "AI APIs", "Firebase", "Speech APIs"],
    status: "in-development",
    statusLabel: "Concept / In development",
    category: "AI",
    preview: "assistant",
    links: {},
  },
  {
    id: "ai-study-assistant",
    title: "AI Study Assistant",
    summary: "A learning assistant concept that helps people interact with educational content and get clear explanations.",
    overview:
      "An AI-powered learning assistant concept designed to help users interact with educational content and receive intelligent explanations.",
    features: ["Ask questions about learning material", "Step-by-step explanations", "Simple, focused chat interface"],
    technologies: ["React", "TypeScript", "AI APIs"],
    status: "concept",
    statusLabel: "Planned / In development",
    category: "AI",
    preview: "study",
    links: {},
  },
  {
    id: "ai-document-reader",
    title: "AI Document Reader",
    summary: "Document text extraction, summaries and conversational assistance.",
    overview:
      "An intelligent document interaction concept involving document text extraction, summaries, and conversational assistance.",
    features: ["Document text extraction", "Summaries", "Conversational assistance over a document"],
    technologies: ["React", "TypeScript", "AI APIs"],
    status: "concept",
    statusLabel: "Planned / In development",
    category: "AI",
    preview: "document",
    links: {},
  },
  {
    id: "personal-portfolio",
    title: "Personal Portfolio",
    summary: "An interactive developer portfolio with responsive UI, animation and 3D elements.",
    overview:
      "A premium interactive developer portfolio demonstrating responsive UI design, animation, and modern web technologies. You are looking at it.",
    features: ["Responsive layout", "Lazy-loaded 3D scene", "Reduced-motion support", "Centralized editable content"],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "React Three Fiber", "Framer Motion"],
    status: "portfolio",
    statusLabel: "Portfolio project",
    category: "Web",
    preview: "portfolio",
    links: {},
  },
  {
    id: "task-management-app",
    title: "Task Management Application",
    summary: "Task organization, status management and a clean dashboard.",
    overview:
      "A productivity application concept featuring task organization, status management, and a clean dashboard interface. Currently a placeholder.",
    features: ["Task lists and statuses", "Dashboard overview", "Simple, clean interface"],
    technologies: ["React", "TypeScript", "Firebase"],
    status: "placeholder",
    statusLabel: "In development / Placeholder",
    category: "Productivity",
    preview: "tasks",
    links: {},
  },
  {
    id: "modern-web-application",
    title: "Modern Web Application",
    summary: "A customizable card for another web application.",
    overview: "PLACEHOLDER: replace this card with a real project by editing src/data/content.ts.",
    features: ["Add your own feature list here"],
    technologies: ["React", "TypeScript"],
    status: "placeholder",
    statusLabel: "Add project",
    category: "Web",
    preview: "custom",
    links: {},
  },
];

export const signature = {
  name: "Lexora",
  tagline: "AI-Powered Multilingual Communication & Learning Assistant",
  statusLabel: "Concept / Work in progress",
  description:
    "A unified intelligent platform that brings voice, translation, vision and conversation into one assistant. Lexora is a proposed name and the project is in the concept and early-development stage. It has not been completed or deployed.",
  features: [
    { title: "Voice-to-text", text: "Speak naturally and get a written transcript." },
    { title: "Text-to-speech", text: "Hear responses and translations read aloud." },
    { title: "Multilingual translation", text: "Move between languages in one conversation." },
    { title: "AI conversation", text: "Ask follow-up questions and get helpful answers." },
    { title: "Camera text recognition", text: "Point the camera at text to capture it." },
    { title: "Document interaction", text: "Ask questions about the documents you add." },
    { title: "Voice-driven search", text: "Look things up by speaking." },
  ],
  stack: ["React", "TypeScript", "Firebase", "AI APIs", "Speech APIs", "OCR"],
};

export const journey = [
  { title: "Personal software projects", text: "Building small applications to turn ideas into working software.", period: "Ongoing" },
  { title: "Web development practice", text: "Regular practice with React, TypeScript, Tailwind CSS and responsive design.", period: "Ongoing" },
  { title: "AI application exploration", text: "Experimenting with speech, translation and generative AI APIs.", period: "Ongoing" },
  { title: "Software engineering projects", text: "Applying object-oriented design, UML and testing fundamentals to real builds.", period: "Ongoing" },
  { title: "Signature AI assistant concept", text: "Designing Lexora, a multilingual communication and learning assistant.", period: "In progress" },
  { title: "Continuous technical development", text: "Learning new tools, reading documentation and improving code quality.", period: "Ongoing" },
];

export const education = {
  degree: "BS Software Engineering",
  school: "Thal University, Bhakkar",
  years: "2023–2027",
};

export const contact = {
  headline: "Have an Idea? Let's Build Something Meaningful.",
  text: "Send a message and I will get back to you by email.",
};
