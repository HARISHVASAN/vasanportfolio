export interface TimelineItem {
  id: string;
  type: "experience" | "education" | "achievement";
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  highlights?: string[];
}

export const timelineData: TimelineItem[] = [
  {
    id: "education-2023",
    type: "education",
    title: "B.Tech in Computer Science and Engineering",
    organization: "Sri Sairam Engineering College",
    location: "Chennai, Tamil Nadu",
    period: "2023 – 2027",
    description: "Pursuing undergraduate degree with focus on AI/ML, Full-Stack Development, and DevOps practices.",
    highlights: [
      "Specialized in Artificial Intelligence and Machine Learning",
      "Active member of technical clubs and hackathon teams",
      "Maintained strong academic performance while working on industry projects"
    ]
  },
  {
    id: "experience-2025",
    type: "experience",
    title: "Software Development Engineer Intern",
    organization: "Advantage Pro / Vectra Technosoft Pvt Ltd",
    location: "Remote",
    period: "June – July 2025",
    description: "Contributed to enterprise software development projects, implementing full-stack features and optimizing existing systems.",
    highlights: [
      "Developed RESTful APIs using Node.js and Express",
      "Implemented responsive frontend components with React and TypeScript",
      "Collaborated with cross-functional teams in Agile environment",
      "Improved application performance by 30% through code optimization"
    ]
  },
  {
    id: "achievement-sih-2025",
    type: "achievement",
    title: "Smart India Hackathon 2025 Participant",
    organization: "Government of India",
    location: "National",
    period: "2025",
    description: "Participated in the prestigious national-level hackathon, developing an innovative Patta Digitization solution among thousands of teams nationwide.",
    highlights: [
      "Developed AI-powered land record digitization system",
      "Submitted a comprehensive solution for evaluation by government and industry experts",
      "Demonstrated technical excellence and problem-solving skills"
    ]
  },
  {
    id: "achievement-rhcsa",
    type: "achievement",
    title: "Red Hat Certified System Administrator (RHCSA)",
    organization: "Red Hat",
    location: "Online",
    period: "Expected December 2025",
    description: "Pursuing industry-recognized certification in Linux system administration and DevOps practices.",
    highlights: [
      "Comprehensive training in RHEL administration",
      "Hands-on experience with system configuration and automation",
      "Focus on enterprise-level infrastructure management"
    ]
  },
  {
    id: "achievement-innov-2025",
    type: "achievement",
    title: "InnovestHack 2025 – Shortlisted Finalist",
    organization: "Innovation Challenge",
    location: "National",
    period: "2025",
    description: "Shortlisted for national-level innovation hackathon with AI-based solution.",
    highlights: [
      "Competed against top engineering students across India",
      "Showcased innovative approach to real-world problems",
      "Received recognition for technical implementation quality"
    ]
  }
];
