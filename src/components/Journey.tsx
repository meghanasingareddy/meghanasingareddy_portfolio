import { useState } from "react";
import { GraduationCap, Layers, Trophy } from "lucide-react";
import { journeyData, type JourneyItem } from "@/data/portfolioData";

type JourneyTab = "All" | JourneyItem["tab"];

const tabs: { label: JourneyTab; icon: typeof GraduationCap }[] = [
  { label: "All", icon: Layers },
  { label: "Education", icon: GraduationCap },
  { label: "Focus Areas", icon: Layers },
  { label: "Milestones", icon: Trophy },
];

export const Journey = () => {
  const [activeTab, setActiveTab] = useState<JourneyTab>("All");

  const items =
    activeTab === "All"
      ? journeyData
      : journeyData.filter((item) => item.tab === activeTab);

  return (
    <section id="journey" className="section">
      <div className="container-inner">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="section-label reveal">Journey</div>
            <h2 className="h-display reveal d1">
              Education &amp; <span className="text-[var(--olive)]">Focus</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 reveal d2">
            {tabs.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveTab(label)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors ${
                  activeTab === label
                    ? "bg-[var(--olive)] text-[var(--btn-fg)] font-semibold"
                    : "bg-[var(--bg-card)] text-[var(--fg-2)] border border-[var(--border-c)] hover:text-[var(--fg)] hover:border-[var(--olive-border)]"
                }`}
              >
                <Icon size={13} />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className={`surface-card p-6 flex flex-col justify-between ${
                idx % 2 === 1 ? "d1" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-[var(--olive-soft)] text-[var(--olive)] border border-[var(--olive-border)]">
                    {item.period}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-3)]">
                    {item.tab}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-[var(--fg)] leading-snug">
                  {item.title}
                </h3>
                <div className="font-mono text-xs text-[var(--olive)] mt-1 mb-3">
                  {item.subtitle}
                </div>

                <p className="text-sm text-[var(--fg-2)] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--border-c)] flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span key={tag} className="proj-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
