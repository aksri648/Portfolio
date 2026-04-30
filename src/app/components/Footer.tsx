export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0d0d0d] border-t-2 border-[#39ff14] py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="font-mono">
            <p className="text-[#39ff14] font-bold text-lg neon-text">&gt;_ Akshat Srivastava</p>
            <p className="text-xs text-[#a0a0a0] uppercase tracking-widest mt-1">
              Full Stack Developer · System Design · Cloud
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap justify-center gap-4">
            {["#hero", "#about", "#skills", "#projects", "#contact"].map(
              (href) => (
                <a
                  key={href}
                  href={href}
                  className="font-mono text-xs text-[#a0a0a0] hover:text-[#39ff14] uppercase tracking-wider transition-colors"
                >
                  {href.replace("#", "")}
                </a>
              )
            )}
          </nav>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {[
              { label: "GH", href: "https://github.com/aksri648" },
              { label: "LI", href: "https://linkedin.com/in/akshat" },
              { label: "TW", href: "https://twitter.com/akshat_dev" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#a0a0a0] hover:text-[#39ff14] border border-[#333] hover:border-[#39ff14] px-2 py-1 transition-colors uppercase"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pixel-divider mt-6 mb-4" />
        <div className="text-center font-mono text-xs text-[#555]">
          <p>
            © {currentYear} Akshat Srivastava · Built with{" "}
            <span className="text-[#39ff14]">Next.js</span> &amp;{" "}
            <span className="text-[#39ff14]">RetroUI</span>
          </p>
          <p className="mt-1 text-[#333]">
            &gt; Made with ❤️ and lots of ☕
          </p>
        </div>
      </div>
    </footer>
  );
}
