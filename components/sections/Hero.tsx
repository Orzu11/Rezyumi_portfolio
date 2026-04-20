"use client";
import { useTypewriter } from "@/hooks/useTypewriter";
import { HERO_ROLES, HERO_STATS, SITE } from "@/lib/data";

export default function Hero() {
  const displayed = useTypewriter({ words: HERO_ROLES });

  return (
    <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "var(--ink)" }}>
      <div className="pgrid" />

      {/* orb */}
      <div className="float" style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)", top: "10%", right: "-5%", pointerEvents: "none" }} />

      {/* rings */}
      <div className="spin" style={{ position: "absolute", width: 700, height: 700, borderRadius: "50%", border: "1px solid rgba(212,175,55,0.04)", top: "50%", right: "-15%", marginTop: -350, pointerEvents: "none" }} />
      <div className="spinr" style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", border: "1px dashed rgba(212,175,55,0.06)", top: "50%", right: "-8%", marginTop: -250, pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 1200, margin: "0 auto", padding: "0 48px" }}>

        {/* index */}
        <div className="a0" style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40 }}>
          <span style={{ fontFamily: "var(--font-m)", fontSize: 10, letterSpacing: "0.25em", color: "rgba(212,175,55,0.5)", textTransform: "uppercase" }}>— 001 / Portfolio</span>
          <span style={{ width: 80, height: 1, background: "rgba(212,175,55,0.2)", display: "block", flexShrink: 0 }} />
        </div>

        {/* name */}
        <div className="a1" style={{ marginBottom: 16 }}>
          <h1 className="glitch" data-text="ORZUMUROD"
            style={{ fontFamily: "var(--font-u)", fontWeight: 900, fontSize: "clamp(48px,10vw,124px)", letterSpacing: "-0.04em", lineHeight: 0.9, color: "var(--sand)" }}>
            ORZUMUROD
          </h1>
          <div style={{ fontFamily: "var(--font-u)", fontWeight: 200, fontSize: "clamp(48px,10vw,124px)", letterSpacing: "-0.04em", lineHeight: 0.9, color: "var(--gold)" }}>
            SUYUNBOYEV
          </div>
        </div>

        {/* typewriter */}
        <div className="a2" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 48 }}>
          <span style={{ fontFamily: "var(--font-m)", fontSize: "clamp(13px,2vw,20px)", color: "rgba(212,175,55,0.4)" }}>{">"}</span>
          <span className="tw" style={{ fontFamily: "var(--font-m)", fontSize: "clamp(13px,2vw,20px)", color: "var(--gold)", letterSpacing: "0.02em" }}>
            {displayed}
          </span>
        </div>

        {/* tagline */}
        <p className="a3" style={{ fontFamily: "var(--font-c)", fontStyle: "italic", fontSize: "clamp(17px,2.5vw,25px)", color: "rgba(232,224,208,0.5)", maxWidth: 540, lineHeight: 1.65, fontWeight: 300, marginBottom: 52 }}>
          Building interfaces that feel inevitable — where design and code meet without seam.
        </p>

        {/* buttons */}
        <div className="a4" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a href="#projects" className="glow"
            style={{ fontFamily: "var(--font-m)", fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--ink)", background: "var(--gold)", padding: "15px 34px", textDecoration: "none", transition: "background 0.3s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--gold-l)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--gold)"; }}
          >
            View work →
          </a>
          <a href={SITE.github} target="_blank" rel="noreferrer"
            style={{ fontFamily: "var(--font-m)", fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", padding: "14px 34px", textDecoration: "none", border: "1px solid rgba(212,175,55,0.3)", transition: "all 0.3s" }}
            onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "var(--gold)"; el.style.background = "rgba(212,175,55,0.05)"; }}
            onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "rgba(212,175,55,0.3)"; el.style.background = "transparent"; }}
          >
            GitHub ↗
          </a>
        </div>

        {/* stats */}
        <div className="a4" style={{ display: "flex", alignItems: "center", gap: 40, marginTop: 72, flexWrap: "wrap" }}>
          {HERO_STATS.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: "var(--font-u)", fontWeight: 700, fontSize: "clamp(22px,3vw,36px)", color: "var(--gold)", letterSpacing: "-0.02em" }}>{s.value}</span>
              <span style={{ fontFamily: "var(--font-m)", fontSize: 10, letterSpacing: "0.2em", color: "rgba(232,224,208,0.3)", textTransform: "uppercase" }}>{s.label}</span>
            </div>
          ))}
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, rgba(212,175,55,0.2), transparent)" }} />
        </div>
      </div>

      {/* scroll hint */}
      <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: 0.4 }}>
        <span style={{ fontFamily: "var(--font-m)", fontSize: 9, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold)" }}>Scroll</span>
        <div className="si" style={{ width: 1, height: 56, background: "linear-gradient(to bottom, var(--gold), transparent)" }} />
      </div>
    </section>
  );
}
