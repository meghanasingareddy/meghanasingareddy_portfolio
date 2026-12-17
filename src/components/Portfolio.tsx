import { useState, useEffect } from "react";
import { ArrowUpRight, ExternalLink, Github, X, BarChart3 } from "lucide-react";
import { projectsData, type ProjectItem } from "@/data/portfolioData";

const categories = [
  "All",
  "Computer Vision",
  "AI & Security",
  "Full-Stack & Data",
  "Mobile / P2P",
] as const;

const DataDockPreview = () => (
  <div className="w-full h-full flex flex-col justify-between p-6 bg-[var(--bg-elevated)] text-[var(--fg)] select-none">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 font-mono text-xs text-[var(--olive)]">
        <BarChart3 size={15} />
        <span>DataDock · Statathon</span>
      </div>
      <span className="font-mono text-[11px] text-[var(--fg-3)]">EDA Pipeline</span>
    </div>

    <div className="flex items-end gap-2 h-28 pt-4">
      {[34, 62, 48, 84, 68, 92, 58, 76, 52, 86].map((h, idx) => (
        <div
          key={idx}
          className="flex-1 rounded-t"
          style={{
            height: `${h}%`,
            backgroundColor: idx % 2 === 0 ? "var(--olive)" : "var(--olive-border)",
          }}
        />
      ))}
    </div>

    <div className="font-mono text-[11px] text-[var(--fg-3)] pt-2 border-t border-[var(--border-c)]">
      Python · Pandas · Matplotlib · Seaborn
    </div>
  </div>
);

interface ProjectPinCardProps {
  proj: ProjectItem;
  isFeaturedFirst: boolean;
  onSelect: (proj: ProjectItem) => void;
}

