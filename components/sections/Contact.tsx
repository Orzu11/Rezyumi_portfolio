"use client";
import { useState } from "react";
import { CONTACT_ITEMS } from "@/lib/data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "17px 20px",
    background: "var(--ink2)", border: "1px solid rgba(212,175,55,0.1)",
    color: "var(--sand)", fontFamily: "var(--font-m)", fontSize: 12,
    outline: "none", transition: "border-color 0.3s",
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:suyunboyevorzumurod@gmail.com?subject=Portfolio Inquiry from ${form.name}&body=${encodeURIComponent(form.message)}`;
  };

  return (
    <section id="contact" style={{ background: "var(--ink)", padding: "100px 80px", position: "relative", overflow: "hidden" }}>
      {/* bg text */}
      <div style={{ position: "absolute", bottom: -40, left: "50%", transform: "translateX(-50%)", fontFamily: "var(--font-u)", fontWeight: 900, fontSize: "clamp(80px,15vw,190px)", letterSpacing: "-0.06em", color: "rgba(212,175,55,0.022)", whiteSpace: "nowrap", pointerEvents: "none", userSelect: "none" }}>
        CONTACT
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 1 }}>

        <div className="reveal" style={{ marginBottom: 16 }}>
          <span style={{ fontFamily: "var(--font-m)", fontSize: 10, letterSpacing: "0.25em", color: "rgba(212,175,55,0.5)", textTransform: "uppercase" }}>— 005 / Contact</span>
        </div>

        <h2 className="reveal" style={{ fontFamily: "var(--font-u)", fontWeight: 900, fontSize: "clamp(36px,7vw,90px)", letterSpacing: "-0.04em", lineHeight: 0.9, color: "var(--sand)", marginBottom: 56 }}>
          Let&apos;s build<br /><span style={{ color: "var(--gold)" }}>something</span><br />great.
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 72, alignItems: "start" }}>

          {/* contact list */}
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {CONTACT_ITEMS.map((item) => {
              const shared: React.CSSProperties = {
                display: "flex", alignItems: "center", gap: 18, padding: "20px 24px",
                background: "var(--ink2)", border: "1px solid rgba(212,175,55,0.07)",
                textDecoration: "none", color: "inherit",
                transition: "border-color 0.3s, background 0.3s, transform 0.3s",
              };
              const iconBox = (
                <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.12)", flexShrink: 0 }}>
                  {item.icon}
                </div>
              );
              const textBox = (
                <div>
                  <div style={{ fontFamily: "var(--font-m)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(212,175,55,0.4)", marginBottom: 3 }}>{item.label}</div>
                  <div style={{ fontFamily: "var(--font-m)", fontSize: 12, color: "rgba(232,224,208,0.62)" }}>{item.value}</div>
                </div>
              );
              const hoverIn = (e: React.MouseEvent) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(212,175,55,0.38)"; el.style.background = "#0f0f0a"; el.style.transform = "translateX(5px)"; };
              const hoverOut = (e: React.MouseEvent) => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(212,175,55,0.07)"; el.style.background = "var(--ink2)"; el.style.transform = "translateX(0)"; };

              return item.href ? (
                <a key={item.label} href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined} style={shared} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
                  {iconBox}{textBox}
                </a>
              ) : (
                <div key={item.label} style={{ ...shared, cursor: "default" }}>
                  {iconBox}{textBox}
                </div>
              );
            })}
          </div>

          {/* form */}
          <form className="reveal" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 2 }} noValidate>
            <input type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required style={inputStyle}
              onFocus={(e) => { e.target.style.borderColor = "rgba(212,175,55,0.5)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(212,175,55,0.1)"; }} />
            <input type="email" placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required style={inputStyle}
              onFocus={(e) => { e.target.style.borderColor = "rgba(212,175,55,0.5)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(212,175,55,0.1)"; }} />
            <textarea placeholder="Tell me about the opportunity..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5} style={{ ...inputStyle, resize: "none" }}
              onFocus={(e) => { e.target.style.borderColor = "rgba(212,175,55,0.5)"; }}
              onBlur={(e) => { e.target.style.borderColor = "rgba(212,175,55,0.1)"; }} />
            <button type="submit"
              style={{ alignSelf: "flex-start", background: "var(--gold)", color: "var(--ink)", fontFamily: "var(--font-m)", fontWeight: 700, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", padding: "17px 38px", border: "none", cursor: "none", transition: "background 0.3s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "var(--gold-l)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "var(--gold)"; }}
            >
              Send message →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
