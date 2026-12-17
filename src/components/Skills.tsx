import { useState } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { radarData, skillsData } from "@/data/portfolioData";

export const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeAxis, setActiveAxis] = useState(radarData[0]);

  const categories = ["All", ...skillsData.map((g) => g.shortLabel)];
  const visibleGroups =
    selectedCategory === "All"
      ? skillsData
      : skillsData.filter((g) => g.shortLabel === selectedCategory);

  return (
    <section id="skills" className="section">
      <div className="container-inner">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="section-label reveal">Skills</div>
            <h2 className="h-display reveal d1">
              Technical <span className="text-[var(--olive)]">Toolkit</span>
            </h2>
          </div>

          <p className="text-sm text-[var(--fg-2)] max-w-md reveal d2">
            Core languages, machine learning frameworks, and full-stack tools used across my projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Olive Radar Chart */}
          <div className="lg:col-span-5 surface-card p-6 reveal">
            <div className="mb-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--olive)]">
                Capability Overview
              </div>
              <h3 className="font-display font-bold text-lg text-[var(--fg)] mt-1">
                Domain Balance
              </h3>
            </div>

            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="74%" data={radarData}>
                  <PolarGrid stroke="var(--border-c)" />
                  <PolarAngleAxis
                    dataKey="axis"
                    tick={{
                      fill: "var(--fg-2)",
                      fontSize: 11,
                      fontFamily: "JetBrains Mono, monospace",
                    }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={false}
                    axisLine={false}
                  />
                  <Radar
                    name="Strength"
                    dataKey="score"
                    stroke="var(--olive)"
                    strokeWidth={2}
                    fill="var(--olive)"
                    fillOpacity={0.24}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--bg-card-solid)",
                      border: "1px solid var(--border-c)",
                      borderRadius: "0.5rem",
                      fontSize: "12px",
                      fontFamily: "JetBrains Mono, monospace",
                      color: "var(--fg)",
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-2 pt-4 border-t border-[var(--border-c)]">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {radarData.map((item) => (
                  <button
                    key={item.axis}
                    type="button"
                    onClick={() => setActiveAxis(item)}
                    className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors ${
                      activeAxis.axis === item.axis
                        ? "bg-[var(--olive)] text-[var(--btn-fg)] font-semibold"
                        : "bg-[var(--bg-elevated)] text-[var(--fg-2)] hover:text-[var(--fg)] border border-[var(--border-c)]"
                    }`}
                  >
                    {item.axis}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[var(--fg-2)] leading-relaxed">
                <span className="font-mono font-semibold text-[var(--fg)]">
                  {activeAxis.axis}:{" "}
                </span>
                {activeAxis.detail}
              </p>
            </div>
          </div>

          {/* Right: Filterable Tech Stack Cards */}
          <div className="lg:col-span-7 reveal d1">
            <div className="flex flex-wrap gap-2 mb-5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors ${
                    selectedCategory === cat
                      ? "bg-[var(--olive)] text-[var(--btn-fg)] font-semibold"
                      : "bg-[var(--bg-card)] text-[var(--fg-2)] border border-[var(--border-c)] hover:border-[var(--olive-border)] hover:text-[var(--fg)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {visibleGroups.map((group) => (
                <div key={group.category} className="surface-card p-5">
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--olive)]">
                      {group.category}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--fg-3)]">
                      {group.items.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item.name} className="proj-tag">
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
