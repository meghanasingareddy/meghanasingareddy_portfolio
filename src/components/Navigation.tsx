import { useState, useEffect } from "react";
import { Menu, X, Github, Code2 } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { profileInfo } from "@/data/portfolioData";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id], div[id='home']");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="container-inner h-16 flex items-center justify-between">
          <a
            href="#home"
            className="nav-logo"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#home");
            }}
          >
            Meghana Reddy<span className="text-[var(--olive)]">.</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`nav-link ${active === item.href ? "active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profileInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="hidden sm:inline-flex items-center justify-center w-[2.15rem] h-[2.15rem] rounded-[0.5rem] border border-[var(--border-c)] text-[var(--fg-2)] hover:text-[var(--fg)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] transition-colors"
            >
              <Github size={15} />
            </a>

            <a
              href={profileInfo.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode profile"
              title="LeetCode"
              className="hidden sm:inline-flex items-center justify-center w-[2.15rem] h-[2.15rem] rounded-[0.5rem] border border-[var(--border-c)] text-[var(--fg-2)] hover:text-[var(--fg)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-hover)] transition-colors"
            >
              <Code2 size={15} />
            </a>

            <ThemeToggle />

            <button
              className="md:hidden inline-flex items-center justify-center w-[2.15rem] h-[2.15rem] rounded-[0.5rem] border border-[var(--border-c)] text-[var(--fg)]"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="mob-menu">
          <button
            className="absolute top-5 right-5 p-2 rounded-lg border border-[var(--border-c)] text-[var(--fg)]"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>

          <div className="font-mono text-xs uppercase tracking-widest text-[var(--olive)] mb-5">
            Menu
          </div>

          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                className="mob-nav-item"
                onClick={() => scrollTo(item.href)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profileInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              GitHub ↗
            </a>
            <a
              href={profileInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