const ProjectPinCard = ({ proj, isFeaturedFirst, onSelect }: ProjectPinCardProps) => {
  return (
    <div
      className={`pin-wrapper py-4 ${isFeaturedFirst ? "lg:col-span-2" : ""}`}
      onClick={() => onSelect(proj)}
    >
      {/* 3D Pin floating stem & ripple (appears when card tilts back on hover) */}
      <div className="pin-perspective" aria-hidden="true">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Top floating label pill */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[var(--bg-card-solid)] border border-[var(--olive-border)] shadow-md">
              <span className="font-mono text-[11px] font-semibold text-[var(--fg)]">
                Open {proj.title}
              </span>
              <ArrowUpRight size={12} className="text-[var(--olive)]" />
            </div>
          </div>

          {/* Pulsing concentric rings at pin drop point */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="pin-ripple" />
            <div className="pin-ripple" style={{ animationDelay: "1.2s" }} />
            <div className="pin-ripple" style={{ animationDelay: "2.4s" }} />
          </div>

          {/* Vertical pin beam connecting pill to card center */}
          <div
            className="absolute left-1/2 bottom-1/2 -translate-x-1/2 w-[1.5px] h-[42%]"
            style={{
              background:
                "linear-gradient(to bottom, transparent, var(--olive), var(--olive))",
            }}
          />
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[var(--olive)] shadow-sm"
          />
        </div>
      </div>

      {/* Tilting Card Stage (falls back rotateX(40deg) on hover) */}
      <article
        className={`pin-card-stage surface-card group cursor-pointer overflow-hidden flex flex-col justify-between h-full ${
          isFeaturedFirst ? "lg:grid lg:grid-cols-12" : ""
        }`}
      >
        {/* Preview */}
        <div
          className={`relative overflow-hidden bg-[var(--bg-elevated)] border-b lg:border-b-0 ${
            isFeaturedFirst
              ? "lg:col-span-6 lg:border-r border-[var(--border-c)] aspect-[16/10] lg:aspect-auto lg:min-h-[300px]"
              : "aspect-[16/10] border-b border-[var(--border-c)]"
          }`}
        >
          {proj.image ? (
            <img
              src={proj.image}
              alt={proj.title}
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <DataDockPreview />
          )}

          <div className="absolute top-3.5 left-3.5 pointer-events-none">
            <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#141413]/80 text-[#edebe4] backdrop-blur-sm border border-white/15">
              {proj.number} · {proj.category}
            </span>
          </div>
        </div>

        {/* Content */}
        <div
          className={`p-6 sm:p-7 flex flex-col justify-between ${
            isFeaturedFirst ? "lg:col-span-6" : "flex-1"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--olive)]">
                {proj.tagline}
              </span>
              <span className="font-mono text-[11px] text-[var(--fg-3)]">
                {proj.year}
              </span>
            </div>

            <h3 className="font-display font-extrabold text-2xl text-[var(--fg)] group-hover:text-[var(--olive)] transition-colors mb-2.5">
              {proj.title}
            </h3>

            <p className="text-sm text-[var(--fg-2)] leading-relaxed mb-4">
              {proj.overview}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {proj.tech.map((t) => (
                <span key={t} className="proj-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border-c)] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(proj);
              }}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--fg)] hover:text-[var(--olive)] transition-colors"
            >
              Case Study
              <ArrowUpRight size={14} />
            </button>

            <a
              href={proj.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-c)] text-xs font-mono text-[var(--fg-2)] hover:text-[var(--fg)] hover:border-[var(--olive-border)] transition-colors"
            >
              <Github size={13} />
              Source
            </a>
          </div>
        </div>
      </article>
    </div>
  );
};

export const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    if (activeProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [activeProject]);

  const filteredProjects =
    selectedCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <>
      <section id="projects" className="section">
        <div className="container-inner">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="section-label reveal">Projects</div>
              <h2 className="h-display reveal d1">
                Selected <span className="text-[var(--olive)]">Work</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2 reveal d2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors ${
                    selectedCategory === cat
                      ? "bg-[var(--olive)] text-[var(--btn-fg)] font-semibold"
                      : "bg-[var(--bg-card)] text-[var(--fg-2)] border border-[var(--border-c)] hover:text-[var(--fg)] hover:border-[var(--olive-border)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProjects.map((proj, idx) => {
              const isFeaturedFirst =
                selectedCategory === "All" && idx === 0 && filteredProjects.length % 2 === 1;

              return (
                <ProjectPinCard
                  key={proj.id}
                  proj={proj}
                  isFeaturedFirst={isFeaturedFirst}
                  onSelect={setActiveProject}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      {activeProject && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setActiveProject(null)}
        >
          <div className="modal-box">
            <button
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-[#141413]/80 text-[#edebe4] border border-white/20 flex items-center justify-center hover:bg-[#141413] transition-colors"
              onClick={() => setActiveProject(null)}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div className="w-full h-56 sm:h-72 overflow-hidden bg-[var(--bg-elevated)] border-b border-[var(--border-c)]">
              {activeProject.image ? (
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <DataDockPreview />
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-[var(--olive-soft)] text-[var(--olive)] border border-[var(--olive-border)]">
                  {activeProject.number} · {activeProject.category}
                </span>
                <span className="font-mono text-[11px] text-[var(--fg-3)]">
                  {activeProject.year}
                </span>
              </div>

              <h2 className="h-lg mb-2">{activeProject.title}</h2>
              <p className="text-sm text-[var(--fg-2)] leading-relaxed mb-6">
                {activeProject.overview}
              </p>

              <div className="flex flex-wrap gap-3 mb-7">
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !py-2 !px-4 !text-xs"
                >
                  <Github size={14} /> View on GitHub
                </a>
                {activeProject.live && (
                  <a
                    href={activeProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost !py-2 !px-4 !text-xs"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}
              </div>

              <div className="h-px bg-[var(--border-c)] my-6" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-4 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-c)]">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--olive)] mb-2">
                    Problem
                  </div>
                  <p className="text-sm text-[var(--fg-2)] leading-relaxed">
                    {activeProject.problem}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-c)]">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--olive)] mb-2">
                    Solution
                  </div>
                  <p className="text-sm text-[var(--fg-2)] leading-relaxed">
                    {activeProject.solution}
                  </p>
                </div>
              </div>

              <div className="h-px bg-[var(--border-c)] my-6" />

              <div className="mb-6">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--olive)] mb-3">
                  Key Features
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeProject.features.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[var(--fg-2)]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--olive)] mt-2 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--olive)] mb-3">
                  Technologies
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tech.map((t) => (
                    <span key={t} className="proj-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Portfolio;
