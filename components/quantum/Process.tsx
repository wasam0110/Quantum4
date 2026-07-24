import { Reveal } from "./Reveal";

/* ─── Data ───────────────────────────────────────────────────── */

const STEPS = [
  {
    n: 1,
    title: "Discovery Call",
    desc: "Free 30-min consultation — deep-dive into goals, timeline, requirements.",
    active: false,
  },
  {
    n: 2,
    title: "Proposal & Planning",
    desc: "Detailed proposal with scope, timeline, tech stack within 24 hours.",
    active: false,
  },
  {
    n: 3,
    title: "Design & Build",
    desc: "Weekly progress updates and live previews at every stage.",
    active: true,
  },
  {
    n: 4,
    title: "Test & Deploy",
    desc: "Rigorous QA across all devices + zero-downtime deployment.",
    active: false,
  },
  {
    n: 5,
    title: "Ongoing Support",
    desc: "14-day post-launch support included with every project.",
    active: false,
  },
] as const;

/* ─── Component ──────────────────────────────────────────────── */

export function Process() {
  return (
    <section id="process" className="relative py-[120px]">
      {/* Horizontal glow band */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[300px] -translate-y-1/2"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.06), transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="text-center">
          <Reveal>
            <div className="eyebrow gradient-text-static">HOW WE WORK</div>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display text-4xl font-bold text-white sm:text-[52px]">
              From Idea to Launch
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mx-auto mt-4 max-w-[600px] text-[18px] text-[color:var(--color-q-muted)]">
              A streamlined process that keeps you informed, on budget, and always moving forward.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Numbered step list */}
          <Reveal>
            <ol className="relative">
              {STEPS.map((step, i) => (
                <li key={step.n} className="relative flex gap-5 pb-10 last:pb-0">
                  {/* Dashed connector line */}
                  {i < STEPS.length - 1 && (
                    <span
                      className="absolute left-[17px] top-10 h-full w-px"
                      style={{
                        backgroundImage:
                          "linear-gradient(to bottom, rgba(124,58,237,0.3) 50%, transparent 50%)",
                        backgroundSize: "1px 8px",
                      }}
                    />
                  )}

                  {/* Step number bubble */}
                  <div
                    className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white"
                    style={{
                      background: step.active
                        ? "linear-gradient(135deg, #7c3aed, #06b6d4)"
                        : "rgba(255,255,255,0.04)",
                      border: step.active ? "none" : "1px solid rgba(124,58,237,0.4)",
                      boxShadow: step.active ? "0 0 20px rgba(124,58,237,0.5)" : "none",
                    }}
                  >
                    {step.n}
                  </div>

                  {/* Step text */}
                  <div className="min-w-0">
                    <h3
                      className={`font-display text-[18px] font-bold ${
                        step.active ? "gradient-text-static" : "text-white"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.7] text-[color:var(--color-q-muted)]">
                      {step.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Fake code editor / terminal block */}
          <Reveal delay={100}>
            <div
              className="overflow-hidden rounded-2xl"
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 0 40px rgba(124,58,237,0.15)",
              }}
            >
              {/* Window chrome */}
              <div
                className="flex items-center px-4 py-3"
                style={{
                  background: "#1a1a2e",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: "#FF5F57" }} />
                  <span className="h-3 w-3 rounded-full" style={{ background: "#FEBC2E" }} />
                  <span className="h-3 w-3 rounded-full" style={{ background: "#28C840" }} />
                </div>
                <div className="flex-1 text-center font-mono-q text-[13px] text-[color:var(--color-q-muted)]">
                  quantum4.config.js
                </div>
                <div className="w-12" />
              </div>

              {/* Syntax-highlighted code */}
              <pre
                className="overflow-x-auto p-7 font-mono-q text-[13px] leading-[1.8] sm:text-[14px]"
                style={{ background: "#0D0F1A", color: "#f1f5f9" }}
              >
                <span style={{ color: "#6B7280" }}>// quantum4.config.js</span>
                {"\n"}
                <span style={{ color: "#7C3AED" }}>const</span>
                {" "}
                <span style={{ color: "#F1F5F9" }}>project</span>
                {" "}
                <span style={{ color: "#64748B" }}>{"= {"}</span>
                {"\n  "}
                <span style={{ color: "#06B6D4" }}>client</span>
                {": "}
                <span style={{ color: "#A3E635" }}>&quot;Your Business&quot;</span>
                {",\n  "}
                <span style={{ color: "#06B6D4" }}>type</span>
                {": "}
                <span style={{ color: "#A3E635" }}>&quot;AI Calling Agent&quot;</span>
                {",\n  "}
                <span style={{ color: "#06B6D4" }}>timeline</span>
                {": "}
                <span style={{ color: "#A3E635" }}>&quot;7 days&quot;</span>
                {",\n  "}
                <span style={{ color: "#06B6D4" }}>status</span>
                {": "}
                <span style={{ color: "#A3E635" }}>&quot;in_progress&quot;</span>
                {",\n  "}
                <span style={{ color: "#06B6D4" }}>calls_handled</span>
                {": "}
                <span style={{ color: "#F59E0B" }}>2847</span>
                {",\n  "}
                <span style={{ color: "#06B6D4" }}>satisfaction</span>
                {": "}
                <span style={{ color: "#F59E0B" }}>99.2</span>
                {"\n"}
                <span style={{ color: "#64748B" }}>{"}"}</span>
                {"\n\n"}
                <span style={{ color: "#6B7280" }}>// deploying to production...</span>
                {"\n\n"}
                <span style={{ color: "#22c55e" }}>✓</span>
                {" Build complete — 2.1s\n"}
                <span style={{ color: "#22c55e" }}>✓</span>
                {" Tests passed — 142/142\n"}
                <span style={{ color: "#22c55e" }}>✓</span>
                {" Deployed to quantum4.io\n"}
                <span className="q-blink inline-block h-4 w-2 align-middle" style={{ background: "#f1f5f9" }} />
              </pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
