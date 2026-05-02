"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedSection from "./ui/AnimatedSection";

const steps = [
  {
    number: "01",
    title: "Post liquidity",
    description: "Makers submit quotes to a fully transparent, onchain orderbook visible to all participants.",
  },
  {
    number: "02",
    title: "Engine protects",
    description: "The Maker Protection Engine detects stale prices and prioritizes cancellations over toxic fills.",
  },
  {
    number: "03",
    title: "Trade with confidence",
    description: "Takers access deeper books, tighter spreads, and execution they can trust.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section-padding"
      style={{ position: "relative" }}
    >
      <div className="section-container">
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <p className="section-label">Process</p>
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Three steps to a healthier market.
            </p>
          </div>
        </AnimatedSection>

        {/* Step-list with side imagery (IG style) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="steps-split bento-card-hover"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            borderRadius: "24px",
            overflow: "hidden",
            border: "1px solid var(--border-subtle)",
            background: "var(--bg-card)",
            minHeight: "420px",
          }}
        >
          {/* Left: Steps list */}
          <div
            style={{
              padding: "2.5rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "0.25rem",
            }}
          >
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                  padding: "1.25rem 0",
                  borderBottom: i < steps.length - 1 ? "1px solid var(--border-subtle)" : "none",
                }}
              >
                {/* Step dot */}
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: "rgba(0,229,255,0.08)",
                    border: "1px solid rgba(0,229,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: "2px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      fontFamily: "var(--font-mono, monospace)",
                      color: "var(--accent)",
                    }}
                  >
                    {step.number}
                  </span>
                </div>

                <div>
                  <h4
                    style={{
                      fontSize: "1rem",
                      fontWeight: 650,
                      letterSpacing: "-0.01em",
                      marginBottom: "0.3rem",
                      color: "var(--text-primary)",
                    }}
                  >
                    {step.title}
                  </h4>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      lineHeight: 1.6,
                      color: "var(--text-secondary)",
                    }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* CTA inside the card */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              style={{ marginTop: "1rem" }}
            >
              <a href="#waitlist" className="btn-primary" style={{ fontSize: "0.85rem" }}>
                Join the Waitlist
              </a>
            </motion.div>
          </div>

          {/* Right: Image */}
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: "0 20px 20px 0",
            }}
          >
            <Image
              src="/astronaut-trading.png"
              alt="Trading in space"
              fill
              style={{
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
            {/* Gradient overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to right, rgba(6,6,12,0.5) 0%, transparent 50%)",
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

