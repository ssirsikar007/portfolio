export interface SkillGroup {
  category: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Java", "Go", "TypeScript", "JavaScript"],
  },
  {
    category: "Backend & Frameworks",
    items: ["Spring", "Vue", "REST & gRPC APIs", "Microservices", "Domain-Driven Design"],
  },
  {
    category: "Data & Messaging",
    items: ["Kafka", "AWS SQS", "AWS SNS", "AWS Kinesis", "MySQL", "Aurora", "PostgreSQL", "MongoDB", "Redis", "DynamoDB"],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS", "Google Cloud Platform", "Docker", "Kubernetes (EKS)", "CI/CD"],
  },
  {
    category: "Practices & Tools",
    items: ["Distributed Systems Design", "System Design", "Prometheus", "Grafana", "Git", "Agile/Scrum"],
  },
];
