export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  github?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    id: "patta-digitization",
    title: "Smart India Hackathon – Patta Digitization",
    description: "Revolutionary AI-powered system for digitizing and managing land records (Patta) with automated OCR, data validation, and blockchain integration. Streamlines government processes and reduces manual errors.",
    stack: ["Python", "TensorFlow", "OCR", "Blockchain", "React", "Node.js"],
    github: "https://github.com/HARISHVASAN",
    live: "#"
  },
  {
    id: "ai-timetable",
    title: "AI Timetable Generator",
    description: "Intelligent scheduling system that automatically generates optimized academic timetables using constraint satisfaction algorithms and machine learning. Handles complex scheduling requirements and conflicts resolution.",
    stack: ["Python", "AI/ML", "Flask", "PostgreSQL", "React"],
    github: "https://github.com/HARISHVASAN",
    live: "#"
  },
  {
    id: "upi-fraud-detection",
    title: "AI-Powered UPI Fraud Detection",
    description: "Real-time fraud detection system for UPI transactions using advanced machine learning models. Analyzes transaction patterns, user behavior, and risk factors to prevent fraudulent activities with 95% accuracy.",
    stack: ["Python", "Scikit-learn", "FastAPI", "Redis", "MongoDB"],
    github: "https://github.com/HARISHVASAN",
    live: "#"
  },
  {
    id: "linux-backup",
    title: "Automated Linux Backup System",
    description: "Enterprise-grade automated backup solution for Linux systems with incremental backups, compression, encryption, and cloud storage integration. Features scheduling, monitoring, and disaster recovery capabilities.",
    stack: ["Bash", "Python", "Cron", "AWS S3", "Docker"],
    github: "https://github.com/HARISHVASAN",
    live: "#"
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    description: "Modern, high-performance portfolio website featuring cinematic animations, interactive 3D elements, and a unique tech universe visualization. Built with focus on user experience and visual storytelling.",
    stack: ["React", "TypeScript", "Framer Motion", "Tailwind CSS", "Vite"],
    github: "https://github.com/HARISHVASAN",
    live: "https://harishvasan.github.io/portfolio-site"
  }
];
