export type Project = {
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  time: string;
  skills: string[];
  description: string;
  portfolioValue: "Low" | "Medium" | "High" | "Very High";
  resource?: string;
};

export const PROJECTS: Project[] = [
  { title: "Personal Portfolio Website", level: "Beginner", time: "1 week", skills: ["HTML", "CSS", "JavaScript"], description: "Build and deploy your own portfolio to show off future projects.", portfolioValue: "Medium" },
  { title: "Weather Dashboard", level: "Beginner", time: "3–5 days", skills: ["React", "REST APIs"], description: "Consume a public API and render a responsive weather UI.", portfolioValue: "Medium" },
  { title: "Task Manager (Full CRUD)", level: "Beginner", time: "1 week", skills: ["React", "LocalStorage"], description: "Classic CRUD app with filters, tags, and persistence.", portfolioValue: "Medium" },
  { title: "Realtime Chat App", level: "Intermediate", time: "2 weeks", skills: ["Node.js", "WebSockets", "React"], description: "1-to-1 and group chat with typing indicators and presence.", portfolioValue: "High" },
  { title: "E-commerce Storefront", level: "Intermediate", time: "3 weeks", skills: ["Next.js", "Stripe", "PostgreSQL"], description: "Product catalog, cart, checkout, and order history.", portfolioValue: "High" },
  { title: "URL Shortener with Analytics", level: "Intermediate", time: "1 week", skills: ["Node.js", "Redis", "PostgreSQL"], description: "Great for showing off backend fundamentals.", portfolioValue: "Medium" },
  { title: "AI Chatbot with RAG", level: "Advanced", time: "2–3 weeks", skills: ["Python/TS", "LLM APIs", "Vector DBs"], description: "Retrieval-augmented chatbot over your own documents.", portfolioValue: "Very High" },
  { title: "Image Classifier (End-to-End)", level: "Advanced", time: "2 weeks", skills: ["PyTorch", "FastAPI", "Docker"], description: "Train, serve, and deploy an image classifier with a web UI.", portfolioValue: "Very High" },
  { title: "Kubernetes-Deployed Microservices", level: "Advanced", time: "3–4 weeks", skills: ["Docker", "Kubernetes", "CI/CD"], description: "Multiple services, observability, and gitops-style deploys.", portfolioValue: "Very High" },
  { title: "Distributed Rate Limiter", level: "Expert", time: "3 weeks", skills: ["Go/Rust", "Redis", "System Design"], description: "Design and benchmark a production-grade rate limiter.", portfolioValue: "Very High" },
  { title: "Fine-Tuned LLM for Domain Task", level: "Expert", time: "4+ weeks", skills: ["LoRA", "Datasets", "Evaluation"], description: "Curate data, fine-tune, evaluate, and ship a domain LLM.", portfolioValue: "Very High" },
  { title: "Open-Source Contribution Sprint", level: "Intermediate", time: "Ongoing", skills: ["Git", "Communication"], description: "Ship 5 meaningful PRs to well-known repos.", portfolioValue: "High" },
];
