"use client";

import GlowCard from "./ui/GlowCard";
import AnimatedSection from "./ui/AnimatedSection";

const makerPoints = [
  "Protected from stale-price exploitation",
  "Prioritized cancellations and updates",
  "Quote tighter and deeper with confidence",
  "No systematic farming by latency bots",
];

const takerPoints = [
  "Access deeper orderbooks and liquidity",
  "Tighter spreads from confident makers",
  "Reliable, transparent execution",
  "Healthier market you can trust",
];

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: "2px" }}>
      <circle cx="8" cy="8" r="7" stroke="var(--accent)" strokeWidth="1" opacity="0.3" />
      <path d="M5 8L7 10L11 6" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function DualValue() {
  return (
    <section className="section-padding" style={{ position: "relative" }}>
      <div className="section-container">
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p className="section-label">Two Sides, One Market</p>
            <h2 className="section-title">Better for Everyone</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Protection creates participation. Participation creates depth. Depth creates trust.
            </p>
          </div>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "1.5rem" }}>
          {/* For Makers */}
          <GlowCard delay={0.1}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2L18 6V12C18 16 10 18 10 18C10 18 2 16 2 12V6L10 2Z" stroke="var(--accent)" strokeWidth="1.2" />
                  <path d="M7 10L9 12L13 8" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 650, letterSpacing: "-0.02em" }}>For Makers</h3>
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {makerPoints.map((point) => (
                <li key={point} style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem", fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                  <CheckIcon />
                  {point}
                </li>
              ))}
            </ul>
          </GlowCard>

          {/* For Takers */}
          <GlowCard delay={0.2}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="7" stroke="var(--accent)" strokeWidth="1.2" />
                  <path d="M10 6V10L13 13" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 650, letterSpacing: "-0.02em" }}>For Takers</h3>
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              {takerPoints.map((point) => (
                <li key={point} style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem", fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                  <CheckIcon />
                  {point}
                </li>
              ))}
            </ul>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
