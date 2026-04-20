"use client";
import { SKILL_GROUPS, ALL_SKILLS } from "@/lib/data";

export default function Skills() {
  const ticker = [...ALL_SKILLS, ...ALL_SKILLS];

  return (
    <section id="skills">
      {/* marquee */}
      <div style={{ borderTop: "1px solid rgba(212,175,55,0.1)", borderBottom: "1px solid rgba(212,175,55,0.1)", overflow: "hidden", padding: "15px 0", background: "var(--ink)" }}>
        <div className="mq">
          {ticker.map((name, i) => (
            <span key={i} style={{ fontFamily: "var(--font-m)", fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", color: i % 3 === 0 ? "var(--gold)" : "rgba(232,224,208,0.18)", whiteSpace: "nowrap" }}>
              {name} <span style={{ color: "rgba(212,175,55,0.2)", marginLeft: 24 }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      <div style={{ background: "var(--ink2)", padding: "100px 80px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>

          {/* label */}
          <div className="reveal" style={{ marginBottom: 16 }}>
            <span style={{ fontFamily: "var(--font-m)", fontSize: 10, letterSpacing: "0.25em", color: "rgba(212,175,55,0.5)", textTransform: "uppercase" }}>— 002 / Capabilities</span>
          </div>

          <div className="reveal" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 72, flexWrap: "wrap", gap: 32 }}>
            <h2 style={{ fontFamily: "var(--font-u)", fontWeight: 900, fontSize: "clamp(32px,5vw,68px)", letterSpacing: "-0.04em", lineHeight: 0.95, color: "var(--sand)" }}>
              What I<br /><span style={{ color: "var(--gold)" }}>master.</span>
            </h2>
            <p style={{ fontFamily: "var(--font-c)", fontStyle: "italic", fontSize: 19, color: "rgba(232,224,208,0.38)", maxWidth: 300, lineHeight: 1.6, fontWeight: 300 }}>
              Every tool chosen with purpose. Every line written with intent.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 2 }}>
            {SKILL_GROUPS.map((g, idx) => (
              <div key={g.num} className="reveal"
                style={{ padding: "36px 32px", background: idx % 2 === 0 ? "var(--ink3)" : "var(--ink2)", border: "1px solid rgba(212,175,55,0.07)", position: "relative", overflow: "hidden", transition: "border-color 0.3s, background 0.3s" }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = "rgba(212,175,55,0.3)"; el.style.background = "#161410"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = "rgba(212,175,55,0.07)"; el.style.background = idx % 2 === 0 ? "var(--ink3)" : "var(--ink2)"; }}
              >
                <span style={{ position: "absolute", top: 16, right: 20, fontFamily: "var(--font-u)", fontWeight: 900, fontSize: 68, color: "rgba(212,175,55,0.03)", lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>{g.num}</span>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, letterSpacing: "0.2em", color: "rgba(212,175,55,0.5)", textTransform: "uppercase", marginBottom: 18 }}>{g.num}</div>
                <h3 style={{ fontFamily: "var(--font-u)", fontWeight: 700, fontSize: 19, letterSpacing: "-0.02em", color: "var(--sand)", marginBottom: 10 }}>{g.title}</h3>
                <p style={{ fontFamily: "var(--font-c)", fontStyle: "italic", fontSize: 15, color: "rgba(232,224,208,0.32)", marginBottom: 24, lineHeight: 1.6 }}>{g.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {g.skills.map((s) => (
                    <span key={s} style={{ fontFamily: "var(--font-m)", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", padding: "4px 10px", border: "1px solid rgba(212,175,55,0.18)", color: "rgba(212,175,55,0.6)", background: "rgba(212,175,55,0.05)" }}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
