import { profileInfo } from "@/data/portfolioData";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-9 border-t border-[var(--border-c)]">
      <div className="container-inner flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display font-bold text-sm text-[var(--fg)]">
          S Meghana Reddy<span className="text-[var(--olive)]">.</span>
        </div>

        <div className="font-mono text-xs text-[var(--fg-3)]">
          © {currentYear} · All rights reserved
        </div>

        <div className="flex flex-wrap justify-center gap-5 font-mono text-xs text-[var(--fg-2)]">
          <a href="#home" className="hover:text-[var(--olive)] transition-colors">
            Home
          </a>
          <a href="#projects" className="hover:text-[var(--olive)] transition-colors">
            Projects
          </a>
          <a
            href={profileInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--olive)] transition-colors"
          >
            GitHub
          </a>
          <a
            href={profileInfo.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--olive)] transition-colors"
          >
            LeetCode
          </a>
          <a
            href={profileInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--olive)] transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
