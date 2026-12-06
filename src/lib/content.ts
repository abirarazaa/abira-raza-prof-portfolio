// Placeholders — replace with real links.
export const PROFILE = {
  name: "Abira Raza",
  email: "abira.raza22@gmail.com",
  github: "https://github.com/abirarazaa",
};

export type Skill = { name: string; status: "worked" | "exploring" };
export const SKILLS: { title: string; icon: string; items: Skill[] }[] = [
  { title: "Programming Languages", icon: "Code2", items: [
    { name: "Python", status: "worked" }, { name: "Dart", status: "worked" },
    { name: "Java", status: "worked" }, { name: "JavaScript", status: "worked" } ] },
  { title: "Mobile Development", icon: "Smartphone", items: [
    { name: "Flutter", status: "worked" }, { name: "State Management", status: "worked" },
    { name: "REST API Integration", status: "worked" }, { name: "Cross-platform Development", status: "worked" } ] },
  { title: "Backend & Databases", icon: "Database", items: [
    { name: "Firebase", status: "worked" }, { name: "Firestore", status: "worked" },
    { name: "Local Storage", status: "worked" }, { name: "RESTful APIs", status: "worked" },
    { name: "Node.js", status: "exploring" } ] },
  { title: "Tools & Technologies", icon: "Wrench", items: [
    { name: "Git", status: "worked" }, { name: "GitHub", status: "worked" },
    { name: "n8n", status: "worked" }, { name: "VS Code", status: "worked" } ] },
  { title: "Web Development", icon: "Globe", items: [
    { name: "HTML", status: "worked" }, { name: "CSS", status: "worked" } ] },
  { title: "AI & Automation", icon: "Brain", items: [
    { name: "Artificial Intelligence (coursework)", status: "worked" }, { name: "Linear Regression", status: "worked" },
    { name: "n8n Workflow Automation", status: "worked" }, { name: "Agentic AI", status: "exploring" } ] },
];

export const PROJECTS = [
  { slug: "geoclassroom", title: "GeoClassroom", kicker: "Flagship · Mobile",
    summary: "A geofencing-based attendance management app that simplifies tracking through location-based verification.",
    details: "Students can only mark attendance when physically inside a defined classroom geofence. The app pairs Flutter UI with a backend and database to record and verify sessions.",
    highlights: ["Geofencing implementation", "Location-based attendance verification", "Flutter development", "Backend & database integration"],
    tags: ["Flutter", "Dart", "Geofencing", "Firebase"] },
  { slug: "flutter-apps", title: "Flutter Mobile Applications", kicker: "Collection · Mobile",
    summary: "A set of Flutter apps built while learning cross-platform development end to end.",
    details: "Each app explored a different layer of mobile development — from responsive layouts to persisting data locally and syncing with remote services.",
    highlights: ["Responsive UI development", "State management", "Firebase integration", "REST API integration", "Local data storage"],
    tags: ["Flutter", "Dart", "Firebase", "REST"] },
  { slug: "linear-regression", title: "Linear Regression Implementations", kicker: "Math · ML",
    summary: "Mathematical and ML problem-solving by implementing linear regression from the ground up.",
    details: "Implemented regression to model relationships in data, analysed results, and visualised the fitted lines using SVG.",
    highlights: ["Mathematical modelling", "Data analysis", "Regression implementation", "SVG visualisation of results"],
    tags: ["Python", "Math", "SVG"] },
  { slug: "n8n-workflows", title: "n8n Automation Workflows", kicker: "Automation",
    summary: "Automation workflows connecting different services, built with n8n.",
    details: "Designed workflows with triggers, branching logic and service integrations — and started experimenting with intelligent, agent-like steps.",
    highlights: ["Workflow design", "Automation logic", "Connecting different services", "Exploring agentic workflows"],
    tags: ["n8n", "APIs", "Automation"] },
  { slug: "quiz-app", title: "Quiz Web Application", kicker: "Web",
    summary: "An interactive quiz web app backed by Firebase.",
    details: "Built the quiz flow in JavaScript and connected it to Firebase for backend storage of questions and results.",
    highlights: ["JavaScript", "Firebase", "Backend integration", "Interactive quiz functionality"],
    tags: ["JavaScript", "HTML", "CSS", "Firebase"] },
];

export const COURSEWORK = ["Data Structures and Algorithms", "Operating Systems", "Advanced Programming in Java", "Artificial Intelligence", "Mathematics", "Software Engineering"];

export const BLOG_CATEGORIES = ["Flutter Development", "Agentic AI", "Artificial Intelligence", "Automation with n8n", "Programming & Problem Solving"];

export type Post = { slug: string; title: string; excerpt: string; date: string; readTime: string; category: string; hue: number; body: string[] };
export const POSTS: Post[] = [
  { slug: "geofencing-in-flutter", title: "Notes on Geofencing in Flutter", category: "Flutter Development", hue: 220,
    excerpt: "Draft outline: what I want to write about location-based verification while building GeoClassroom.",
    date: "Draft", readTime: "~5 min", body: [
      "This is a draft placeholder. The final article will be written by Abira.",
      "Planned sections: what geofencing is, how the radius check works, handling permissions, and edge cases with GPS accuracy." ] },
  { slug: "what-is-agentic-ai", title: "What Makes an AI ‘Agentic’?", category: "Agentic AI", hue: 290,
    excerpt: "Draft outline: learning notes on agents, reasoning loops and tool calling.",
    date: "Draft", readTime: "~6 min", body: [
      "This is a draft placeholder. The final article will be written by Abira.",
      "Planned sections: the difference between a chatbot and an agent, tool calling, planning multi-step tasks, and open questions." ] },
  { slug: "first-n8n-workflow", title: "Building My First n8n Workflow", category: "Automation with n8n", hue: 25,
    excerpt: "Draft outline: triggers, nodes and connecting services without writing a backend.",
    date: "Draft", readTime: "~4 min", body: [
      "This is a draft placeholder. The final article will be written by Abira.",
      "Planned sections: picking a trigger, chaining nodes, handling errors, and where AI steps could fit." ] },
  { slug: "linear-regression-by-hand", title: "Linear Regression, by Hand", category: "Artificial Intelligence", hue: 160,
    excerpt: "Draft outline: deriving the best-fit line and drawing it with SVG.",
    date: "Draft", readTime: "~7 min", body: [
      "This is a draft placeholder. The final article will be written by Abira.",
      "Planned sections: least squares intuition, computing slope and intercept, and plotting results." ] },
];

export const TESTIMONIALS = [1, 2, 3].map((n) => ({
  name: `Placeholder Name ${n}`,
  role: "Designation / relationship (e.g. classmate, mentor)",
  text: "Placeholder testimonial — replace with a genuine quote once provided. No real person has said this.",
}));
