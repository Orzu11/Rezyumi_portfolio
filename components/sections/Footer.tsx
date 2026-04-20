"use client";
import { SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer style={{ background: "var(--ink)", borderTop: "1px solid rgba(212,175,55,0.08)", padding: "26px 80px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
      <a href="#" style={{ fontFamily: "var(--font-u)", fontWeight: 900, fontSize: 17, color: "var(--gold)", textDecoration: "none", letterSpacing: "-0.02em" }}>
        OS<span style={{ color: "rgba(212,175,55,0.25)" }}>.</span>
      </a>
      <span style={{ fontFamily: "var(--font-m)", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(232,224,208,0.18)" }}>
        © {new Date().getFullYear()} {SITE.name}
      </span>
      <a href={SITE.github} target="_blank" rel="noreferrer"
        style={{ fontFamily: "var(--font-m)", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(212,175,55,0.35)", textDecoration: "none", transition: "color 0.3s" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--gold)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(212,175,55,0.35)"; }}
      >
        GitHub ↗
      </a>
    </footer>
  );
}
