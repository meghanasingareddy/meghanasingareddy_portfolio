import { useState } from "react";
import { Check, Copy, Cpu, Globe, ShieldCheck, Code2 } from "lucide-react";
import { toast } from "sonner";
import { profileInfo } from "@/data/portfolioData";

const focusPillars = [
  {
    icon: ShieldCheck,
    title: "Federated Learning Security",
    description:
      "Designing intrusion detection layers and traffic classifiers to defend IIoT networks from Sybil collusion attacks.",
  },
  {
    icon: Cpu,
    title: "Computer Vision Pipelines",
    description:
      "Training custom YOLOv8 models and OpenCV preprocessing workflows for real-time road analysis.",
  },
  {
    icon: Globe,
    title: "Full-Stack Web & P2P Systems",
    description:
      "Building responsive React, TypeScript, Django, and Flutter applications backed by clean architecture.",
  },
  {
    icon: Code2,
    title: "Algorithmic Problem Solving",
    description:
      "200+ data structures and algorithms problems solved across graphs, dynamic programming, and trees.",
  },
];

export const About = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileInfo.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: profileInfo.email,
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info(profileInfo.email);
    }
  };

  return (
    <section id="about" className="section">
      <div className="container-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5 reveal">
            <div className="section-label">About</div>
            <h2 className="h-display mb-6">
              Engineering <span className="text-[var(--olive)]">with clarity</span>
            </h2>

            <div className="space-y-4 text-[var(--fg-2)] text-sm sm:text-[0.97rem] leading-[1.75]">
              {profileInfo.bioParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={copyEmail}
                className="btn-ghost !text-xs font-mono"
              >
                {copied ? (
                  <Check size={14} className="text-[var(--olive)]" />
                ) : (
                  <Copy size={14} />
                )}
                {copied ? "Copied email" : profileInfo.email}
              </button>
            </div>
          </div>

          {/* Right Focus Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 reveal d1">
            {focusPillars.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="surface-card p-6 flex flex-col justify-between hover:-translate-y-0.5"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[var(--olive-soft)] border border-[var(--olive-border)] flex items-center justify-center text-[var(--olive)] mb-4">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display font-bold text-base text-[var(--fg)] mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-[var(--fg-2)] leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
