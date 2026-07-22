export type Resource = {
  topic: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  time: string;
  links: { label: string; url: string; type: "Docs" | "Video" | "Course" | "Book" | "Practice" | "Article" }[];
};

export const RESOURCES: Resource[] = [
  { topic: "React", category: "Frontend", difficulty: "Beginner", time: "~20h", links: [
    { label: "React Official Docs", url: "https://react.dev/learn", type: "Docs" },
    { label: "React – Full Course (freeCodeCamp)", url: "https://www.youtube.com/watch?v=bMknfKXIFA8", type: "Video" },
    { label: "Epic React by Kent C. Dodds", url: "https://epicreact.dev", type: "Course" },
    { label: "Frontend Masters – React", url: "https://frontendmasters.com/learn/react/", type: "Course" },
  ]},
  { topic: "TypeScript", category: "Language", difficulty: "Intermediate", time: "~15h", links: [
    { label: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html", type: "Docs" },
    { label: "Total TypeScript – Beginners", url: "https://www.totaltypescript.com/tutorials", type: "Course" },
    { label: "Type Challenges", url: "https://github.com/type-challenges/type-challenges", type: "Practice" },
  ]},
  { topic: "Python", category: "Language", difficulty: "Beginner", time: "~25h", links: [
    { label: "Python Docs", url: "https://docs.python.org/3/tutorial/", type: "Docs" },
    { label: "Automate the Boring Stuff", url: "https://automatetheboringstuff.com/", type: "Book" },
    { label: "CS50P – Harvard", url: "https://cs50.harvard.edu/python/", type: "Course" },
    { label: "Exercism – Python", url: "https://exercism.org/tracks/python", type: "Practice" },
  ]},
  { topic: "Machine Learning", category: "AI/ML", difficulty: "Advanced", time: "~80h", links: [
    { label: "scikit-learn User Guide", url: "https://scikit-learn.org/stable/user_guide.html", type: "Docs" },
    { label: "Andrew Ng – ML Specialization", url: "https://www.coursera.org/specializations/machine-learning-introduction", type: "Course" },
    { label: "Hands-On ML (Géron)", url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/", type: "Book" },
    { label: "Kaggle Learn", url: "https://www.kaggle.com/learn", type: "Practice" },
  ]},
  { topic: "Deep Learning", category: "AI/ML", difficulty: "Advanced", time: "~60h", links: [
    { label: "PyTorch Tutorials", url: "https://pytorch.org/tutorials/", type: "Docs" },
    { label: "fast.ai – Practical DL", url: "https://course.fast.ai/", type: "Course" },
    { label: "DeepLearning.AI", url: "https://www.deeplearning.ai/courses/", type: "Course" },
  ]},
  { topic: "Node.js", category: "Backend", difficulty: "Intermediate", time: "~20h", links: [
    { label: "Node.js Docs", url: "https://nodejs.org/en/docs", type: "Docs" },
    { label: "Node.js – The Complete Guide", url: "https://www.udemy.com/course/nodejs-the-complete-guide/", type: "Course" },
  ]},
  { topic: "SQL & Databases", category: "Data", difficulty: "Beginner", time: "~15h", links: [
    { label: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/", type: "Docs" },
    { label: "SQLBolt", url: "https://sqlbolt.com/", type: "Practice" },
    { label: "Use The Index, Luke!", url: "https://use-the-index-luke.com/", type: "Article" },
  ]},
  { topic: "System Design", category: "Engineering", difficulty: "Advanced", time: "~40h", links: [
    { label: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer", type: "Docs" },
    { label: "Designing Data-Intensive Apps", url: "https://dataintensive.net/", type: "Book" },
    { label: "ByteByteGo", url: "https://bytebytego.com/", type: "Course" },
  ]},
  { topic: "Docker & Kubernetes", category: "DevOps", difficulty: "Advanced", time: "~35h", links: [
    { label: "Docker Docs", url: "https://docs.docker.com/get-started/", type: "Docs" },
    { label: "Kubernetes Docs", url: "https://kubernetes.io/docs/tutorials/", type: "Docs" },
    { label: "KodeKloud", url: "https://kodekloud.com/", type: "Course" },
  ]},
  { topic: "AWS", category: "Cloud", difficulty: "Intermediate", time: "~40h", links: [
    { label: "AWS Skill Builder", url: "https://skillbuilder.aws/", type: "Course" },
    { label: "AWS Cloud Practitioner Essentials", url: "https://aws.amazon.com/training/", type: "Course" },
  ]},
  { topic: "Data Structures & Algorithms", category: "CS", difficulty: "Intermediate", time: "~60h", links: [
    { label: "NeetCode Roadmap", url: "https://neetcode.io/", type: "Practice" },
    { label: "LeetCode", url: "https://leetcode.com/", type: "Practice" },
    { label: "CLRS – Introduction to Algorithms", url: "https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/", type: "Book" },
  ]},
  { topic: "Git & GitHub", category: "Tools", difficulty: "Beginner", time: "~6h", links: [
    { label: "Pro Git Book", url: "https://git-scm.com/book/en/v2", type: "Book" },
    { label: "GitHub Docs", url: "https://docs.github.com/en/get-started", type: "Docs" },
  ]},
];
