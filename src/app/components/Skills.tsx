"use client";

import { ProgressBar } from "pixel-retroui";

const skillCategories = [
  {
    title: "Frontend",
    icon: "🖥️",
    skills: [
      { name: "React / Next.js", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML / CSS", level: 95 },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Node.js / Express", level: 90 },
      { name: "Go (Golang)", level: 75 },
      { name: "REST APIs", level: 92 },
      { name: "GraphQL", level: 78 },
    ],
  },
  {
    title: "Databases",
    icon: "🗄️",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 83 },
      { name: "Redis", level: 80 },
      { name: "Elasticsearch", level: 70 },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️",
    skills: [
      { name: "AWS (EC2, S3, Lambda)", level: 85 },
      { name: "Docker / Kubernetes", level: 82 },
      { name: "CI/CD Pipelines", level: 80 },
      { name: "Terraform", level: 70 },
    ],
  },
  {
    title: "System Design",
    icon: "🏗️",
    skills: [
      { name: "Microservices", level: 85 },
      { name: "Message Queues (Kafka)", level: 78 },
      { name: "Load Balancing", level: 80 },
      { name: "Caching Strategies", level: 82 },
    ],
  },
  {
    title: "Tools",
    icon: "🛠️",
    skills: [
      { name: "Git / GitHub", level: 95 },
      { name: "Linux / Bash", level: 85 },
      { name: "Postman / Swagger", level: 88 },
      { name: "Figma", level: 70 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="font-mono text-xs text-[#39ff14] uppercase tracking-widest mb-3">
            &gt; ls ./skills/
          </p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-[#e0e0e0]">
            Tech <span className="neon-text">Stack</span>
          </h2>
          <div className="pixel-divider mt-6 max-w-xs mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="pixel-border bg-[#1a1a1a] p-6 flex flex-col gap-5 hover:shadow-[0_0_20px_rgba(57,255,20,0.15)] transition-shadow duration-300"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-[#39ff14]/20">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="font-mono font-bold text-[#39ff14] uppercase tracking-wider text-sm">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-xs text-[#c0c0c0] uppercase tracking-wide">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-[#39ff14]">
                        {skill.level}%
                      </span>
                    </div>
                    <ProgressBar
                      progress={skill.level}
                      size="sm"
                      color="#39ff14"
                      borderColor="#004400"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
