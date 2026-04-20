"use client";
import { useState, useEffect } from "react";
import { NAV_LINKS, SITE } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const S = {
    mono: { fontFamily: "var(--font-m)" } as React.CSSProperties,
    unbounded: { fontFamily: "var(--font-u)" } as React.CSSProperties,
  };

  return (
    <>
      <nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: scrolled ? "16px 48px" : "28px 48px",
          background: scrolled ? "rgba(5,5,5,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(212,175,55,0.1)" : "none",
          transition: "all 0.4s",
        }}
      >
        <a href="#" style={{ ...S.unbounded, fontWeight: 900, fontSize: 18, color: "var(--gold)", textDecoration: "none", letterSpacing: "-0.02em" }}>
          OS<span style={{ color: "rgba(212,175,55,0.3)" }}>.</span>
        </a>

        {/* Desktop */}
        <div style={{ display: "flex", alignItems: "center", gap: 40 }} className="hidden md:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="gl"
              style={{ ...S.mono, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(232,224,208,0.45)", textDecoration: "none", transition: "color 0.3s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--gold)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(232,224,208,0.45)"; }}
            >
              {l.label}
            </a>
          ))}
          <a href={`mailto:${SITE.email}`}
            style={{ ...S.mono, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink)", background: "var(--gold)", padding: "10px 24px", textDecoration: "none", transition: "background 0.3s" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--gold-l)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--gold)"; }}
          >
            Hire me
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setOpen(true)}
          style={{ background: "none", border: "none", cursor: "none", display: "flex", flexDirection: "column", gap: 6, padding: 4 }}
          aria-label="Open menu"
        >
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ display: "block", width: 24, height: 1, background: "var(--gold)" }} />
          ))}
        </button>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, background: "rgba(5,5,5,0.97)" }}>
          <button
            onClick={() => setOpen(false)}
            style={{ position: "absolute", top: 32, right: 32, background: "none", border: "none", cursor: "none", color: "var(--gold)", fontSize: 28 }}
            aria-label="Close menu"
          >
            ✕
          </button>
          {[...NAV_LINKS, { label: "Contact", href: "#contact" }].map((l, i) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ ...S.unbounded, fontWeight: 700, fontSize: "clamp(28px,8vw,56px)", color: i === 0 ? "var(--gold)" : "rgba(232,224,208,0.25)", textDecoration: "none", lineHeight: 1.3, transition: "color 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--gold)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = i === 0 ? "var(--gold)" : "rgba(232,224,208,0.25)"; }}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
