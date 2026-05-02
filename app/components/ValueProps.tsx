"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedSection from "./ui/AnimatedSection";

const features = [
  {
    title: "Maker Protection Engine",
    description:
      "Detects stale quotes and prioritizes cancellations over toxic taker flow. Makers are never punished for participating.",
    size: "large",
    image: "/shield-hero.png",
  },
  {
    title: "Tighter Spreads",
    description:
      "When makers can quote safely, they quote tighter and deeper. Better spreads are the natural outcome.",
    size: "small",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path d="M8 36L16 24L24 28L32 16L40 10" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 36L16 24L24 28L32 16L40 10" stroke="var(--accent)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.08" />
        <circle cx="40" cy="10" r="3" fill="var(--accent)" />
      </svg>
    ),
  },
  {
    title: "Transparent Execution",
    description:
      "Open orderbook, visible depth, clear price discovery. No hidden mechanisms.",
    size: "small",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="6" y="6" width="36" height="36" rx="8" stroke="var(--accent)" strokeWidth="1.5" opacity="0.3" />
        <path d="M15 16H33" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
        <path d="M15 24H33" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M15 32H25" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
        <circle cx="36" cy="34" r="7" fill="var(--bg-primary)" stroke="var(--accent)" strokeWidth="1.5" />
        <path d="M34 34L35.5 35.5L38 33" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Deeper Orderbooks",
    description:
      "Protection creates participation. More makers quoting means deeper liquidity for every trader.",
    size: "medium",
    image: "/orderbook-visual.png",
  },
  {
    title: "Built on Solana",
    description:
      "Sub-second finality, minimal fees, fully onchain. The fastest settlement layer for serious trading.",
    size: "medium",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="18" stroke="var(--accent)" strokeWidth="1.2" opacity="0.2" />
        <circle cx="24" cy="24" r="12" stroke="var(--accent)" strokeWidth="1" opacity="0.15" />
        <path d="M14 18H34L14 24H34L14 30H34" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function ValueProps() {
  return (
    <section
      id="features"
      className="section-padding"
      style={{ position: "relative" }}
    >
      <div className="section-container">
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p className="section-label">Core Features</p>
            <h2 className="section-title">Built Different</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Protection is not an afterthought. It is the reason the exchange
              exists.
            </p>
          </div>
        </AnimatedSection>

        {/* Bento Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gridTemplateRows: "auto auto",
            gap: "1.25rem",
          }}
        >
          {/* Large card - spans 2 cols */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
              gridColumn: "span 2",
              gridRow: "span 2",
              position: "relative",
              borderRadius: "20px",
              overflow: "hidden",
              border: "1px solid var(--border-subtle)",
              background: "var(--bg-card)",
              minHeight: "400px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              transition: "border-color 0.4s ease, box-shadow 0.4s ease",
            }}
            className="bento-card-hover"
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                src="/shield-hero.png"
                alt="Maker Protection Engine"
                width={400}
                height={400}
                style={{
                  objectFit: "contain",
                  opacity: 0.6,
                  width: "80%",
                  height: "80%",
                }}
              />
            </div>
            <div
              style={{
                position: "relative",
                zIndex: 2,
                padding: "2rem",
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 60%, transparent 100%)",
              }}
            >
              <h3
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  marginBottom: "0.5rem",
                }}
              >
                {features[0].title}
              </h3>
              <p
                style={{
                  fontSize: "0.9rem",
                  lineHeight: 1.65,
                  color: "var(--text-secondary)",
                }}
              >
                {features[0].description}
              </p>
            </div>
          </motion.div>

          {/* Small cards - 2 stacked on the right */}
          {features.slice(1, 3).map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                gridColumn: "span 1",
                borderRadius: "20px",
                border: "1px solid var(--border-subtle)",
                background: "var(--bg-card)",
                padding: "1.75rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                transition: "border-color 0.4s ease, box-shadow 0.4s ease",
              }}
              className="bento-card-hover"
            >
              <div>{f.icon}</div>
              <h3
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 650,
                  letterSpacing: "-0.02em",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  fontSize: "0.85rem",
                  lineHeight: 1.65,
                  color: "var(--text-secondary)",
                }}
              >
                {f.description}
              </p>
            </motion.div>
          ))}

          {/* Bottom row - 2 medium cards */}
          {features.slice(3).map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: 0.2 + i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                gridColumn: "span 2",
                borderRadius: "20px",
                border: "1px solid var(--border-subtle)",
                background: "var(--bg-card)",
                overflow: "hidden",
                display: "flex",
                alignItems: "stretch",
                minHeight: "200px",
                transition: "border-color 0.4s ease, box-shadow 0.4s ease",
              }}
              className="bento-card-hover"
            >
              <div
                style={{
                  flex: "1 1 55%",
                  padding: "1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "0.75rem",
                }}
              >
                {f.icon && <div>{f.icon}</div>}
                <h3
                  style={{
                    fontSize: "1.15rem",
                    fontWeight: 650,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.85rem",
                    lineHeight: 1.65,
                    color: "var(--text-secondary)",
                  }}
                >
                  {f.description}
                </p>
              </div>
              {f.image && (
                <div
                  style={{
                    flex: "1 1 45%",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={f.image}
                    alt={f.title}
                    fill
                    style={{ objectFit: "cover", opacity: 0.7 }}
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

