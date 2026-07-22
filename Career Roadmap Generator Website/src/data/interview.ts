export type Question = {
  q: string;
  category: "Technical" | "HR" | "Behavioral" | "Coding" | "System Design";
  difficulty: "Easy" | "Medium" | "Hard";
  hint?: string;
};

export const QUESTIONS: Question[] = [
  { q: "Explain the difference between == and === in JavaScript.", category: "Technical", difficulty: "Easy", hint: "Type coercion vs strict equality." },
  { q: "What happens when you type a URL into a browser?", category: "Technical", difficulty: "Medium", hint: "DNS, TCP, TLS, HTTP, rendering." },
  { q: "How does React reconciliation work?", category: "Technical", difficulty: "Medium" },
  { q: "Explain CAP theorem in your own words.", category: "System Design", difficulty: "Medium" },
  { q: "Design a URL shortener like bit.ly.", category: "System Design", difficulty: "Hard" },
  { q: "Design a scalable chat system for 100M users.", category: "System Design", difficulty: "Hard" },
  { q: "Reverse a linked list.", category: "Coding", difficulty: "Easy" },
  { q: "Find the longest palindromic substring.", category: "Coding", difficulty: "Medium" },
  { q: "LRU Cache – implement it in O(1) get/put.", category: "Coding", difficulty: "Hard" },
  { q: "Tell me about yourself.", category: "HR", difficulty: "Easy", hint: "Past → Present → Future in ~90s." },
  { q: "Why do you want to work here?", category: "HR", difficulty: "Easy" },
  { q: "What are your salary expectations?", category: "HR", difficulty: "Medium" },
  { q: "Tell me about a time you failed.", category: "Behavioral", difficulty: "Medium", hint: "Use STAR: Situation, Task, Action, Result." },
  { q: "Describe a conflict with a teammate and how you resolved it.", category: "Behavioral", difficulty: "Medium" },
  { q: "A time you led without authority.", category: "Behavioral", difficulty: "Hard" },
  { q: "Explain overfitting and how to prevent it.", category: "Technical", difficulty: "Medium" },
  { q: "What is a database index and when should you use one?", category: "Technical", difficulty: "Medium" },
  { q: "Explain the event loop in Node.js.", category: "Technical", difficulty: "Hard" },
];

export const FAQ = [
  { q: "Is NextStep free to use?", a: "Yes — the Free plan includes career explorer, resources, and one AI roadmap per month. Pro unlocks unlimited roadmaps, PDF export, and more." },
  { q: "Which AI powers the roadmap generator?", a: "We use a frontier LLM through the Lovable AI Gateway. Your prompts stay private and are never used to train models." },
  { q: "Can I export my roadmap?", a: "Yes — Pro and Premium users can export beautifully formatted PDFs and share links." },
  { q: "Do you support career changers, not just students?", a: "Absolutely. The generator adapts to your current level, experience, and available study time." },
  { q: "How accurate are the salary ranges?", a: "Ranges are aggregated from public sources (Levels.fyi, Glassdoor, BLS) and updated regularly." },
];
