export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

// Most recent first, sourced from resume.
export const experience: ExperienceItem[] = [
  {
    role: "Lead Software Engineer (Tech Lead)",
    company: "Mimecast India Pvt Ltd",
    period: "07/2024 – 05/2026",
    location: "India",
    summary: "Cybersecurity company providing cloud-based email security and threat protection solutions.",
    highlights: [
      "Led architecture design and system reviews for cloud-native analytics platforms, building fault-tolerant backend services in Java (Spring) and Go.",
      "Designed high-performance microservices handling concurrent request loads in the tens of thousands per minute at peak.",
      "Tech Lead for a 6-engineer team within an Agile/Scrum process, mentoring on distributed system design and code quality standards.",
      "Built a User Preference Service backed by DynamoDB, reducing page restoration time ~50% (3s → 1.5s) across multi-step workflows.",
    ],
  },
  {
    role: "Lead Software Engineer",
    company: "Freshworks",
    period: "12/2022 – 05/2024",
    location: "Bangalore, India",
    summary: "Global SaaS company providing customer engagement, support, and ITSM software.",
    highlights: [
      "Designed and developed scalable, fault-tolerant microservices in Java, Go, and Ruby on Rails powering core Freshdesk functionality.",
      "Built event-driven workflows over message queues for asynchronous processing, improving resilience and decoupling.",
      "Tech Lead with end-to-end production ownership — scope, risk management, and stakeholder communication.",
      "Built a sandbox feature with Git-like merge/conflict resolution to clone account configs, contributing to a ~25% increase in premium feature adoption.",
    ],
  },
  {
    role: "Software Engineer II",
    company: "Avaya",
    period: "07/2020 – 12/2022",
    location: "Bangalore, India",
    summary: "Global technology company providing enterprise communication and contact center solutions.",
    highlights: [
      "Developed scalable, concurrent microservices in Golang for internal dashboards and communication platforms on GCP.",
      "Implemented multi-account access for enterprise users, cutting account-switching time from ~15–20s to under 2s.",
      "Handled production incidents and performed root cause analysis on distributed systems.",
    ],
  },
  {
    role: "Software Engineer",
    company: "ACI Worldwide India Pvt Ltd",
    period: "06/2018 – 01/2020",
    location: "Bangalore, India",
    summary: "Fintech company providing real-time electronic payment and banking solutions.",
    highlights: [
      "Built backend services in Java for mission-critical, high-availability modules in the MTS real-time payments platform.",
      "Built APIs for the UP framework, enabling integration across multiple enterprise applications.",
      "Developed a keyword matcher for OFAC compliance, improving real-time transaction screening efficiency.",
    ],
  },
  {
    role: "Consultant",
    company: "Mercedes Benz Research and Development",
    period: "06/2015 – 06/2018",
    location: "Bangalore, India",
    summary: "Internal tooling for Daimler production plants.",
    highlights: [
      "Designed and developed UI components using the RCP framework for internal tools.",
      "Supported release activities and provided on-site deployment assistance at Daimler plants in Stuttgart and Wörth, Germany.",
    ],
  },
];
