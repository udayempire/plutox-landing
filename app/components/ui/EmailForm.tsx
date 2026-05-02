"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface EmailFormProps {
  variant?: "hero" | "section";
}

export default function EmailForm({ variant = "section" }: EmailFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2500);
      return;
    }

    setStatus("loading");

    // Simulated API call - wire to your backend later
    setTimeout(() => {
      console.log("Waitlist signup:", email);
      setStatus("success");
      setEmail("");
    }, 1200);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: variant === "hero" ? "row" : "row",
        gap: "0.75rem",
        width: "100%",
        maxWidth: variant === "hero" ? "440px" : "480px",
        flexWrap: "wrap",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          flex: "1 1 260px",
          minWidth: "200px",
        }}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Enter your email"
          disabled={status === "loading" || status === "success"}
          style={{
            width: "100%",
            padding: "0.85rem 1.2rem",
            fontSize: "0.9rem",
            color: "var(--text-primary)",
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${status === "error" ? "rgba(255,80,80,0.5)" : "var(--border-subtle)"}`,
            borderRadius: "10px",
            outline: "none",
            transition: "all 0.3s ease",
            fontFamily: "inherit",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "var(--border-hover)";
            e.currentTarget.style.boxShadow = "0 0 20px var(--accent-glow)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = status === "error" ? "rgba(255,80,80,0.5)" : "var(--border-subtle)";
            e.currentTarget.style.boxShadow = "none";
          }}
        />
      </div>

      <motion.button
        type="submit"
        className="btn-primary"
        disabled={status === "loading" || status === "success"}
        whileTap={{ scale: 0.97 }}
        style={{
          flex: "0 0 auto",
          minWidth: "140px",
          opacity: status === "loading" ? 0.7 : 1,
          cursor: status === "loading" || status === "success" ? "default" : "pointer",
        }}
      >
        {status === "loading" && (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            style={{ display: "inline-block", width: "16px", height: "16px" }}
          >
            &#8635;
          </motion.span>
        )}
        {status === "idle" && "Join Waitlist"}
        {status === "loading" && "Joining..."}
        {status === "success" && "You're In!"}
        {status === "error" && "Try Again"}
      </motion.button>

      <AnimatePresence>
        {status === "success" && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              width: "100%",
              textAlign: "center",
              fontSize: "0.8rem",
              color: "var(--accent)",
              marginTop: "0.25rem",
            }}
          >
            We will notify you at launch. No spam.
          </motion.p>
        )}
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              width: "100%",
              textAlign: "center",
              fontSize: "0.8rem",
              color: "rgba(255,80,80,0.8)",
              marginTop: "0.25rem",
            }}
          >
            Please enter a valid email address.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
