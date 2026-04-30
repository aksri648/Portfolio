"use client";

import { Card, Button } from "pixel-retroui";

const projects = [
  {
    title: "CloudScale Platform",
    description:
      "A microservices-based SaaS platform deployed on AWS with auto-scaling, event-driven architecture using Kafka, and real-time monitoring dashboards.",
    tech: ["Next.js", "Go", "Kafka", "AWS", "PostgreSQL", "Redis"],
    github: "#",
    demo: "#",
    highlight: true,
    icon: "☁️",
  },
  {
    title: "DevConnect API",
    description:
      "High-performance RESTful API for a developer social network. Supports 10k+ concurrent users with JWT auth, rate limiting, and full-text search via Elasticsearch.",
    tech: ["Node.js", "Express", "MongoDB", "Redis", "Elasticsearch"],
    github: "#",
    demo: "#",
    highlight: false,
    icon: "🔗",
  },
  {
    title: "E-Commerce Engine",
    description:
      "Full-stack e-commerce solution with React storefront, inventory management, payment gateway integration, and admin analytics dashboard.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Stripe"],
    github: "#",
    demo: "#",
    highlight: false,
    icon: "🛒",
  },
  {
    title: "System Design Toolkit",
    description:
      "An interactive tool for designing and visualizing distributed systems. Drag-and-drop interface for creating architecture diagrams with load balancers, caches, and DBs.",
    tech: ["Next.js", "TypeScript", "WebSockets", "Docker"],
    github: "#",
    demo: "#",
    highlight: false,
    icon: "🏗️",
  },
  {
    title: "Real-Time Chat App",
    description:
      "WebSocket-powered chat application with rooms, direct messages, file sharing, message history, and end-to-end encryption for private conversations.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB", "AWS S3"],
    github: "#",
    demo: "#",
    highlight: false,
    icon: "💬",
  },
  {
    title: "URL Shortener Service",
    description:
      "Highly available URL shortener handling millions of redirects per day. Features analytics, custom slugs, TTL support, and a clean developer API.",
    tech: ["Go", "Redis", "PostgreSQL", "Docker", "Kubernetes"],
    github: "#",
    demo: "#",
    highlight: false,
    icon: "🔗",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="font-mono text-xs text-[#39ff14] uppercase tracking-widest mb-3">
            &gt; git log --oneline --projects
          </p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-[#e0e0e0]">
            Featured <span className="neon-text">Projects</span>
          </h2>
          <div className="pixel-divider mt-6 max-w-xs mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project.title}
              bg="#1a1a1a"
              textColor="#e0e0e0"
              borderColor={project.highlight ? "#39ff14" : "#333333"}
              shadowColor={project.highlight ? "#004400" : "#111111"}
              className={`p-6 flex flex-col gap-4 transition-all duration-300 hover:border-[#39ff14] hover:shadow-[0_0_20px_rgba(57,255,20,0.2)] ${
                project.highlight ? "ring-1 ring-[#39ff14]/20" : ""
              }`}
            >
              {/* Project icon + title */}
              <div className="flex items-start gap-3">
                <span className="text-3xl">{project.icon}</span>
                <div>
                  <h3 className="font-mono font-bold text-[#e0e0e0] text-base leading-tight">
                    {project.title}
                  </h3>
                  {project.highlight && (
                    <span className="font-mono text-xs text-[#39ff14] uppercase tracking-wider">
                      ★ Featured
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="font-mono text-xs text-[#a0a0a0] leading-relaxed flex-1">
                {project.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 font-mono text-xs border border-[#00e5ff]/40 text-[#00e5ff] bg-[#00e5ff]/5 uppercase tracking-wide"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  bg="#1a1a1a"
                  textColor="#39ff14"
                  borderColor="#39ff14"
                  shadow="#004400"
                  className="text-xs font-bold uppercase tracking-widest flex-1"
                  onClick={() => window.open(project.github, "_blank")}
                >
                  GitHub
                </Button>
                <Button
                  bg="#39ff14"
                  textColor="#000000"
                  borderColor="#000000"
                  shadow="#004400"
                  className="text-xs font-bold uppercase tracking-widest flex-1"
                  onClick={() => window.open(project.demo, "_blank")}
                >
                  Live Demo
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* View all CTA */}
        <div className="mt-12 text-center">
          <Button
            bg="#0d0d0d"
            textColor="#00e5ff"
            borderColor="#00e5ff"
            shadow="#003344"
            className="font-bold uppercase tracking-widest text-sm"
            onClick={() =>
              window.open("https://github.com/aksri648", "_blank")
            }
          >
            View All on GitHub →
          </Button>
        </div>
      </div>
    </section>
  );
}
