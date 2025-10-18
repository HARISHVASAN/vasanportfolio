export interface Skill {
  id: string;
  name: string;
  category: "frontend" | "backend" | "ai-ml" | "devops" | "tools";
  orbitLevel: 1 | 2 | 3;
}

export const skills: Skill[] = [
  { id: "react", name: "React", category: "frontend", orbitLevel: 1 },
  { id: "typescript", name: "TypeScript", category: "frontend", orbitLevel: 1 },
  { id: "tailwind", name: "Tailwind CSS", category: "frontend", orbitLevel: 2 },
  { id: "nextjs", name: "Next.js", category: "frontend", orbitLevel: 2 },
  
  { id: "nodejs", name: "Node.js", category: "backend", orbitLevel: 1 },
  { id: "python", name: "Python", category: "backend", orbitLevel: 1 },
  { id: "express", name: "Express", category: "backend", orbitLevel: 2 },
  { id: "postgresql", name: "PostgreSQL", category: "backend", orbitLevel: 2 },
  { id: "mongodb", name: "MongoDB", category: "backend", orbitLevel: 3 },
  
  { id: "tensorflow", name: "TensorFlow", category: "ai-ml", orbitLevel: 1 },
  { id: "pytorch", name: "PyTorch", category: "ai-ml", orbitLevel: 2 },
  { id: "scikit", name: "Scikit-learn", category: "ai-ml", orbitLevel: 2 },
  { id: "opencv", name: "OpenCV", category: "ai-ml", orbitLevel: 3 },
  
  { id: "docker", name: "Docker", category: "devops", orbitLevel: 1 },
  { id: "linux", name: "Linux", category: "devops", orbitLevel: 1 },
  { id: "aws", name: "AWS", category: "devops", orbitLevel: 2 },
  { id: "git", name: "Git", category: "devops", orbitLevel: 2 },
  
  { id: "vscode", name: "VS Code", category: "tools", orbitLevel: 3 },
  { id: "figma", name: "Figma", category: "tools", orbitLevel: 3 }
];
