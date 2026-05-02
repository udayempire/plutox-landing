"use client";

import { motion } from "framer-motion";

export default function ShieldIcon() {
  return (
    <div
      style={{
        position: "relative",
        width: "clamp(280px, 40vw, 480px)",
        height: "clamp(280px, 40vw, 480px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Outer glow ring */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)",
        }}
      />

      {/* Rotating ring */}
      <motion.svg
        viewBox="0 0 400 400"
        style={{
          position: "absolute",
          inset: "10%",
          width: "80%",
          height: "80%",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.4" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <circle
          cx="200"
          cy="200"
          r="180"
          fill="none"
          stroke="url(#ring-grad)"
          strokeWidth="0.5"
        />
        {/* Dash marks */}
        {Array.from({ length: 72 }).map((_, i) => {
          const angle = (i * 5 * Math.PI) / 180;
          const r1 = 170;
          const r2 = i % 6 === 0 ? 160 : 165;
          return (
            <line
              key={i}
              x1={200 + r1 * Math.cos(angle)}
              y1={200 + r1 * Math.sin(angle)}
              x2={200 + r2 * Math.cos(angle)}
              y2={200 + r2 * Math.sin(angle)}
              stroke="var(--accent)"
              strokeWidth={i % 6 === 0 ? "1" : "0.4"}
              opacity={i % 6 === 0 ? 0.5 : 0.15}
            />
          );
        })}
      </motion.svg>

      {/* Inner rotating ring (counter) */}
      <motion.svg
        viewBox="0 0 400 400"
        style={{
          position: "absolute",
          inset: "20%",
          width: "60%",
          height: "60%",
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="200"
          cy="200"
          r="150"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="0.3"
          strokeDasharray="8 16"
          opacity="0.2"
        />
      </motion.svg>

      {/* Central shield */}
      <motion.svg
        viewBox="0 0 120 140"
        style={{
          width: "clamp(80px, 12vw, 130px)",
          height: "clamp(93px, 14vw, 151px)",
          position: "relative",
          zIndex: 2,
          filter: "drop-shadow(0 0 30px rgba(0,229,255,0.3))",
        }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="shield-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id="shield-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {/* Shield shape */}
        <motion.path
          d="M60 5 L110 25 L110 75 Q110 120 60 135 Q10 120 10 75 L10 25 Z"
          fill="url(#shield-fill)"
          stroke="url(#shield-stroke)"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        {/* Check mark */}
        <motion.path
          d="M40 70 L55 85 L82 52"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
        />
      </motion.svg>

      {/* Floating particles */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            width: "3px",
            height: "3px",
            borderRadius: "50%",
            background: "var(--accent)",
          }}
          animate={{
            x: [0, Math.cos(i * 60 * Math.PI / 180) * 100],
            y: [0, Math.sin(i * 60 * Math.PI / 180) * 100],
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.8,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
