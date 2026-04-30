"use client";

import { Card, Bubble } from "pixel-retroui";

const stats = [
  { label: "Years of Experience", value: "3+" },
  { label: "Projects Completed", value: "20+" },
  { label: "Technologies Used", value: "15+" },
  { label: "Open Source Contributions", value: "10+" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-4 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="font-mono text-xs text-[#39ff14] uppercase tracking-widest mb-3">
            &gt; cat about.txt
          </p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-[#e0e0e0]">
            About <span className="neon-text">Me</span>
          </h2>
          <div className="pixel-divider mt-6 max-w-xs mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Avatar + chat bubbles */}
          <div className="flex flex-col gap-4">
            {/* Avatar block */}
            <div className="pixel-border bg-[#1a1a1a] p-6 flex flex-col items-center gap-4">
              <div className="w-28 h-28 bg-[#39ff14]/10 border-2 border-[#39ff14] flex items-center justify-center">
                <span className="text-5xl select-none">👨‍💻</span>
              </div>
              <div className="text-center">
                <p className="font-mono font-bold text-[#e0e0e0] text-lg">
                  Akshat Srivastava
                </p>
                <p className="font-mono text-xs text-[#39ff14] uppercase tracking-wider mt-1">
                  Full Stack Web Developer
                </p>
              </div>
            </div>

            {/* Chat bubbles */}
            <div className="flex flex-col gap-3 mt-2">
              <Bubble
                direction="right"
                bg="#1a1a1a"
                textColor="#e0e0e0"
                borderColor="#39ff14"
              >
                <span className="font-mono text-sm">
                  I love building products that scale 🚀
                </span>
              </Bubble>
              <Bubble
                direction="left"
                bg="#1a1a1a"
                textColor="#e0e0e0"
                borderColor="#00e5ff"
              >
                <span className="font-mono text-sm">
                  Clean code is not a luxury, it&apos;s a necessity ✨
                </span>
              </Bubble>
              <Bubble
                direction="right"
                bg="#1a1a1a"
                textColor="#e0e0e0"
                borderColor="#39ff14"
              >
                <span className="font-mono text-sm">
                  Always learning, always shipping 💡
                </span>
              </Bubble>
            </div>
          </div>

          {/* Right: Bio + stats */}
          <div className="flex flex-col gap-8">
            <Card
              bg="#1a1a1a"
              textColor="#e0e0e0"
              borderColor="#39ff14"
              shadowColor="#004400"
              className="p-6"
            >
              <p className="font-mono text-sm leading-relaxed text-[#c0c0c0] mb-4">
                I&apos;m a <span className="text-[#39ff14]">Full Stack Web Developer</span> with
                deep expertise in building scalable web applications, designing
                distributed systems, and deploying cloud-native architectures.
              </p>
              <p className="font-mono text-sm leading-relaxed text-[#c0c0c0] mb-4">
                My passion lies at the intersection of{" "}
                <span className="text-[#00e5ff]">elegant frontend experiences</span> and
                <span className="text-[#00e5ff]"> robust backend systems</span>. I
                specialize in React/Next.js on the frontend and
                Node.js/Go on the backend, with a strong focus on
                performance and reliability.
              </p>
              <p className="font-mono text-sm leading-relaxed text-[#c0c0c0]">
                When I&apos;m not coding, I&apos;m exploring{" "}
                <span className="text-[#39ff14]">system design patterns</span>, contributing
                to open-source, or studying the latest cloud technologies.
              </p>
            </Card>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="pixel-border-cyan bg-[#1a1a1a] p-4 text-center"
                >
                  <p className="font-mono text-2xl font-bold neon-text-cyan">
                    {stat.value}
                  </p>
                  <p className="font-mono text-xs text-[#a0a0a0] mt-1 uppercase tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
