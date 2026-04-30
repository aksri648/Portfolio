"use client";

import { Button } from "pixel-retroui";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden"
    >
      {/* Animated background orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-[#39ff14]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-[#00e5ff]/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 border border-[#39ff14]/40 bg-[#39ff14]/10 rounded-none font-mono text-xs text-[#39ff14] uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-[#39ff14] animate-pulse" />
          Available for Work
        </div>

        {/* Main heading */}
        <h1 className="font-mono text-5xl md:text-7xl lg:text-8xl font-bold mb-4 leading-tight">
          <span className="text-[#e0e0e0]">Hi, I&apos;m</span>
          <br />
          <span className="neon-text cursor-blink">Akshat Srivastava</span>
        </h1>

        {/* Subtitle */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {["Full Stack Developer", "System Design", "Cloud"].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 font-mono text-sm border border-[#00e5ff]/50 text-[#00e5ff] bg-[#00e5ff]/10 uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="font-mono text-[#a0a0a0] text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Building scalable web applications and distributed systems.
          Passionate about clean code, system architecture, and cloud-native
          solutions.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Button
            bg="#39ff14"
            textColor="#000000"
            borderColor="#000000"
            shadow="#004400"
            className="font-bold uppercase tracking-widest text-sm px-6 py-2"
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            View Projects
          </Button>
          <Button
            bg="#0d0d0d"
            textColor="#00e5ff"
            borderColor="#00e5ff"
            shadow="#003344"
            className="font-bold uppercase tracking-widest text-sm px-6 py-2"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Contact Me
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 float-anim">
          <p className="font-mono text-xs text-[#39ff14]/60 uppercase tracking-widest mb-2">
            Scroll Down
          </p>
          <div className="mx-auto w-0.5 h-8 bg-gradient-to-b from-[#39ff14]/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
