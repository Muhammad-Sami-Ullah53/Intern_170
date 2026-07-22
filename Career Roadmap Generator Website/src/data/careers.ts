export type Career = {
  slug: string;
  title: string;
  category: string;
  salary: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  demand: "Moderate" | "High" | "Very High";
  learningTime: string;
  skills: string[];
  description: string;
};

export const CAREERS: Career[] = [
  { slug: "ai-engineer", title: "AI Engineer", category: "AI / ML", salary: "$130k – $220k", difficulty: "Advanced", demand: "Very High", learningTime: "12–18 months", skills: ["Python", "PyTorch", "LLMs", "Vector DBs", "MLOps"], description: "Build production AI systems, from RAG pipelines to fine-tuned models." },
  { slug: "machine-learning-engineer", title: "Machine Learning Engineer", category: "AI / ML", salary: "$120k – $210k", difficulty: "Advanced", demand: "Very High", learningTime: "12–18 months", skills: ["Python", "scikit-learn", "TensorFlow", "MLOps", "SQL"], description: "Design, train, and deploy ML models that power real products." },
  { slug: "data-scientist", title: "Data Scientist", category: "Data", salary: "$110k – $190k", difficulty: "Advanced", demand: "High", learningTime: "10–14 months", skills: ["Python", "Statistics", "SQL", "Pandas", "Visualization"], description: "Turn messy data into decisions with analysis, modeling, and storytelling." },
  { slug: "backend-developer", title: "Backend Developer", category: "Engineering", salary: "$95k – $180k", difficulty: "Intermediate", demand: "Very High", learningTime: "8–12 months", skills: ["Node.js", "PostgreSQL", "REST", "Docker", "System Design"], description: "Build scalable APIs, services, and data layers behind modern products." },
  { slug: "frontend-developer", title: "Frontend Developer", category: "Engineering", salary: "$85k – $160k", difficulty: "Intermediate", demand: "Very High", learningTime: "6–10 months", skills: ["React", "TypeScript", "CSS", "Accessibility", "Testing"], description: "Craft fast, accessible, delightful user interfaces on the web." },
  { slug: "full-stack-developer", title: "Full Stack Developer", category: "Engineering", salary: "$100k – $190k", difficulty: "Advanced", demand: "Very High", learningTime: "10–14 months", skills: ["React", "Node.js", "PostgreSQL", "TypeScript", "DevOps"], description: "Own features end-to-end across the frontend, backend, and database." },
  { slug: "devops-engineer", title: "DevOps Engineer", category: "Infrastructure", salary: "$115k – $200k", difficulty: "Advanced", demand: "Very High", learningTime: "10–14 months", skills: ["Linux", "Docker", "Kubernetes", "Terraform", "CI/CD"], description: "Automate infrastructure, deployments, and reliability at scale." },
  { slug: "cloud-engineer", title: "Cloud Engineer", category: "Infrastructure", salary: "$110k – $195k", difficulty: "Advanced", demand: "Very High", learningTime: "10–14 months", skills: ["AWS", "Terraform", "Networking", "Security", "Kubernetes"], description: "Design cloud architectures that are secure, cost-effective, and scalable." },
  { slug: "cyber-security-analyst", title: "Cyber Security Analyst", category: "Security", salary: "$95k – $175k", difficulty: "Advanced", demand: "Very High", learningTime: "10–14 months", skills: ["Networking", "Linux", "SIEM", "Threat Modeling", "Python"], description: "Defend systems and data by hunting threats and hardening infrastructure." },
  { slug: "ui-ux-designer", title: "UI/UX Designer", category: "Design", salary: "$80k – $150k", difficulty: "Intermediate", demand: "High", learningTime: "6–10 months", skills: ["Figma", "User Research", "Prototyping", "Design Systems"], description: "Design intuitive products people love to use." },
  { slug: "blockchain-developer", title: "Blockchain Developer", category: "Web3", salary: "$110k – $200k", difficulty: "Advanced", demand: "Moderate", learningTime: "10–14 months", skills: ["Solidity", "EVM", "Cryptography", "TypeScript"], description: "Build smart contracts and decentralized applications." },
  { slug: "game-developer", title: "Game Developer", category: "Engineering", salary: "$75k – $150k", difficulty: "Advanced", demand: "Moderate", learningTime: "12–18 months", skills: ["C#", "Unity", "3D Math", "Game Design"], description: "Create interactive experiences and games across platforms." },
  { slug: "android-developer", title: "Android Developer", category: "Mobile", salary: "$95k – $170k", difficulty: "Intermediate", demand: "High", learningTime: "8–12 months", skills: ["Kotlin", "Jetpack Compose", "Coroutines", "Room"], description: "Build native Android apps used by millions." },
  { slug: "ios-developer", title: "iOS Developer", category: "Mobile", salary: "$100k – $180k", difficulty: "Intermediate", demand: "High", learningTime: "8–12 months", skills: ["Swift", "SwiftUI", "UIKit", "Xcode"], description: "Build beautiful native experiences for Apple platforms." },
  { slug: "software-engineer", title: "Software Engineer", category: "Engineering", salary: "$100k – $200k", difficulty: "Intermediate", demand: "Very High", learningTime: "10–14 months", skills: ["Data Structures", "Algorithms", "System Design", "Git"], description: "The generalist role that powers most tech companies." },
];
