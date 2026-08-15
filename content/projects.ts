export interface Project {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  image: string;
}

// TODO: replace every project below with your real work — title, description,
// stack, links, and screenshot (swap the /images/projects/*.svg placeholders).
export const projects: Project[] = [
  {
    slug: "realtime-collab-canvas",
    title: "Realtime Collab Canvas",
    summary: "A multiplayer whiteboard where cursors, shapes, and edits sync across clients in under 50ms.",
    problem:
      "TODO: What was the concrete pain point — for whom, and why did existing tools fall short?",
    solution:
      "TODO: How did you solve it? Architecture choices, trade-offs, and the measurable outcome.",
    stack: ["TypeScript", "React", "WebSockets", "Redis"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/TODO-username/realtime-collab-canvas",
    image: "/images/projects/project-1.svg",
  },
  {
    slug: "event-stream-dashboard",
    title: "Event Stream Dashboard",
    summary: "A live observability dashboard for Kafka topics, with alerting on consumer lag.",
    problem: "TODO: What was the concrete pain point — for whom, and why did existing tools fall short?",
    solution: "TODO: How did you solve it? Architecture choices, trade-offs, and the measurable outcome.",
    stack: ["Go", "Kafka", "Prometheus", "Vue"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/TODO-username/event-stream-dashboard",
    image: "/images/projects/project-2.svg",
  },
  {
    slug: "config-sandbox",
    title: "Config Sandbox & Merge",
    summary: "Git-like branching and conflict resolution for safely testing account configuration changes.",
    problem: "TODO: What was the concrete pain point — for whom, and why did existing tools fall short?",
    solution: "TODO: How did you solve it? Architecture choices, trade-offs, and the measurable outcome.",
    stack: ["Java", "Spring", "PostgreSQL", "Docker"],
    repoUrl: "https://github.com/TODO-username/config-sandbox",
    image: "/images/projects/project-3.svg",
  },
  {
    slug: "latency-budget-tracker",
    title: "Latency Budget Tracker",
    summary: "Tracks per-service latency budgets across a microservice mesh and flags regressions in CI.",
    problem: "TODO: What was the concrete pain point — for whom, and why did existing tools fall short?",
    solution: "TODO: How did you solve it? Architecture choices, trade-offs, and the measurable outcome.",
    stack: ["Go", "gRPC", "Kubernetes", "Grafana"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/TODO-username/latency-budget-tracker",
    image: "/images/projects/project-4.svg",
  },
];
