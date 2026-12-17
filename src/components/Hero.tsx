import { useEffect, useRef } from "react";
import { ArrowUpRight, Code2, Github, Linkedin, Mail } from "lucide-react";
import meghanaPhoto from "@/assets/meghana-photo.jpg";
import { profileInfo } from "@/data/portfolioData";

export const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Interactive 3D-like spring grid canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const mouse = { x: -1000, y: -1000 };
    const spacing = 50;

    interface Point {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      vx: number;
      vy: number;
    }

    const buildGrid = () => {
      const cols = Math.floor(width / spacing) + 2;
      const rows = Math.floor(height / spacing) + 2;
      const grid: Point[][] = [];
      for (let i = 0; i < cols; i++) {
        grid[i] = [];
        for (let j = 0; j < rows; j++) {
          grid[i][j] = {
            x: i * spacing,
            y: j * spacing,
            baseX: i * spacing,
            baseY: j * spacing,
            vx: 0,
            vy: 0,
          };
        }
      }
      return { grid, cols, rows };
    };

    let { grid: points, cols, rows } = buildGrid();

    const palette = {
      line: "rgba(237, 235, 228, 0.045)",
      accent: "rgba(143, 161, 101, 0.42)",
    };

    const readTokens = () => {
      const styles = getComputedStyle(document.documentElement);
      palette.line = styles.getPropertyValue("--grid-line").trim() || palette.line;
      palette.accent = styles.getPropertyValue("--grid-accent").trim() || palette.accent;
    };
    readTokens();

    const themeObserver = new MutationObserver(readTokens);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    let animationId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const mouseInfluenceRadius = 185;
      const spring = 0.05;
      const friction = 0.85;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const p = points[i][j];
          const dx = mouse.x - p.baseX;
          const dy = mouse.y - p.baseY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseInfluenceRadius) {
            const force = (mouseInfluenceRadius - dist) / mouseInfluenceRadius;
            const angle = Math.atan2(dy, dx);
            const targetX = p.baseX - Math.cos(angle) * force * 40;
            const targetY = p.baseY - Math.sin(angle) * force * 40;
            p.vx += (targetX - p.x) * spring;
            p.vy += (targetY - p.y) * spring;
          } else {
            p.vx += (p.baseX - p.x) * spring;
            p.vy += (p.baseY - p.y) * spring;
          }

          p.vx *= friction;
          p.vy *= friction;
          p.x += p.vx;
          p.y += p.vy;
        }
      }

      ctx.strokeStyle = palette.line;
      ctx.lineWidth = 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const p = points[i][j];
          if (i < cols - 1) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(points[i + 1][j].x, points[i + 1][j].y);
            ctx.stroke();
          }
          if (j < rows - 1) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(points[i][j + 1].x, points[i][j + 1].y);
            ctx.stroke();
          }

          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouseInfluenceRadius) {
            ctx.fillStyle = palette.accent;
            ctx.globalAlpha = ((mouseInfluenceRadius - dist) / mouseInfluenceRadius) * 0.65;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      const next = buildGrid();
      points = next.grid;
      cols = next.cols;
      rows = next.rows;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      themeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="home" className="hero-section">
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="container-inner relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--olive)] mb-4 reveal">
              {profileInfo.degree}
            </div>

            <h1 className="font-display font-extrabold tracking-[-0.035em] leading-[0.98] text-[clamp(2.6rem,6vw,4.75rem)] text-[var(--fg)] reveal d1">
              S Meghana Reddy
            </h1>

            <p className="mt-4 font-display font-medium text-lg sm:text-xl text-[var(--olive)] reveal d1">
              AI/ML Engineer &amp; Full-Stack Software Developer
            </p>

            <p className="mt-5 text-[var(--fg-2)] text-base sm:text-[1.03rem] leading-[1.75] max-w-[52ch] reveal d2">
              {profileInfo.bioShort}
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3 reveal d3">
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollTo("#projects")}
              >
                View Projects
                <ArrowUpRight size={16} />
              </button>

              <button
                type="button"
                className="btn-ghost"
                onClick={() => scrollTo("#contact")}
              >
                Get in Touch
              </button>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={profileInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                  className="w-10 h-10 rounded-[0.65rem] border border-[var(--border-c)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--fg-2)] hover:text-[var(--fg)] hover:border-[var(--olive-border)] transition-colors"
                >
                  <Github size={16} />
                </a>
                <a
                  href={profileInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="w-10 h-10 rounded-[0.65rem] border border-[var(--border-c)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--fg-2)] hover:text-[var(--fg)] hover:border-[var(--olive-border)] transition-colors"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={profileInfo.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  title="LeetCode"
                  className="w-10 h-10 rounded-[0.65rem] border border-[var(--border-c)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--fg-2)] hover:text-[var(--fg)] hover:border-[var(--olive-border)] transition-colors"
                >
                  <Code2 size={16} />
                </a>
                <a
                  href={`mailto:${profileInfo.email}`}
                  aria-label="Email"
                  title="Send Email"
                  className="w-10 h-10 rounded-[0.65rem] border border-[var(--border-c)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--fg-2)] hover:text-[var(--fg)] hover:border-[var(--olive-border)] transition-colors"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Circular portrait with rolling segmented olive rings (inspired by radnaabazar.com) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end reveal d2">
            <div className="relative w-[275px] h-[275px] sm:w-[340px] sm:h-[340px] flex items-center justify-center">
              {/* Outer segmented rolling ring */}
              <svg
                viewBox="0 0 360 360"
                className="absolute inset-0 w-full h-full ring-spin"
                aria-hidden="true"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="170"
                  fill="none"
                  stroke="var(--olive)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="16 28 72 26 14 34"
                  opacity="0.85"
                />
              </svg>

              {/* Inner counter-rotating subtle dashed ring */}
              <svg
                viewBox="0 0 360 360"
                className="absolute inset-0 w-full h-full ring-spin-reverse"
                aria-hidden="true"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="155"
                  fill="none"
                  stroke="var(--olive)"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeDasharray="8 32 42 36"
                  opacity="0.45"
                />
              </svg>

              {/* Clean circular photo */}
              <div className="relative w-[224px] h-[224px] sm:w-[276px] sm:h-[276px] rounded-full overflow-hidden border border-[var(--border-c)] bg-[var(--bg-card)] shadow-lg">
                <img
                  src={meghanaPhoto}
                  alt="S Meghana Reddy"
                  className="w-full h-full object-cover object-[50%_24%]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-column stat strip */}
        <div className="mt-14 pt-8 border-t border-[var(--border-c)] grid grid-cols-2 md:grid-cols-4 gap-6 reveal d4">
          {profileInfo.heroStats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-3">
              <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[var(--olive)]">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-[var(--fg-2)]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
