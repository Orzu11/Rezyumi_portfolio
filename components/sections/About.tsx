"use client";
import { useRef, useState, useEffect } from "react";
import { ABOUT_STATS, LANGUAGES, SITE } from "@/lib/data";

export default function About() {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setAnimated(true);
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="stripe" style={{ background: "var(--ink2)", padding: "100px 80px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        <div className="reveal" style={{ marginBottom: 16 }}>
          <span style={{ fontFamily: "var(--font-m)", fontSize: 10, letterSpacing: "0.25em", color: "rgba(212,175,55,0.5)", textTransform: "uppercase" }}>— 004 / About</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 72, alignItems: "start" }}>

          {/* left */}
          <div className="reveal">
            <h2 style={{ fontFamily: "var(--font-u)", fontWeight: 900, fontSize: "clamp(28px,4vw,56px)", letterSpacing: "-0.04em", lineHeight: 0.95, color: "var(--sand)", marginBottom: 44 }}>
              The person<br />behind<br /><span style={{ color: "var(--gold)" }}>the code.</span>
            </h2>
            <p style={{ fontFamily: "var(--font-c)", fontSize: 21, fontWeight: 300, fontStyle: "italic", color: "rgba(232,224,208,0.52)", lineHeight: 1.7, marginBottom: 18 }}>
              I&apos;m Orzumurod — a <strong style={{ color: "var(--sand)", fontStyle: "normal", fontWeight: 400 }}>Junior Frontend Developer</strong> from Tashkent, Uzbekistan.
            </p>
            <p style={{ fontFamily: "var(--font-m)", fontSize: 12, color: "rgba(232,224,208,0.3)", lineHeight: 2, marginBottom: 18 }}>
              Currently studying at Tashkent International University and sharpening my craft at <span style={{ color: "rgba(212,175,55,0.7)" }}>Najot Ta&apos;lim</span>. I turn Figma files into living, breathing interfaces.
            </p>
            <p style={{ fontFamily: "var(--font-m)", fontSize: 12, color: "rgba(232,224,208,0.3)", lineHeight: 2, marginBottom: 36 }}>
              Open to full-time roles, internships, and freelance. I work fast, care about details, and ship.
            </p>
            <a href={`mailto:${SITE.email}`}
              style={{ fontFamily: "var(--font-m)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--ink)", background: "var(--gold)", padding: "14px 30px", textDecoration: "none", display: "inline-block", transition: "background 0.3s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--gold-l)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--gold)"; }}
            >
              Get in touch →
            </a>
          </div>

          {/* right */}
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, marginBottom: 2 }}>
              {ABOUT_STATS.map((s) => (
                <div key={s.label} className="reveal"
                  style={{ padding: "26px 22px", background: "var(--ink3)", border: "1px solid rgba(212,175,55,0.07)", transition: "border-color 0.3s" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(212,175,55,0.25)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(212,175,55,0.07)"; }}
                >
                  <div style={{ fontFamily: "var(--font-u)", fontWeight: 900, fontSize: 38, letterSpacing: "-0.04em", color: "var(--gold)", lineHeight: 1, marginBottom: 6 }}>{s.value}</div>
                  <div style={{ fontFamily: "var(--font-m)", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(232,224,208,0.26)" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* language bars */}
            <div ref={ref} className="reveal" style={{ padding: "26px 22px", background: "var(--ink3)", border: "1px solid rgba(212,175,55,0.07)" }}>
              <p style={{ fontFamily: "var(--font-m)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(212,175,55,0.5)", marginBottom: 20 }}>Languages</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {LANGUAGES.map((l) => (
                  <div key={l.name} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "rgba(232,224,208,0.45)", width: 60, flexShrink: 0 }}>{l.name}</span>
                    <div style={{ flex: 1, height: 2, background: "rgba(212,175,55,0.08)", overflow: "hidden" }}>
                      <div style={{ height: "100%", background: "linear-gradient(to right, var(--gold), var(--gold-l))", width: animated ? `${l.percentage}%` : "0%", transition: "width 1.6s cubic-bezier(0.16,1,0.3,1)" }} />
                    </div>
                    <span style={{ fontFamily: "var(--font-m)", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(212,175,55,0.4)", width: 52, textAlign: "right" }}>{l.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
