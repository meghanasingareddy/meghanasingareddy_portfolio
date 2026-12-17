import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Code2, Copy, Github, Linkedin, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { profileInfo } from "@/data/portfolioData";

const contactLinks = [
  {
    label: "Email",
    value: profileInfo.email,
    href: `mailto:${profileInfo.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "GitHub",
    value: "@meghanasingareddy",
    href: profileInfo.github,
    icon: Github,
    external: true,
  },
  {
    label: "LeetCode",
    value: "200+ Problems Solved",
    href: profileInfo.leetcode,
    icon: Code2,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Meghana Reddy Singareddy",
    href: profileInfo.linkedin,
    icon: Linkedin,
    external: true,
  },
];

export const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileInfo.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info(profileInfo.email);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Meghana,\n\n${message.trim()}\n\nBest,\n${name.trim()} (${email.trim()})`
    );

    toast.success("Opening your mail client with your message", {
      description: `To: ${profileInfo.email}`,
    });

    window.location.href = `mailto:${profileInfo.email}?subject=${subject}&body=${body}`;
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="section">
      <div className="container-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column */}
          <div className="lg:col-span-6">
            <div className="section-label reveal">Contact</div>

            <h2 className="font-display font-extrabold text-[clamp(2.4rem,5.5vw,4rem)] tracking-[-0.03em] leading-[0.98] text-[var(--fg)] mb-5 reveal d1">
              Let&apos;s build
              <br />
              <span className="text-[var(--olive)]">something together.</span>
            </h2>

            <p className="text-[var(--fg-2)] text-sm sm:text-base leading-relaxed max-w-[44ch] mb-6 reveal d2">
              Open to AI/ML and Software Engineering internships as well as collaborative projects.
            </p>

            <div className="mb-8 reveal d2">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg surface-card font-mono text-xs text-[var(--fg)]"
              >
                <span>{profileInfo.email}</span>
                {copied ? (
                  <Check size={14} className="text-[var(--olive)]" />
                ) : (
                  <Copy size={14} className="text-[var(--fg-3)]" />
                )}
              </button>
            </div>

            <div className="divide-y divide-[var(--border-c)] border-t border-b border-[var(--border-c)] reveal d3">
              {contactLinks.map(({ label, value, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between py-4 text-[var(--fg-2)] hover:text-[var(--fg)] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-lg border border-[var(--border-c)] bg-[var(--bg-card)] flex items-center justify-center group-hover:border-[var(--olive-border)] group-hover:text-[var(--olive)] transition-colors">
                      <Icon size={16} />
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-3)]">
                        {label}
                      </div>
                      <div className="text-sm font-medium text-[var(--fg)]">{value}</div>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[var(--fg-3)] group-hover:text-[var(--olive)] transition-colors"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right column: Direct Message Form */}
          <div className="lg:col-span-6 reveal d2">
            <form onSubmit={handleSubmit} className="surface-card p-6 sm:p-8 space-y-5">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--olive)] mb-1">
                  Message
                </div>
                <h3 className="font-display font-bold text-xl text-[var(--fg)]">
                  Send a note
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--fg-3)] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-c)] text-sm text-[var(--fg)] placeholder:text-[var(--fg-3)] focus:outline-none focus:border-[var(--olive)] transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[var(--fg-3)] mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-c)] text-sm text-[var(--fg)] placeholder:text-[var(--fg-3)] focus:outline-none focus:border-[var(--olive)] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[var(--fg-3)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-c)] text-sm text-[var(--fg)] placeholder:text-[var(--fg-3)] focus:outline-none focus:border-[var(--olive)] transition-colors resize-none"
                />
              </div>

              <button type="submit" className="btn-primary w-full py-3">
                <Send size={15} />
                Compose Email
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
