"use client";

import { motion } from "framer-motion";
import EmailForm from "./ui/EmailForm";

export default function WaitlistCTA() {
  return (
    <section
      id="waitlist"
      className="section-padding"
      style={{ position: "relative", overflow: "hidden" }}
    >
      {/* Radial background glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "min(900px, 100vw)",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(0,229,255,0.06) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="section-container"
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
            maxWidth: "600px",
          }}
        >
          <p className="section-label">Early Access</p>

          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 750,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
            }}
          >
            The exchange Solana{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #80f0ff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              has been missing.
            </span>
          </h2>

          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.7,
              color: "var(--text-secondary)",
              maxWidth: "440px",
            }}
          >
            Be the first to experience onchain trading designed around
            structural fairness and real liquidity.
          </p>

          <div style={{ marginTop: "0.5rem", width: "100%" }}>
            <EmailForm variant="section" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
