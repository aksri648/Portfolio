"use client";

import { useState } from "react";
import { Input, TextArea, Button, Card } from "pixel-retroui";

const contactInfo = [
  { icon: "📧", label: "Email", value: "akshat@example.com", href: "mailto:akshat@example.com" },
  { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/akshat", href: "https://linkedin.com/in/akshat" },
  { icon: "🐙", label: "GitHub", value: "github.com/aksri648", href: "https://github.com/aksri648" },
  { icon: "🐦", label: "Twitter", value: "@akshat_dev", href: "https://twitter.com/akshat_dev" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 px-4 bg-[#111111]">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="font-mono text-xs text-[#39ff14] uppercase tracking-widest mb-3">
            &gt; nc akshat.dev 80
          </p>
          <h2 className="font-mono text-3xl md:text-4xl font-bold text-[#e0e0e0]">
            Get In <span className="neon-text">Touch</span>
          </h2>
          <div className="pixel-divider mt-6 max-w-xs mx-auto" />
          <p className="font-mono text-sm text-[#a0a0a0] mt-6 max-w-xl mx-auto">
            Have a project in mind or want to discuss a full-time opportunity?
            I&apos;d love to hear from you. Let&apos;s build something great together!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="flex flex-col gap-6">
            <h3 className="font-mono font-bold text-[#39ff14] uppercase tracking-wider text-sm">
              &gt; Connection Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Card
                    bg="#1a1a1a"
                    textColor="#e0e0e0"
                    borderColor="#333333"
                    shadowColor="#111111"
                    className="p-4 flex items-center gap-3 group-hover:border-[#39ff14] transition-colors duration-200"
                  >
                    <span className="text-2xl">{info.icon}</span>
                    <div>
                      <p className="font-mono text-xs text-[#39ff14] uppercase tracking-wider">
                        {info.label}
                      </p>
                      <p className="font-mono text-xs text-[#a0a0a0] group-hover:text-[#e0e0e0] transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </Card>
                </a>
              ))}
            </div>

            {/* Terminal-style block */}
            <div className="pixel-border bg-[#0d0d0d] p-5 font-mono text-xs text-[#39ff14] leading-relaxed">
              <p className="text-[#a0a0a0]">$ whoami</p>
              <p className="mt-1">akshat_srivastava</p>
              <p className="text-[#a0a0a0] mt-3">$ cat status.txt</p>
              <p className="mt-1">
                ✅ Open to full-time roles
                <br />
                ✅ Available for freelance projects
                <br />
                ✅ Interested in open-source collaboration
                <br />
                ✅ Based in India 🇮🇳 (Remote friendly)
              </p>
              <p className="text-[#a0a0a0] mt-3">$ echo $RESPONSE_TIME</p>
              <p className="mt-1 cursor-blink">Usually within 24 hours</p>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <h3 className="font-mono font-bold text-[#39ff14] uppercase tracking-wider text-sm mb-6">
              &gt; Send a Message
            </h3>

            {submitted ? (
              <Card
                bg="#1a1a1a"
                textColor="#39ff14"
                borderColor="#39ff14"
                shadowColor="#004400"
                className="p-8 text-center"
              >
                <p className="font-mono text-4xl mb-4">✅</p>
                <p className="font-mono font-bold text-[#39ff14] text-lg mb-2">
                  Message Sent!
                </p>
                <p className="font-mono text-sm text-[#a0a0a0]">
                  Thanks for reaching out. I&apos;ll get back to you soon!
                </p>
              </Card>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-xs text-[#a0a0a0] uppercase tracking-wider">
                      Name *
                    </label>
                    <Input
                      placeholder="Your name"
                      bg="#1a1a1a"
                      textColor="#e0e0e0"
                      borderColor="#39ff14"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      className="font-mono text-sm w-full"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-xs text-[#a0a0a0] uppercase tracking-wider">
                      Email *
                    </label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      bg="#1a1a1a"
                      textColor="#e0e0e0"
                      borderColor="#39ff14"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      className="font-mono text-sm w-full"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-xs text-[#a0a0a0] uppercase tracking-wider">
                    Subject *
                  </label>
                  <Input
                    placeholder="What's this about?"
                    bg="#1a1a1a"
                    textColor="#e0e0e0"
                    borderColor="#39ff14"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    required
                    className="font-mono text-sm w-full"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-xs text-[#a0a0a0] uppercase tracking-wider">
                    Message *
                  </label>
                  <TextArea
                    placeholder="Tell me about your project or opportunity..."
                    bg="#1a1a1a"
                    textColor="#e0e0e0"
                    borderColor="#39ff14"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    rows={5}
                    className="font-mono text-sm w-full resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  bg="#39ff14"
                  textColor="#000000"
                  borderColor="#000000"
                  shadow="#004400"
                  className="font-bold uppercase tracking-widest text-sm w-full mt-2"
                >
                  Send Message →
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
