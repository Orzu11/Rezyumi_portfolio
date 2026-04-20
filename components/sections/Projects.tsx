"use client";
import { PROJECTS, SITE } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" style={{ background: "var(--ink)", padding: "100px 80px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        <div className="reveal" style={{ marginBottom: 16 }}>
          <span style={{ fontFamily: "var(--font-m)", fontSize: 10, letterSpacing: "0.25em", color: "rgba(212,175,55,0.5)", textTransform: "uppercase" }}>— 003 / Selected Work</span>
        </div>

        <div className="reveal" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 80, flexWrap: "wrap", gap: 24 }}>
          <h2 style={{ fontFamily: "var(--font-u)", fontWeight: 900, fontSize: "clamp(32px,5vw,68px)", letterSpacing: "-0.04em", lineHeight: 0.95, color: "var(--sand)" }}>
            Things I&apos;ve<br /><span style={{ color: "var(--gold)" }}>built.</span>
          </h2>
          <a href={SITE.github} target="_blank" rel="noreferrer"
            style={{ fontFamily: "var(--font-m)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(212,175,55,0.55)", textDecoration: "none", borderBottom: "1px solid rgba(212,175,55,0.2)", paddingBottom: 2, transition: "color 0.3s, border-color 0.3s" }}
            onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.color = "var(--gold)"; el.style.borderColor = "var(--gold)"; }}
            onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.color = "rgba(212,175,55,0.55)"; el.style.borderColor = "rgba(212,175,55,0.2)"; }}
          >
            All on GitHub ↗
          </a>
        </div>

        <div>
          {PROJECTS.map((p) => (
            <div key={p.num} className="reveal"
              style={{ display: "grid", gridTemplateColumns: "120px 1fr auto", gap: "0 40px", padding: "44px 0", borderTop: "1px solid rgba(212,175,55,0.08)", alignItems: "start", transition: "background 0.3s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.background = "rgba(212,175,55,0.02)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}
            >
              {/* left */}
              <div>
                <div style={{ fontFamily: "var(--font-u)", fontWeight: 900, fontSize: 52, color: "rgba(212,175,55,0.05)", letterSpacing: "-0.04em", lineHeight: 1, marginBottom: 14 }}>{p.num}</div>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 10, letterSpacing: "0.2em", color: "rgba(212,175,55,0.4)", textTransform: "uppercase", marginBottom: 8 }}>{p.year}</div>
                <span style={{ fontFamily: "var(--font-m)", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", padding: "3px 9px", border: "1px solid rgba(212,175,55,0.18)", color: "rgba(212,175,55,0.5)" }}>{p.tag}</span>
              </div>

              {/* middle */}
              <div>
                <h3 style={{ fontFamily: "var(--font-u)", fontWeight: 700, fontSize: "clamp(17px,2.5vw,28px)", letterSpacing: "-0.03em", color: "var(--sand)", marginBottom: 6, lineHeight: 1.1 }}>{p.title}</h3>
                <p style={{ fontFamily: "var(--font-c)", fontStyle: "italic", fontSize: 15, color: "rgba(212,175,55,0.5)", marginBottom: 14, letterSpacing: "0.02em" }}>{p.subtitle}</p>
                <p style={{ fontFamily: "var(--font-m)", fontSize: 12, color: "rgba(232,224,208,0.3)", lineHeight: 1.9, marginBottom: 20, maxWidth: 500 }}>{p.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.technologies.map((t) => (
                    <span key={t} style={{ fontFamily: "var(--font-m)", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", padding: "3px 9px", border: "1px solid rgba(212,175,55,0.15)", color: "rgba(212,175,55,0.45)" }}>{t}</span>
                  ))}
                </div>
              </div>

              {/* right */}
              <div style={{ paddingTop: 8 }}>
                <a href={p.githubUrl} target="_blank" rel="noreferrer"
                  style={{ fontFamily: "var(--font-m)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none", padding: "12px 22px", border: "1px solid rgba(212,175,55,0.3)", display: "inline-block", whiteSpace: "nowrap", transition: "all 0.3s" }}
                  onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "var(--gold)"; el.style.color = "var(--ink)"; }}
                  onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "transparent"; el.style.color = "var(--gold)"; }}
                >
                  View ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
